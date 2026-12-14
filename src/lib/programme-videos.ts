import { createSupabaseServerClient } from "@/lib/supabase/server";

export type ProgrammeVideoHighlight = {
  title: string;
  url: string;
  kind?: "file" | "embed";
  poster?: string;
};

/** Return a provider-controlled embed URL; never render arbitrary editor URLs in an iframe. */
export function getProgrammeVideoEmbedUrl(value: string): string | null {
  let url: URL;
  try {
    url = new URL(value.trim());
  } catch {
    return null;
  }

  if (url.protocol !== "https:" || url.username || url.password || url.port) return null;
  const host = url.hostname.toLowerCase();

  if (["youtube.com", "www.youtube.com", "m.youtube.com", "youtube-nocookie.com", "www.youtube-nocookie.com", "youtu.be"].includes(host)) {
    let id = "";
    if (host === "youtu.be") id = url.pathname.split("/").filter(Boolean)[0] ?? "";
    else if (host.includes("youtube-nocookie.com")) id = url.pathname.match(/^\/embed\/([\w-]{11})\/?$/)?.[1] ?? "";
    else id = url.searchParams.get("v") ?? url.pathname.match(/^\/(?:embed|shorts|live)\/([\w-]{11})\/?$/)?.[1] ?? "";
    return /^[\w-]{11}$/.test(id) ? `https://www.youtube-nocookie.com/embed/${id}` : null;
  }

  if (host === "vimeo.com" || host === "www.vimeo.com" || host === "player.vimeo.com") {
    const id = host === "player.vimeo.com"
      ? url.pathname.match(/^\/video\/(\d+)\/?$/)?.[1] ?? ""
      : url.pathname.match(/^\/(\d+)\/?$/)?.[1] ?? "";
    if (!/^\d{6,12}$/.test(id)) return null;
    const privacyHash = url.searchParams.get("h");
    const hash = privacyHash && /^[a-f\d]{6,32}$/i.test(privacyHash) ? `?h=${privacyHash}` : "";
    return `https://player.vimeo.com/video/${id}${hash}`;
  }

  return null;
}

export async function getProgrammeVideoStorageUrl(path: string): Promise<string | null> {
  if (!/^programme-videos\/[a-f\d-]{36}-[a-zA-Z0-9._-]{1,100}$/i.test(path)) return null;
  try {
    const { data, error } = await createSupabaseServerClient().storage.from("cpsar-programme-videos").createSignedUrl(path, 86400);
    return error ? null : data.signedUrl;
  } catch {
    return null;
  }
}

export function getProgrammeVideoPosterPath(videoPath: string): string | null {
  const match = videoPath.match(/^programme-videos\/([a-f\d-]{36})-[a-zA-Z0-9._-]{1,100}$/i);
  return match ? `programme-video-posters/${match[1]}.webp` : null;
}

export async function getProgrammeVideoPosterStorageUrl(path: string): Promise<string | null> {
  if (!/^programme-video-posters\/[a-f\d-]{36}\.webp$/i.test(path)) return null;
  try {
    const { data, error } = await createSupabaseServerClient().storage.from("cpsar-programme-videos").createSignedUrl(path, 86400);
    return error ? null : data.signedUrl;
  } catch {
    return null;
  }
}

export async function getProgrammeVideoEmbedPosterUrl(embedUrl: string): Promise<string | null> {
  let url: URL;
  try {
    url = new URL(embedUrl);
  } catch {
    return null;
  }

  if (url.hostname === "www.youtube-nocookie.com") {
    const videoId = url.pathname.match(/^\/embed\/([\w-]{11})$/)?.[1];
    return videoId ? `https://img.youtube.com/vi/${videoId}/hqdefault.jpg` : null;
  }

  if (url.hostname !== "player.vimeo.com") return null;
  try {
    const response = await fetch(`https://vimeo.com/api/oembed.json?url=${encodeURIComponent(embedUrl)}`, {
      signal: AbortSignal.timeout(2500),
      headers: { Accept: "application/json" },
    });
    if (!response.ok) return null;
    const data: unknown = await response.json();
    if (!data || typeof data !== "object" || !("thumbnail_url" in data) || typeof data.thumbnail_url !== "string") return null;
    const thumbnail = new URL(data.thumbnail_url);
    return thumbnail.protocol === "https:" && (thumbnail.hostname === "i.vimeocdn.com" || thumbnail.hostname.endsWith(".vimeocdn.com"))
      ? thumbnail.toString()
      : null;
  } catch {
    return null;
  }
}

