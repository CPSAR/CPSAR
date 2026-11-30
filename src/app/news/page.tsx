import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Newspaper } from "lucide-react";
import { AssociationCTA } from "@/app/components/AssociationCTA";
import { PublicPageHeader } from "@/app/components/PublicPageHeader";
import { getPublishedContent, type PublicContentRecord } from "@/lib/public-content";

export const metadata: Metadata = { title: "Latest news and updates" };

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
    <main className="bg-[#14365F] text-white">
      <PublicPageHeader
        tone="dark"
        layout="split"
        asideLabel="CPSAR newsroom"
        asideTitle="Updates from the association and its community."
        imageSrc={articles[0] ? text(articles[0], "image_url") || undefined : undefined}
        imageAlt={articles[0] ? `Featured image for ${text(articles[0], "title")}` : undefined}
        eyebrow="What’s happening"
        title="Latest news and updates."
        description="Updates, perspectives, and announcements from CPSAR and its community."
      >
        <span className="inline-flex min-h-10 items-center gap-2 rounded-full border border-white/20 bg-white/[0.07] px-4 text-sm font-semibold text-blue-100"><Newspaper aria-hidden="true" className="size-4 text-[#9be0f5]" />{articles.length} published {articles.length === 1 ? "story" : "stories"}</span>
      </PublicPageHeader>
      <section aria-label="CPSAR news" className="bg-[#eaf4f9] text-[#173a60]">
        <div className="mx-auto max-w-[1440px] px-5 py-14 sm:px-8 sm:py-20 lg:px-10 lg:py-24">
        {articles.length ? (
          <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3 xl:gap-7">
            {articles.map((article) => {
              const href = `/news/${text(article, "slug")}`;
              const image = text(article, "image_url");
              return (
                <article key={article.id} className="group flex h-full min-w-0 flex-col overflow-hidden rounded-2xl border border-[#c7dce9] bg-white shadow-[0_12px_34px_rgba(18,44,75,0.07)] transition-[transform,box-shadow,border-color] duration-300 hover:-translate-y-1 hover:border-[#5BC0DE] hover:shadow-[0_20px_44px_rgba(18,44,75,0.14)] motion-reduce:transform-none motion-reduce:transition-none">
                  {image ? <Link href={href} tabIndex={-1} aria-hidden="true" className="group/image relative block aspect-[16/9] overflow-hidden bg-slate-100"><Image src={image} alt="" fill sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 33vw" unoptimized className="object-cover transition-transform duration-500 group-hover/image:scale-[1.035] motion-reduce:transform-none motion-reduce:transition-none" /></Link> : <div aria-hidden="true" className="flex aspect-[16/9] items-center justify-center bg-[radial-gradient(circle_at_top_right,rgba(91,192,222,0.34),transparent_38%),linear-gradient(145deg,#14365F,#07558E)] text-[#b7edfb]"><Newspaper className="size-10" /></div>}
                  <div className="flex flex-1 flex-col p-6 sm:p-7">
                    <p className="text-xs font-bold uppercase tracking-[0.12em] text-[#2877a7]">{[formatDate(text(article, "published_at")), text(article, "category")].filter(Boolean).join(" · ") || "CPSAR update"}</p>
                    <h2 className="mt-3 text-2xl font-bold leading-tight tracking-[-0.028em] text-[#173a60]" style={{ fontFamily: "var(--font-display)" }}><Link href={href} className="rounded-sm outline-offset-4 transition-colors hover:text-[#24578E] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#24578E]">{text(article, "title")}</Link></h2>
                    {text(article, "summary") && <p className="mt-4 flex-1 leading-7 text-slate-600">{text(article, "summary")}</p>}
                    <div className="mt-6 border-t border-[#dbe7ee] pt-5"><Link href={href} className="inline-flex min-h-11 items-center gap-2 text-sm font-bold text-[#24578E] underline-offset-4 hover:text-[#173a60] hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#24578E]">Read story <ArrowRight aria-hidden="true" className="size-4 transition-transform group-hover:translate-x-1 motion-reduce:transform-none" /></Link></div>
                  </div>
                </article>
              );
            })}
          </div>
        ) : <p className="max-w-2xl rounded-r-xl border-l-4 border-[#5BC0DE] bg-white px-6 py-5 leading-7 text-slate-600 shadow-sm">There are no news articles published yet.</p>}
        </div>
      </section>
      <AssociationCTA eyebrow="Stay connected" title="Find a place in the CPSAR community." description="Join the association or contact the team to learn about current programmes, events, and ways to contribute." primaryLabel="Join CPSAR" primaryHref="/membership" />
    </main>
  );
}
