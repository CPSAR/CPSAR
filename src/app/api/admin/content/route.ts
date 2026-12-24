import { revalidatePath } from "next/cache";
import { NextResponse } from "next/server";
import { getAdminSession, isSameOrigin, isSafeReadOrigin } from "@/lib/admin-auth";
import { cmsCollections, isCmsCollection } from "@/lib/admin-cms";
import { readJsonObject } from "@/lib/read-json-object";
import { safePublicUrl } from "@/lib/safe-public-url";
import { getProgrammeVideoPosterPath } from "@/lib/programme-videos";

export const runtime = "nodejs";

function normalizeRecord(collection: keyof typeof cmsCollections, input: Record<string, unknown>) {
  const config = cmsCollections[collection];
  const output: Record<string, unknown> = {};

  for (const field of config.fields) {
    if (!(field in input)) continue;
    const value = input[field];
    if (field === "programme_id" && collection === "programme_videos") {
      if (typeof value !== "string" || !/^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(value)) {
        return { error: "Choose a valid programme for this video." };
      }
      output[field] = value;
      continue;
    }
    if (field === "storage_path" && collection === "programme_videos") {
      if (typeof value !== "string" || !/^programme-videos\/[a-f\d-]{36}-[a-zA-Z0-9._-]{1,100}$/i.test(value)) {
        return { error: "Upload a valid programme video file before saving." };
      }
      output[field] = value;
      continue;
    }
    if (field === "gallery_images" && (collection === "programmes" || collection === "events")) {
      if (!Array.isArray(value) || value.length > 24 || value.some((image) => typeof image !== "string" || image.length > 2048 || !safePublicUrl(image))) {
        return { error: "The photo gallery must contain up to 24 valid HTTPS image URLs or local paths." };
      }
      output[field] = value.map((image) => safePublicUrl(image as string));
      continue;
    }
    if (field === "published" || field === "featured") {
      if (typeof value !== "boolean") return { error: `${field} must be true or false.` };
      output[field] = value;
      continue;
    }
    if (field === "display_order" || field === "graduation_year") {
      if (value === "" || value === null) {
        // Leadership, partner, and testimonial display_order columns are NOT NULL.
        // Graduation year is optional, so it remains nullable.
        output[field] = field === "display_order" ? 0 : null;
      } else {
        const number = typeof value === "number" ? value : Number(value);
        if (!Number.isInteger(number) || number < 0 || number > 9999) return { error: `${field} must be a valid whole number.` };
        output[field] = number;
      }
      continue;
    }
    if (value === "" && ["starts_at", "ends_at", "published_at", "publication_date", "image_url", "logo_url", "website"].includes(field)) {
      output[field] = null;
      continue;
    }
    if (typeof value !== "string") return { error: `${field} must be text.` };
    const text = value.trim();
    const maxLength = field === "body" && collection === "programmes" ? 22_000 : field === "title" && collection === "programme_videos" ? 120 : field === "body" || field === "bio" || field === "summary" || field === "quote" ? 20_000 : field === "authors" || field === "journal" ? 2_000 : 500;
    if (text.length > maxLength) return { error: `${field} is too long.` };
    if (["starts_at", "ends_at", "published_at", "publication_date"].includes(field) && text && Number.isNaN(Date.parse(text))) {
      return { error: `${field} must be a valid date and time.` };
    }
    if (["website", "image_url", "logo_url", "resource_url"].includes(field) && text) {
      const safeUrl = safePublicUrl(text);
      if (!safeUrl) return { error: `${field} must be an HTTPS URL or a same-site path.` };
      output[field] = safeUrl;
      continue;
    }
    if (collection === "impact" && field === "value" && (text.length > 20 || !/\d/.test(text))) {
      return { error: "Enter a figure of up to 20 characters, such as 1,200+." };
    }
    if (collection === "impact" && ((field === "label" && text.length > 80) || (field === "note" && text.length > 160))) {
      return { error: `${field} is too long.` };
    }
    if (field === "short_summary" && text.length > 160) return { error: "Keep the one-sentence text under 160 characters." };
    if (field === "slug" && !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(text)) {
      return { error: "Slug must use lowercase letters, numbers, and hyphens." };
    }
    output[field] = text;
  }

  for (const field of config.required) {
    if (typeof output[field] !== "string" || !output[field]) return { error: `${field} is required.` };
  }

  if (collection === "events" && typeof output.ends_at === "string" && typeof output.starts_at === "string" && Date.parse(output.ends_at) <= Date.parse(output.starts_at)) {
    return { error: "The event must end after it starts." };
  }

  if (collection === "programme_videos") {
    if (typeof output.storage_path === "string" && !/^programme-videos\/[a-f\d-]{36}-[a-zA-Z0-9._-]{1,100}$/i.test(output.storage_path)) {
      return { error: "Choose a valid uploaded video file." };
    }
    if (typeof output.poster_path === "string" && output.poster_path && (!/^programme-video-posters\/[a-f\d-]{36}\.webp$/i.test(output.poster_path) || output.poster_path !== getProgrammeVideoPosterPath(String(output.storage_path ?? "")))) {
      return { error: "Choose a valid video preview frame." };
    }
    if (output.poster_path && !output.storage_path) return { error: "A video preview frame must belong to an uploaded video." };
    if (output.poster_path === "") output.poster_path = null;
  }

  if (collection === "programmes") {
    // These columns have database defaults and are optional in the Admin form.
    // An edit that omits them should leave the existing values unchanged.
    if (!("summary" in output)) delete output.summary;
    if (!("body" in output)) delete output.body;
  }

  if (collection === "articles" && output.published === true && !output.published_at) {
    output.published_at = new Date().toISOString();
  }
  if (collection === "programmes" && "gallery_images" in output) output.image_url = null;
  if (collection === "resources") delete output.slug;

  return { data: output };
}

/** Programmes stay editable before the migration that adds short_summary has been run. */
function dropMissingShortSummary(error: { code?: string } | null, data: Record<string, unknown>) {
  if (error?.code !== "PGRST204" || data.short_summary !== "") return false;
  return delete data.short_summary;
}

function revalidateCollection(collection: keyof typeof cmsCollections) {
  const paths: Partial<Record<keyof typeof cmsCollections, string[]>> = {
    programmes: ["/programs", "/"],
    programme_videos: ["/programs"],
    events: ["/events", "/"],
    articles: ["/news", "/"],
    resources: ["/resources", "/research"],
    team: ["/leadership", "/"],
    partners: ["/partners", "/"],
    testimonials: ["/"],
    alumni: ["/alumni"],
    gallery: ["/gallery"],
    impact: ["/"],
  };
  for (const path of paths[collection] ?? []) revalidatePath(path);
}

async function authorize(request: Request, mutating = false) {
  if (mutating ? !isSameOrigin(request) : !isSafeReadOrigin(request)) return { response: NextResponse.json({ error: "Request not allowed." }, { status: 403 }) };
  const session = await getAdminSession();
  if (!session) return { response: NextResponse.json({ error: "Your staff session has expired. Sign in again." }, { status: 401 }) };
  return { session };
}

export async function GET(request: Request) {
  const auth = await authorize(request);
  if ("response" in auth) return auth.response;
  const collection = new URL(request.url).searchParams.get("collection") ?? "";
  if (!isCmsCollection(collection)) return NextResponse.json({ error: "Unknown content type." }, { status: 400 });

  const config = cmsCollections[collection];
  const orderColumn = collection === "impact" || collection === "team" || collection === "partners" || collection === "programme_videos" ? "display_order" : "created_at";
  const { data, error } = await auth.session.client.from(config.table).select("*").order(orderColumn, { ascending: orderColumn === "display_order" }).limit(200);
  if (error) return NextResponse.json({ error: "Could not load content. Check that the CMS migration has been applied." }, { status: 503 });
  if (collection === "programme_videos") {
    const { data: programmes, error: programmeError } = await auth.session.client.from("programmes").select("id,title").order("title", { ascending: true }).limit(200);
    if (programmeError) return NextResponse.json({ error: "Could not load the programme list." }, { status: 503 });
    return NextResponse.json({ items: data ?? [], programmes: programmes ?? [] });
  }
  return NextResponse.json({ items: data ?? [] });
}

export async function POST(request: Request) {
  const auth = await authorize(request, true);
  if ("response" in auth) return auth.response;
  const parsed = await readJsonObject(request, 65_536);
  if (!parsed.ok) return NextResponse.json({ error: "Invalid or oversized content request." }, { status: 400 });
  const collection = typeof parsed.value.collection === "string" ? parsed.value.collection : "";
  if (!isCmsCollection(collection) || !parsed.value.data || typeof parsed.value.data !== "object" || Array.isArray(parsed.value.data)) {
    return NextResponse.json({ error: "Choose a valid content type and provide content fields." }, { status: 400 });
  }
  const normalized = normalizeRecord(collection, parsed.value.data as Record<string, unknown>);
  if ("error" in normalized) return NextResponse.json({ error: normalized.error }, { status: 400 });
  const insert = () => auth.session.client.from(cmsCollections[collection].table).insert(normalized.data).select("*").single();
  let { data, error } = await insert();
  if (dropMissingShortSummary(error, normalized.data)) ({ data, error } = await insert());
  if (error) {
    console.error("Admin content insert failed", { collection, code: error.code, message: error.message });
    return NextResponse.json({ error: error.code === "23505" ? "That slug is already in use." : `Could not save this item${error.code ? ` (${error.code})` : ""}. Check that the latest CMS database migration has been applied.` }, { status: 400 });
  }
  revalidateCollection(collection);
  return NextResponse.json({ item: data }, { status: 201 });
}

export async function PATCH(request: Request) {
  const auth = await authorize(request, true);
  if ("response" in auth) return auth.response;
  const parsed = await readJsonObject(request, 65_536);
  if (!parsed.ok) return NextResponse.json({ error: "Invalid or oversized content request." }, { status: 400 });
  const collection = typeof parsed.value.collection === "string" ? parsed.value.collection : "";
  const id = typeof parsed.value.id === "string" ? parsed.value.id : "";
  if (!isCmsCollection(collection) || !id || !parsed.value.data || typeof parsed.value.data !== "object" || Array.isArray(parsed.value.data)) {
    return NextResponse.json({ error: "Choose a valid item and provide content fields." }, { status: 400 });
  }
  const normalized = normalizeRecord(collection, parsed.value.data as Record<string, unknown>);
  if ("error" in normalized) return NextResponse.json({ error: normalized.error }, { status: 400 });
  const previousVideo = collection === "programme_videos"
    ? await auth.session.client.from("programme_video_highlights").select("storage_path,poster_path").eq("id", id).maybeSingle()
    : null;
  const update = () => auth.session.client.from(cmsCollections[collection].table).update(normalized.data).eq("id", id).select("*").single();
  let { data, error } = await update();
  if (dropMissingShortSummary(error, normalized.data)) ({ data, error } = await update());
  if (error) {
    console.error("Admin content update failed", { collection, code: error.code, message: error.message });
    return NextResponse.json({ error: error.code === "23505" ? "That slug is already in use." : `Could not update this item${error.code ? ` (${error.code})` : ""}. Check that the latest CMS database migration has been applied.` }, { status: 400 });
  }
  const newVideoPath = collection === "programme_videos" && typeof normalized.data.storage_path === "string" ? normalized.data.storage_path : null;
  const newPosterPath = collection === "programme_videos" && typeof normalized.data.poster_path === "string" ? normalized.data.poster_path : null;
  const oldVideoPath = previousVideo?.data?.storage_path;
  const oldPosterPath = previousVideo?.data?.poster_path;
  const replacedAssets = [
    ...(typeof oldVideoPath === "string" && oldVideoPath !== newVideoPath ? [oldVideoPath] : []),
    ...(typeof oldPosterPath === "string" && oldPosterPath !== newPosterPath ? [oldPosterPath] : []),
  ];
  if (replacedAssets.length) {
    const { error: cleanupError } = await auth.session.client.storage.from("cpsar-programme-videos").remove(replacedAssets);
    if (cleanupError) console.error("Replaced programme video storage cleanup failed", { code: cleanupError.name });
  }
  revalidateCollection(collection);
  return NextResponse.json({ item: data });
}

export async function DELETE(request: Request) {
  const auth = await authorize(request, true);
  if ("response" in auth) return auth.response;
  const parsed = await readJsonObject(request, 4_096);
  if (!parsed.ok) return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  const collection = typeof parsed.value.collection === "string" ? parsed.value.collection : "";
  const id = typeof parsed.value.id === "string" ? parsed.value.id : "";
  if (!isCmsCollection(collection) || !id) return NextResponse.json({ error: "Choose a valid item to delete." }, { status: 400 });
  if (collection === "programme_videos") {
    const { data: video } = await auth.session.client.from("programme_video_highlights").select("storage_path,poster_path").eq("id", id).maybeSingle();
    const { error: deleteError } = await auth.session.client.from(cmsCollections[collection].table).delete().eq("id", id);
    if (deleteError) return NextResponse.json({ error: "Could not delete this video highlight." }, { status: 400 });
    const assets = [video?.storage_path, video?.poster_path].filter((path): path is string => typeof path === "string");
    if (assets.length) {
      const { error: storageError } = await auth.session.client.storage.from("cpsar-programme-videos").remove(assets);
      if (storageError) console.error("Programme video storage cleanup failed", { code: storageError.name });
    }
    revalidateCollection(collection);
    return NextResponse.json({ ok: true });
  }
  const { error } = await auth.session.client.from(cmsCollections[collection].table).delete().eq("id", id);
  if (error) return NextResponse.json({ error: "Could not delete this item." }, { status: 400 });
  revalidateCollection(collection);
  return NextResponse.json({ ok: true });
}
