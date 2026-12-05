import type { MetadataRoute } from "next";
import { getPublishedContent } from "@/lib/public-content";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") ?? "https://cpsar.vercel.app";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [programmes, events, articles] = await Promise.all([
    getPublishedContent("programmes", 500),
    getPublishedContent("events", 500),
    getPublishedContent("news_articles", 500),
  ]);

  const staticPaths = ["", "/about", "/programs", "/events", "/news", "/resources", "/research", "/leadership", "/membership", "/partners", "/alumni", "/gallery", "/contact", "/donate", "/privacy", "/terms", "/accessibility"];
  const staticEntries: MetadataRoute.Sitemap = staticPaths.map((path) => ({
    url: `${siteUrl}${path}`,
    changeFrequency: path === "" ? "weekly" : "monthly",
    priority: path === "" ? 1 : 0.7,
  }));

  const dynamicEntries: MetadataRoute.Sitemap = [
    ...programmes.filter((item) => typeof item.slug === "string" && item.slug).map((item) => ({ url: `${siteUrl}/programs/${encodeURIComponent(item.slug as string)}`, lastModified: date(item.updated_at) })),
    ...events.filter((item) => typeof item.slug === "string" && item.slug).map((item) => ({ url: `${siteUrl}/events/${encodeURIComponent(item.slug as string)}`, lastModified: date(item.updated_at) })),
    ...articles.filter((item) => typeof item.slug === "string" && item.slug && (!item.published_at || Date.parse(String(item.published_at)) <= Date.now())).map((item) => ({ url: `${siteUrl}/news/${encodeURIComponent(item.slug as string)}`, lastModified: date(item.updated_at || item.published_at) })),
  ];

  return [...staticEntries, ...dynamicEntries];
}

function date(value: unknown) {
  if (typeof value !== "string") return undefined;
  const parsed = new Date(value);
  return Number.isNaN(parsed.valueOf()) ? undefined : parsed;
}
