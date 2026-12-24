import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { notFound } from "next/navigation";
import { pageMetadata, shortDescription } from "@/lib/page-metadata";
import { getPublishedBySlug } from "@/lib/public-content";
import { shouldOptimizePublicImage } from "@/lib/public-image";

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const article = await getPublishedBySlug("news_articles", slug);
  if (!article) return { title: "Article not found", robots: { index: false } };
  const text = (key: string) => typeof article[key] === "string" ? article[key] as string : "";
  return pageMetadata({ title: text("title"), description: shortDescription(text("summary") || text("body"), "News from CPSAR."), path: `/news/${encodeURIComponent(slug)}`, type: "article", ownPreview: true });
}

export default async function NewsArticlePage({ params }: Props) {
  const { slug } = await params;
  const article = await getPublishedBySlug("news_articles", slug);
  if (!article) notFound();

  const text = (key: string) => typeof article[key] === "string" ? article[key] as string : "";
  const publishedAt = text("published_at");
  const date = publishedAt && !Number.isNaN(new Date(publishedAt).valueOf()) ? new Intl.DateTimeFormat("en", { dateStyle: "long", timeZone: "Africa/Kigali" }).format(new Date(publishedAt)) : "";
  const image = text("image_url");

  return (
    <main className="bg-white text-[#173a60]">
      <header className="border-b border-[#d5e3ec] bg-[#eaf4f9]">
        <div className="cpsar-container pb-[var(--cpsar-space-section-compact)] pt-5">
          <Link href="/news" className="inline-flex min-h-11 items-center gap-2 text-sm font-bold text-[#24578E] underline-offset-4 hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#24578E]"><ArrowLeft aria-hidden="true" className="size-4" />All news</Link>
          <p className="mt-4 text-sm font-semibold text-[#2877a7]">{[text("category"), date].filter(Boolean).join(" · ") || "CPSAR news"}</p>
          <h1 className="cpsar-type-page mt-4 max-w-4xl font-bold text-[#14365F]">{text("title")}</h1>
          {text("summary") && <p className="mt-5 max-w-3xl text-lg leading-8 text-slate-600">{text("summary")}</p>}
          {text("author") && <p className="mt-6 border-l-2 border-[#5BC0DE] pl-4 text-sm font-semibold text-[#355a7e]">By {text("author")}</p>}
        </div>
      </header>
      <article className="cpsar-container cpsar-section-space">
        {image && <figure className="mb-10 max-w-5xl sm:mb-14"><div className="relative aspect-[16/9] overflow-hidden rounded-2xl bg-[#dcebf3]"><Image src={image} alt={text("title")} fill sizes="(max-width: 1152px) 100vw, 1024px" preload unoptimized={!shouldOptimizePublicImage(image)} className="object-cover" /></div></figure>}
        {text("body") && <div className="max-w-3xl whitespace-pre-wrap text-base leading-8 text-slate-700 sm:text-lg sm:leading-9">{text("body")}</div>}
        <footer className="mt-12 max-w-3xl border-t border-[#d5e3ec] pt-5 sm:mt-16"><Link href="/news" className="inline-flex min-h-11 items-center gap-2 text-sm font-bold text-[#24578E] underline-offset-4 hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#24578E]"><ArrowLeft aria-hidden="true" className="size-4" />Return to CPSAR news</Link></footer>
      </article>
    </main>
  );
}
