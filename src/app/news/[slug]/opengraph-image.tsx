import { notFound } from "next/navigation";
import { previewImage, previewSize } from "@/lib/preview-image";
import { getPublishedBySlug } from "@/lib/public-content";

export const runtime = "nodejs";
export const revalidate = 300;
export const alt = "CPSAR article: title and date";
export const size = previewSize;
export const contentType = "image/jpeg";

export default async function ArticlePreview({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const article = await getPublishedBySlug("news_articles", slug);
  if (!article) notFound();
  const text = (key: string) => typeof article[key] === "string" ? article[key] as string : "";
  const published = Date.parse(text("published_at"));
  return previewImage({
    label: "CPSAR news",
    title: text("title"),
    details: [Number.isNaN(published) ? "" : new Intl.DateTimeFormat("en-GB", { dateStyle: "long", timeZone: "Africa/Kigali" }).format(published), text("author") && `By ${text("author")}`],
    image: text("image_url"),
  });
}
