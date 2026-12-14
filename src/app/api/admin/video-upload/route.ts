import { NextResponse } from "next/server";
import { getAdminSession, isSameOrigin } from "@/lib/admin-auth";
import { readJsonObject } from "@/lib/read-json-object";

export const runtime = "nodejs";

const videoTypes = new Set(["video/mp4", "video/webm", "video/quicktime"]);
const maxVideoSize = 100 * 1024 * 1024;
const posterVideoPath = /^programme-videos\/([a-f\d-]{36})-[a-zA-Z0-9._-]{1,100}$/i;
const storedVideoPath = /^programme-videos\/[a-f\d-]{36}-[a-zA-Z0-9._-]{1,100}$/i;
const storedPosterPath = /^programme-video-posters\/[a-f\d-]{36}\.webp$/i;

export async function POST(request: Request) {
  if (!isSameOrigin(request)) return NextResponse.json({ error: "Request not allowed." }, { status: 403 });
  const session = await getAdminSession();
  if (!session) return NextResponse.json({ error: "Your staff session has expired. Sign in again." }, { status: 401 });

  const parsed = await readJsonObject(request, 4096);
  if (!parsed.ok) return NextResponse.json({ error: "Invalid upload request." }, { status: 400 });
  const name = typeof parsed.value.name === "string" ? parsed.value.name : "";
  const contentType = typeof parsed.value.contentType === "string" ? parsed.value.contentType : "";
  const size = typeof parsed.value.size === "number" ? parsed.value.size : 0;
  const kind = parsed.value.kind === "poster" ? "poster" : "video";
  let path = "";

  if (kind === "poster") {
    const linkedVideoPath = typeof parsed.value.videoPath === "string" ? parsed.value.videoPath : "";
    const match = linkedVideoPath.match(posterVideoPath);
    if (contentType !== "image/webp" || !Number.isSafeInteger(size) || size < 1 || size > 3 * 1024 * 1024 || !match) {
      return NextResponse.json({ error: "Choose a valid preview frame for the uploaded video." }, { status: 400 });
    }
    path = `programme-video-posters/${match[1]}.webp`;
  } else {
    if (!videoTypes.has(contentType) || !Number.isSafeInteger(size) || size < 1 || size > maxVideoSize) {
      return NextResponse.json({ error: "Choose an MP4, WebM, or MOV video up to 100 MB." }, { status: 400 });
    }
    const extension = name.match(/\.(mp4|webm|mov)$/i)?.[1]?.toLowerCase();
    const expectedExtension = contentType === "video/webm" ? "webm" : contentType === "video/quicktime" ? "mov" : "mp4";
    if (extension !== expectedExtension) return NextResponse.json({ error: "The video extension does not match its format." }, { status: 400 });
    const safeName = name.replace(/[^a-zA-Z0-9._-]/g, "-").slice(-100) || `video.${expectedExtension}`;
    path = `programme-videos/${crypto.randomUUID()}-${safeName}`;
  }

  const bucket = "cpsar-programme-videos";
  const { data, error } = await session.client.storage.from(bucket).createSignedUploadUrl(path);
  if (error || !data) {
    console.error("Programme video upload token creation failed", { code: error?.name });
    return NextResponse.json({ error: "Could not prepare video upload. Check that the programme video storage migration has been applied." }, { status: 503 });
  }

  const supabaseUrl = process.env.SUPABASE_URL;
  const publishableKey = process.env.SUPABASE_PUBLISHABLE_KEY;
  if (!supabaseUrl || !publishableKey) return NextResponse.json({ error: "Supabase is not configured." }, { status: 503 });
  return NextResponse.json({ bucket, path: data.path, token: data.token, supabaseUrl, publishableKey });
}

export async function DELETE(request: Request) {
  if (!isSameOrigin(request)) return NextResponse.json({ error: "Request not allowed." }, { status: 403 });
  const session = await getAdminSession();
  if (!session) return NextResponse.json({ error: "Your staff session has expired. Sign in again." }, { status: 401 });

  const parsed = await readJsonObject(request, 4_096);
  if (!parsed.ok || !Array.isArray(parsed.value.paths) || parsed.value.paths.length > 2) {
    return NextResponse.json({ error: "Invalid cleanup request." }, { status: 400 });
  }
  const paths = parsed.value.paths;
  if (!paths.every((path): path is string => typeof path === "string" && (storedVideoPath.test(path) || storedPosterPath.test(path)))) {
    return NextResponse.json({ error: "Invalid media path." }, { status: 400 });
  }
  if (!paths.length) return NextResponse.json({ ok: true });

  const { error } = await session.client.storage.from("cpsar-programme-videos").remove(paths);
  if (error) return NextResponse.json({ error: "Could not clean up the incomplete video upload." }, { status: 503 });
  return NextResponse.json({ ok: true });
}
