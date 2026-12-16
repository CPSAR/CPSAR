const supabaseStorageHost = "kgrunwkislskghufznqh.supabase.co";

/** Keep arbitrary editor-provided image URLs working without sending them through the optimizer. */
export function shouldOptimizePublicImage(src: string) {
  if (src.startsWith("/") && !src.startsWith("//")) return true;

  try {
    const url = new URL(src);
    return url.protocol === "https:" && url.hostname === supabaseStorageHost && url.pathname.startsWith("/storage/v1/object/public/");
  } catch {
    return false;
  }
}
