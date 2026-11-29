import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { notFound } from "next/navigation";
import { AssociationCTA } from "@/app/components/AssociationCTA";
import { PublicPageHeader } from "@/app/components/PublicPageHeader";
import { getPublishedBySlug } from "@/lib/public-content";

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const article = await getPublishedBySlug("news_articles", slug);
  return { title: article && typeof article.title === "string" ? `${article.title} | CPSAR News` : "News | CPSAR" };
}

export default async function NewsArticlePage({ params }: Props) {
  const { slug } = await params;
  const article = await getPublishedBySlug("news_articles", slug);
  if (!article) notFound();

  const text = (key: string) => typeof article[key] === "string" ? article[key] as string : "";
  const publishedAt = text("published_at");
  const date = publishedAt && !Number.isNaN(new Date(publishedAt).valueOf()) ? new Intl.DateTimeFormat("en", { dateStyle: "medium", timeZone: "Africa/Kigali" }).format(new Date(publishedAt)) : "";
  const image = text("image_url");

  return (
    <main className="bg-white">
      <PublicPageHeader eyebrow={text("category") || "CPSAR news"} title={text("title")} description={text("summary")} compact>
        {(date || text("author")) && <p className="text-sm font-semibold text-[#24578E]">{[date, text("author") ? `By ${text("author")}` : ""].filter(Boolean).join(" · ")}</p>}
        <Link href="/news" className="mt-5 inline-flex min-h-11 items-center gap-2 text-sm font-bold text-[#24578E] underline-offset-4 hover:text-[#173a60] hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#24578E]"><ArrowLeft aria-hidden="true" className="size-4" />All news</Link>
      </PublicPageHeader>
      <article className="mx-auto max-w-[980px] px-5 py-14 sm:px-8 sm:py-20">
        {image && <figure className="mb-12 overflow-hidden rounded-xl border border-slate-200 bg-slate-100 sm:mb-16"><Image src={image} alt={text("title")} width={1500} height={900} unoptimized className="max-h-[34rem] w-full object-cover" /></figure>}
        {text("body") && <div className="mx-auto max-w-3xl whitespace-pre-wrap text-base leading-8 text-slate-700 sm:text-lg sm:leading-9">{text("body")}</div>}
      </article>
      <AssociationCTA
        eyebrow="Keep learning with CPSAR"
        title="Stay close to the CPSAR community."
        description="Discover current programmes and published events, or get in touch with the team to find a meaningful way to participate."
        primaryLabel="Explore programmes"
        primaryHref="/programs"
      />
    </main>
  );
}
