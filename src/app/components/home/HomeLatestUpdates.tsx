import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Newspaper } from "lucide-react";
import { getPublishedContent, type PublicContentRecord } from "@/lib/public-content";
import { shouldOptimizePublicImage } from "@/lib/public-image";

function text(item: PublicContentRecord, field: string) {
  return typeof item[field] === "string" ? item[field] as string : "";
}

function dateLabel(value: string) {
  const date = new Date(value);
  if (!value || Number.isNaN(date.valueOf())) return "";
  return new Intl.DateTimeFormat("en-RW", { dateStyle: "medium", timeZone: "Africa/Kigali" }).format(date);
}

function currentTimestamp() {
  return Date.now();
}

export async function HomeLatestUpdates() {
  const stories = await getPublishedContent("news_articles", 100);
  const now = currentTimestamp();
  const updates = stories
      .filter((story) => text(story, "title") && (!text(story, "published_at") || Date.parse(text(story, "published_at")) <= now))
      .sort((a, b) => (Date.parse(text(b, "published_at")) || Date.parse(text(b, "created_at")) || 0) - (Date.parse(text(a, "published_at")) || Date.parse(text(a, "created_at")) || 0))
      .slice(0, 3)
      .map((story) => ({ id: story.id, title: text(story, "title"), summary: text(story, "summary"), date: text(story, "published_at"), image: text(story, "image_url"), href: text(story, "slug") ? `/news/${encodeURIComponent(text(story, "slug"))}` : "/news" }));

  if (!updates.length) return null;

  return (
    <section aria-labelledby="home-updates-title" className="cpsar-section-space bg-white text-[#14365F]">
      <div className="cpsar-container">
        <header className="mb-[var(--cpsar-space-stack)] flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div><h2 id="home-updates-title" className="cpsar-type-section font-bold">Latest news</h2></div>
          <div className="flex flex-wrap gap-x-6 gap-y-2">
            <Link href="/news" className="inline-flex min-h-11 shrink-0 whitespace-nowrap items-center gap-2 font-semibold text-[#24578E] underline-offset-4 hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#14365F]">All news <ArrowRight aria-hidden="true" className="size-4" /></Link>
          </div>
        </header>
        <div className="grid cpsar-grid md:grid-cols-2 lg:grid-cols-3">
          {updates.map((item) => {
            return <article key={item.id} className="group min-w-0 overflow-hidden rounded-2xl bg-white shadow-[0_12px_34px_rgba(20,54,95,0.07)] transition-[transform,box-shadow] duration-300 hover:-translate-y-1 hover:shadow-[0_22px_48px_rgba(20,54,95,0.14)] motion-reduce:transform-none motion-reduce:transition-none">
              <Link href={item.href} className="flex h-full flex-col focus-visible:outline focus-visible:outline-4 focus-visible:outline-offset-[-4px] focus-visible:outline-[#5BC0DE]">
                {item.image ? <div className="relative aspect-[16/9] overflow-hidden bg-[#e4f2f8]"><Image src={item.image} alt="" fill sizes="(max-width: 767px) 100vw, (max-width: 1023px) 50vw, 33vw" unoptimized={!shouldOptimizePublicImage(item.image)} className="object-cover transition-transform duration-500 group-hover:scale-[1.03] motion-reduce:transform-none motion-reduce:transition-none" /></div> : <div aria-hidden="true" className="flex aspect-[16/9] items-center justify-center bg-[#e6f3f8] text-[#24578E]"><Newspaper className="size-8" /></div>}
                <div className="flex flex-1 flex-col cpsar-pad">
                  {item.date && <p className="text-sm font-semibold text-[#2877a7]">{dateLabel(item.date)}</p>}
                  <h3 className="cpsar-type-card mt-3 font-bold ">{item.title}</h3>
                  {item.summary && <p className="mt-3 line-clamp-3 leading-7 text-[#425b72]">{item.summary}</p>}
                  <span className="mt-auto inline-flex items-center gap-2 pt-5 font-semibold text-[#24578E]">Read story<ArrowRight aria-hidden="true" className="size-4 transition-transform group-hover:translate-x-1 motion-reduce:transform-none" /></span>
                </div>
              </Link>
            </article>;
          })}
        </div>
      </div>
    </section>
  );
}
