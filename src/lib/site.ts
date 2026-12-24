/** Public address used for sharing links, the sitemap and robots.txt. Override with NEXT_PUBLIC_SITE_URL. */
export const siteUrl = process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") || "https://cpsar.vercel.app";
