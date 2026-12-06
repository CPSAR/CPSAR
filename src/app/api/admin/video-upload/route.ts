import { NextResponse } from "next/server";
import { getAdminSession, isSameOrigin } from "@/lib/admin-auth";
import { readJsonObject } from "@/lib/read-json-object";

export const runtime = "nodejs";

const videoTypes = new Set(["video/mp4", "video/webm", "video/quicktime"]);
const maxVideoSize = 100 * 1024 * 1024;

export async function POST(request: Request) {
  if (!isSameOrigin(request)) return NextResponse.json({ error: "Request not allowed." }, { status: 403 });
  const session = await getAdminSession();
  if (!session) return NextResponse.json({ error: "Your staff session has expired. Sign in again." }, { status: 401 });

  const parsed = await readJsonObject(request, 4096);
  if (!parsed.ok) return NextResponse.json({ error: "Invalid upload request." }, { status: 400 });
  const name = typeof parsed.value.name === "string" ? parsed.value.name : "";
  const contentType = typeof parsed.value.contentType === "string" ? parsed.value.contentType : "";
  const size = typeof parsed.value.size === "number" ? parsed.value.size : 0;
  if (!videoTypes.has(contentType) || !Number.isSafeInteger(size) || size < 1 || size > maxVideoSize) {
    return NextResponse.json({ error: "Choose an MP4, WebM, or MOV video up to 100 MB." }, { status: 400 });
  }

  const extension = name.match(/\.(mp4|webm|mov)$/i)?.[1]?.toLowerCase();
  const expectedExtension = contentType === "video/webm" ? "webm" : contentType === "video/quicktime" ? "mov" : "mp4";
  if (extension !== expectedExtension) return NextResponse.json({ error: "The video extension does not match its format." }, { status: 400 });
  const safeName = name.replace(/[^a-zA-Z0-9._-]/g, "-").slice(-100) || `video.${expectedExtension}`;
  const path = `programme-videos/${crypto.randomUUID()}-${safeName}`;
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
