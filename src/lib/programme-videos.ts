export type ProgrammeVideoHighlight = {
  title: string;
  url: string;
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

export function getProgrammeVideoHighlights(value: unknown): ProgrammeVideoHighlight[] {
  if (!Array.isArray(value)) return [];
  return value.flatMap((entry) => {
    if (!entry || typeof entry !== "object" || Array.isArray(entry)) return [];
    const record = entry as Record<string, unknown>;
    if (typeof record.title !== "string" || typeof record.url !== "string") return [];
    const title = record.title.trim();
    const embedUrl = getProgrammeVideoEmbedUrl(record.url);
    return title && embedUrl ? [{ title, url: embedUrl }] : [];
  });
}
