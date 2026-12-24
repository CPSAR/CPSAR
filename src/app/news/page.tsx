import { pageMetadata } from "@/lib/page-metadata";
import { EmptyState } from "@/app/components/EmptyState";
import { PublicPageHeader } from "@/app/components/PublicPageHeader";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Newspaper } from "lucide-react";
import { getPublishedContent, type PublicContentRecord } from "@/lib/public-content";
import { shouldOptimizePublicImage } from "@/lib/public-image";

export const metadata = pageMetadata({
  title: "News",
  description: "Announcements and stories from the Clinical Psychology Students Association of Rwanda.",
  path: "/news",
});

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
  const now = currentTimestamp();
  const articles = (await getPublishedContent("news_articles", 100))
    .filter((item) => !text(item, "published_at") || Date.parse(text(item, "published_at")) <= now)
    .sort((a, b) => Date.parse(text(b, "published_at") || text(b, "created_at")) - Date.parse(text(a, "published_at") || text(a, "created_at")));
  const [lead, ...archive] = articles;

  return (
    <main className="bg-[#f3f8fb] text-[#14365F]">
      <PublicPageHeader
        title="News"
        description="Announcements and stories from CPSAR."
      />

      {lead ? <div className="cpsar-container cpsar-section-space">
        <article className="grid overflow-hidden rounded-2xl border border-[#c7dce9] bg-white lg:grid-cols-[minmax(0,1.22fr)_minmax(20rem,0.78fr)]">
          <Link href={`/news/${text(lead, "slug")}`} aria-label={`Read ${text(lead, "title")}`} className="group relative block aspect-[16/10] overflow-hidden bg-[#dcebf3] focus-visible:outline focus-visible:outline-4 focus-visible:outline-offset-[-4px] focus-visible:outline-[#5BC0DE] lg:aspect-auto lg:min-h-[31rem]">
            {text(lead, "image_url") ? <Image src={text(lead, "image_url")} alt={text(lead, "title")} fill sizes="(max-width: 1024px) 100vw, 60vw" preload unoptimized={!shouldOptimizePublicImage(text(lead, "image_url"))} className="object-cover transition-transform duration-500 group-hover:scale-[1.025] motion-reduce:transform-none motion-reduce:transition-none" /> : <div aria-hidden="true" className="flex size-full items-center justify-center bg-[linear-gradient(145deg,#14365F,#07558E)] text-[#b7edfb]"><Newspaper className="size-12" /></div>}
          </Link>
          <div className="flex flex-col justify-center cpsar-pad lg:p-10">
            <p className="text-sm font-semibold text-[#2877a7]">{[formatDate(text(lead, "published_at")), text(lead, "category")].filter(Boolean).join(" · ") || "Latest story"}</p>
            <h2 className="cpsar-type-card mt-4 font-bold ">{text(lead, "title")}</h2>
            {text(lead, "summary") && <p className="mt-5 leading-7 text-slate-600">{text(lead, "summary")}</p>}
            <Link href={`/news/${text(lead, "slug")}`} className="mt-7 inline-flex min-h-11 items-center gap-2 self-start border-b border-[#24578E] pb-1 text-sm font-bold text-[#24578E] hover:text-[#14365F] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#24578E]">Read story<ArrowRight aria-hidden="true" className="size-4" /></Link>
          </div>
        </article>

        {archive.length > 0 && <section aria-labelledby="news-archive-title" className="mt-12 sm:mt-16">
          <div className="mb-4 flex items-baseline justify-between gap-4 border-b border-[#bfd5e3] pb-4"><h2 id="news-archive-title" className="cpsar-type-section font-bold ">More from CPSAR</h2><span className="text-sm text-[#54728b]">{archive.length} {archive.length === 1 ? "story" : "stories"}</span></div>
          <ol className="divide-y divide-[#d4e3ec] border-y border-[#d4e3ec]">
            {archive.map((article) => {
              const href = `/news/${text(article, "slug")}`;
              const image = text(article, "image_url");
              return <li key={article.id} className="grid gap-5 py-6 sm:grid-cols-[minmax(0,1fr)_9rem] sm:items-center sm:gap-8">
                <div className="min-w-0"><p className="text-sm font-semibold text-[#2877a7]">{[formatDate(text(article, "published_at")), text(article, "category")].filter(Boolean).join(" · ")}</p><h3 className="cpsar-type-card mt-2 font-bold "><Link href={href} className="underline-offset-4 hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#24578E]">{text(article, "title")}</Link></h3>{text(article, "summary") && <p className="mt-2 max-w-3xl line-clamp-2 leading-6 text-slate-600">{text(article, "summary")}</p>}</div>
                {image && <Link href={href} aria-label={`Read ${text(article, "title")}`} className="relative hidden aspect-[4/3] overflow-hidden bg-[#dcebf3] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#24578E] sm:block"><Image src={image} alt="" fill sizes="144px" unoptimized={!shouldOptimizePublicImage(image)} loading="lazy" className="object-cover" /></Link>}
              </li>;
            })}
          </ol>
        </section>}
      </div> : <section className="cpsar-container cpsar-section-space-compact"><EmptyState title="No news yet" text="CPSAR announcements and stories will appear here." /></section>}
    </main>
  );
}
