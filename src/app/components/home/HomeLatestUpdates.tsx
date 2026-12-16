import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CalendarDays, Newspaper } from "lucide-react";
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

export async function HomeLatestUpdates() {
  const [events, stories] = await Promise.all([
    getPublishedContent("events", 100),
    getPublishedContent("news_articles", 100),
  ]);
  const now = Date.now();
  const upcomingEvents = events
      .filter((event) => text(event, "title") && Date.parse(text(event, "starts_at")) >= now)
      .sort((a, b) => Date.parse(text(a, "starts_at")) - Date.parse(text(b, "starts_at")))
      .slice(0, 1)
      .map((event) => ({ id: event.id, kind: "event" as const, title: text(event, "title"), summary: text(event, "summary"), date: text(event, "starts_at"), image: text(event, "image_url"), href: "/events" }));
  const latestStories = stories
      .filter((story) => text(story, "title") && (!text(story, "published_at") || Date.parse(text(story, "published_at")) <= now))
      .sort((a, b) => (Date.parse(text(b, "published_at")) || Date.parse(text(b, "created_at")) || 0) - (Date.parse(text(a, "published_at")) || Date.parse(text(a, "created_at")) || 0))
      .slice(0, 2)
      .map((story) => ({ id: story.id, kind: "news" as const, title: text(story, "title"), summary: text(story, "summary"), date: text(story, "published_at"), image: text(story, "image_url"), href: text(story, "slug") ? `/news/${encodeURIComponent(text(story, "slug"))}` : "/news" }));
  const updates = [...upcomingEvents, ...latestStories].slice(0, 3);

  if (!updates.length) return null;

  return (
    <section aria-labelledby="home-updates-title" className="cpsar-section-space bg-[#f2f7fb] px-[var(--cpsar-page-gutter)] text-[#14365F]">
      <div className="mx-auto max-w-7xl">
        <header className="mb-8 flex flex-col gap-4 border-b border-[#14365F]/15 pb-6 sm:flex-row sm:items-end sm:justify-between sm:pb-8">
          <div><p className="text-xs font-bold uppercase tracking-[0.16em] text-[#2877a7]">From CPSAR</p><h2 id="home-updates-title" className="mt-3 text-[clamp(2rem,4vw,3.5rem)] font-bold leading-[1.08] tracking-[-0.04em]">News and activities.</h2></div>
          <div className="flex flex-wrap gap-x-6 gap-y-2">
            <Link href="/events" className="inline-flex min-h-11 items-center gap-2 font-semibold text-[#24578E] underline-offset-4 hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#14365F]">All events <ArrowRight aria-hidden="true" className="size-4" /></Link>
            <Link href="/news" className="inline-flex min-h-11 items-center gap-2 font-semibold text-[#24578E] underline-offset-4 hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#14365F]">All news <ArrowRight aria-hidden="true" className="size-4" /></Link>
          </div>
        </header>
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {updates.map((item) => {
            const Icon = item.kind === "event" ? CalendarDays : Newspaper;
            return <article key={`${item.kind}-${item.id}`} className="group min-w-0 border-t-2 border-[#5BC0DE] bg-white shadow-[0_12px_34px_rgba(20,54,95,0.07)] transition-[transform,box-shadow] duration-300 hover:-translate-y-1 hover:shadow-[0_22px_48px_rgba(20,54,95,0.14)] motion-reduce:transform-none motion-reduce:transition-none">
              <Link href={item.href} className="flex h-full flex-col focus-visible:outline focus-visible:outline-4 focus-visible:outline-offset-[-4px] focus-visible:outline-[#5BC0DE]">
                {item.image ? <div className="relative aspect-[16/9] overflow-hidden bg-[#e4f2f8]"><Image src={item.image} alt="" fill sizes="(max-width: 767px) 100vw, (max-width: 1023px) 50vw, 33vw" unoptimized={!shouldOptimizePublicImage(item.image)} className="object-cover transition-transform duration-500 group-hover:scale-[1.03] motion-reduce:transform-none motion-reduce:transition-none" /></div> : <div aria-hidden="true" className="flex aspect-[16/9] items-center justify-center bg-[#e6f3f8] text-[#24578E]"><Icon className="size-8" /></div>}
                <div className="flex flex-1 flex-col p-5 sm:p-6">
                  <p className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.12em] text-[#2877a7]"><Icon aria-hidden="true" className="size-4" />{item.kind === "event" ? "Upcoming event" : "Latest news"}{item.date && <> <span aria-hidden="true">·</span> {dateLabel(item.date)}</>}</p>
                  <h3 className="mt-3 text-xl font-bold leading-snug sm:text-2xl">{item.title}</h3>
                  {item.summary && <p className="mt-3 line-clamp-3 leading-7 text-[#425b72]">{item.summary}</p>}
                  <span className="mt-auto inline-flex min-h-11 items-end gap-2 pt-4 font-semibold text-[#24578E]">{item.kind === "event" ? "Event details" : "Read story"}<ArrowRight aria-hidden="true" className="size-4 transition-transform group-hover:translate-x-1 motion-reduce:transform-none" /></span>
                </div>
              </Link>
            </article>;
          })}
        </div>
      </div>
    </section>
  );
}
