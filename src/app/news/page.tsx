import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { AssociationCTA } from "@/app/components/AssociationCTA";
import { PublicPageHeader } from "@/app/components/PublicPageHeader";
import { getPublishedContent, type PublicContentRecord } from "@/lib/public-content";

export const metadata: Metadata = { title: "News" };

function text(item: PublicContentRecord, field: string) {
  return typeof item[field] === "string" ? item[field] as string : "";
}

function formatDate(value: string) {
  const date = new Date(value);
  return Number.isNaN(date.valueOf()) ? "" : new Intl.DateTimeFormat("en", { dateStyle: "medium", timeZone: "Africa/Kigali" }).format(date);
}

function currentTimestamp() {
  return Date.now();
}

export default async function Page() {
  const articles = (await getPublishedContent("news_articles", 100))
    .filter((item) => !text(item, "published_at") || Date.parse(text(item, "published_at")) <= currentTimestamp())
    .sort((a, b) => Date.parse(text(b, "published_at") || text(b, "created_at")) - Date.parse(text(a, "published_at") || text(a, "created_at")));

  return (
    <main className="bg-white">
      <PublicPageHeader
        eyebrow="What’s happening"
        title="News and stories"
        description="Updates, perspectives, and announcements from CPSAR and its community."
      />
      <section aria-label="CPSAR news" className="mx-auto max-w-[1440px] px-5 py-14 sm:px-8 sm:py-20 lg:px-10 lg:py-24">
        {articles.length ? (
          <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3 xl:gap-7">
            {articles.map((article) => {
              const href = `/news/${text(article, "slug")}`;
              const image = text(article, "image_url");
              return (
                <article key={article.id} className="group flex h-full flex-col overflow-hidden rounded-xl border border-slate-200 bg-white shadow-[0_8px_26px_rgba(18,44,75,0.05)] transition-[transform,box-shadow,border-color] duration-300 hover:-translate-y-1 hover:border-[#5BC0DE]/70 hover:shadow-[0_18px_40px_rgba(18,44,75,0.11)] motion-reduce:transform-none motion-reduce:transition-none">
                  {image ? <Link href={href} tabIndex={-1} aria-hidden="true" className="relative block h-52 overflow-hidden bg-slate-100"><Image src={image} alt="" fill sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 33vw" unoptimized className="object-cover transition-transform duration-500 group-hover:scale-[1.035] motion-reduce:transform-none motion-reduce:transition-none" /></Link> : <div aria-hidden="true" className="h-2 bg-[#5BC0DE]" />}
                  <div className="flex flex-1 flex-col p-6 sm:p-7">
                    <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#2877a7]">{[formatDate(text(article, "published_at")), text(article, "category")].filter(Boolean).join(" · ") || "CPSAR update"}</p>
                    <h2 className="mt-3 text-2xl font-bold leading-tight tracking-[-0.028em] text-[#173a60]"><Link href={href} className="outline-offset-4 hover:text-[#24578E] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#24578E]">{text(article, "title")}</Link></h2>
                    {text(article, "summary") && <p className="mt-4 flex-1 leading-7 text-slate-600">{text(article, "summary")}</p>}
                    <div className="mt-6 border-t border-slate-200 pt-5"><Link href={href} className="inline-flex min-h-11 items-center gap-2 text-sm font-bold text-[#24578E] underline-offset-4 hover:text-[#173a60] hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#24578E]">Read story <ArrowRight aria-hidden="true" className="size-4 transition-transform group-hover:translate-x-1 motion-reduce:transform-none" /></Link></div>
                  </div>
                </article>
              );
            })}
          </div>
        ) : <p className="max-w-2xl border-l-4 border-[#5BC0DE] bg-[#f3f8fb] px-6 py-5 leading-7 text-slate-600">There are no news articles published yet.</p>}
      </section>
      <AssociationCTA eyebrow="Stay connected" title="Find a place in the CPSAR community." description="Join the association or contact the team to learn about current programmes, events, and ways to contribute." primaryLabel="Join CPSAR" primaryHref="/membership" />
    </main>
  );
}
