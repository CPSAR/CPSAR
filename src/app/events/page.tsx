import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, CalendarDays, MapPin } from "lucide-react";
import { getPublishedContent, type PublicContentRecord } from "@/lib/public-content";
import { getContentGalleryImages } from "@/lib/programme-images";
import { shouldOptimizePublicImage } from "@/lib/public-image";

export const metadata: Metadata = { title: "Events" };

function text(item: PublicContentRecord, field: string) {
  return typeof item[field] === "string" ? item[field] as string : "";
}

function dateParts(value: string) {
  const date = new Date(value);
  if (Number.isNaN(date.valueOf())) return null;
  return {
    month: new Intl.DateTimeFormat("en", { month: "short", timeZone: "Africa/Kigali" }).format(date),
    day: new Intl.DateTimeFormat("en", { day: "2-digit", timeZone: "Africa/Kigali" }).format(date),
    full: new Intl.DateTimeFormat("en", { dateStyle: "full", timeZone: "Africa/Kigali" }).format(date),
  };
}

function currentTimestamp() {
  return Date.now();
}

export default async function Page() {
  const allEvents = await getPublishedContent("events", 200);
  const dated = allEvents.filter((event) => Number.isFinite(Date.parse(text(event, "starts_at"))));
  const undated = allEvents.filter((event) => !text(event, "starts_at") || !Number.isFinite(Date.parse(text(event, "starts_at"))));
  const upcoming = dated.filter((event) => Date.parse(text(event, "starts_at")) >= currentTimestamp()).sort((a, b) => Date.parse(text(a, "starts_at")) - Date.parse(text(b, "starts_at")));
  const past = dated.filter((event) => Date.parse(text(event, "starts_at")) < currentTimestamp()).sort((a, b) => Date.parse(text(b, "starts_at")) - Date.parse(text(a, "starts_at")));
  const [featured, ...nextEvents] = upcoming;

  return (
      <main className="bg-[#f4f8fb] text-[#14365F]">
      <header className="relative isolate overflow-hidden border-b border-[#c7dce9] bg-white text-[#14365F]">
        <div aria-hidden="true" className="absolute inset-y-0 right-0 w-[30%] border-l border-[#c7dce9] bg-[#eaf4f9]" />
        <div className="cpsar-page-header-space relative mx-auto grid max-w-[1440px] gap-8 px-[var(--cpsar-page-gutter)] lg:grid-cols-[minmax(0,1fr)_auto] lg:items-end">
          <div>
            <p className="inline-flex items-center gap-3 text-xs font-bold uppercase tracking-[0.16em] text-[#24578E]"><CalendarDays aria-hidden="true" className="size-4" />CPSAR · Calendar</p>
            <h1 className="mt-5 max-w-4xl text-[clamp(2.7rem,5.2vw,5.1rem)] font-bold leading-[0.98] tracking-[-0.05em] [text-wrap:balance]">Events and gatherings.</h1>
            <p className="mt-5 max-w-2xl text-base leading-7 text-slate-600 sm:text-lg">Find upcoming CPSAR activities or browse earlier gatherings.</p>
          </div>
          <nav aria-label="Event sections" className="flex flex-wrap gap-2 lg:max-w-64 lg:justify-end">
            {[...(upcoming.length ? [{ label: "Upcoming", href: "#upcoming" }] : []), ...(undated.length ? [{ label: "Dates pending", href: "#dates-pending" }] : []), ...(past.length ? [{ label: "Past events", href: "#past" }] : [])].map((item) => <a key={item.href} href={item.href} className="inline-flex min-h-10 items-center border border-[#9ab7cb] px-3 text-sm font-semibold text-[#14365F] transition-colors hover:border-[#24578E] hover:bg-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#24578E]">{item.label}</a>)}
          </nav>
        </div>
      </header>

      <div className="mx-auto max-w-[1440px] px-[var(--cpsar-page-gutter)]">
        {featured && <section id="upcoming" aria-labelledby="upcoming-title" className="scroll-mt-24 py-10 sm:py-14 lg:py-16">
          <div className="mb-5 flex items-baseline justify-between gap-4 border-b border-[#bfd5e3] pb-4"><h2 id="upcoming-title" className="text-2xl font-bold tracking-tight sm:text-3xl">Next on the calendar</h2><span className="text-sm font-medium text-[#54728b]">{upcoming.length} upcoming</span></div>
          <FeaturedEvent event={featured} />
        </section>}

        {nextEvents.length > 0 && <EventRows id={featured ? "upcoming-list" : "upcoming"} title="Also coming up" events={nextEvents} />}
        {undated.length > 0 && <EventRows id="dates-pending" title="Dates to be confirmed" events={undated} />}
        {past.length > 0 && <EventRows id="past" title="Past events" events={past} past />}

        {!allEvents.length && <section className="border-y border-[#bfd5e3] py-12"><p className="text-xs font-bold uppercase tracking-[0.14em] text-[#2877a7]">CPSAR calendar</p><h2 className="mt-2 text-2xl font-bold">No events have been published yet.</h2><p className="mt-2 max-w-2xl leading-7 text-slate-600">When CPSAR publishes event details, dates, and locations, they will appear here.</p></section>}
      </div>
    </main>
  );
}

function FeaturedEvent({ event }: { event: PublicContentRecord }) {
  const title = text(event, "title");
  const href = `/events/${encodeURIComponent(text(event, "slug"))}`;
  const image = getContentGalleryImages(event)[0] || text(event, "image_url");
  const date = dateParts(text(event, "starts_at"));
  return (
    <article className="grid overflow-hidden border border-[#bfd5e3] bg-white lg:grid-cols-[minmax(0,1.1fr)_minmax(20rem,0.9fr)]">
      <Link href={href} aria-label={`View ${title}`} className="group relative block aspect-[16/10] min-h-64 overflow-hidden bg-[#dcebf3] focus-visible:outline focus-visible:outline-4 focus-visible:outline-offset-[-4px] focus-visible:outline-[#5BC0DE] lg:aspect-auto lg:min-h-[26rem]">
        {image ? <Image src={image} alt={title} fill sizes="(max-width: 1024px) 100vw, 58vw" preload unoptimized={!shouldOptimizePublicImage(image)} className="object-cover transition-transform duration-500 group-hover:scale-[1.02] motion-reduce:transform-none motion-reduce:transition-none" /> : <div className="flex size-full items-center justify-center text-[#24578E]"><CalendarDays aria-hidden="true" className="size-12" /></div>}
      </Link>
      <div className="flex flex-col justify-center p-6 sm:p-9 lg:p-11">
        <p className="text-xs font-bold uppercase tracking-[0.15em] text-[#2877a7]">Upcoming event</p>
        {date && <p className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-[#355a7e]"><CalendarDays aria-hidden="true" className="size-4" />{date.full}</p>}
        <h3 className="mt-4 text-3xl font-bold leading-[1.08] tracking-[-0.035em] sm:text-4xl"><Link href={href} className="underline-offset-4 hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#24578E]">{title}</Link></h3>
        {text(event, "location") && <p className="mt-4 inline-flex items-center gap-2 text-sm text-slate-600"><MapPin aria-hidden="true" className="size-4 shrink-0 text-[#24578E]" />{text(event, "location")}</p>}
        {text(event, "summary") && <p className="mt-4 max-w-xl leading-7 text-slate-600">{text(event, "summary")}</p>}
        <Link href={href} className="mt-7 inline-flex min-h-11 items-center gap-2 self-start border-b border-[#24578E] pb-1 text-sm font-bold text-[#24578E] hover:text-[#14365F] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#24578E]">Event information<ArrowRight aria-hidden="true" className="size-4" /></Link>
      </div>
    </article>
  );
}

function EventRows({ id, title, events, past = false }: { id: string; title: string; events: PublicContentRecord[]; past?: boolean }) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="scroll-mt-24 border-t border-[#bfd5e3] py-9 sm:py-12">
      <div className="mb-4 flex items-baseline justify-between gap-4"><h2 id={`${id}-title`} className="text-2xl font-bold tracking-tight sm:text-3xl">{title}</h2><span className="text-sm text-[#54728b]">{events.length}</span></div>
      <ol className="divide-y divide-[#d4e3ec] border-y border-[#d4e3ec]">
        {events.map((event) => {
          const eventTitle = text(event, "title");
          const href = `/events/${encodeURIComponent(text(event, "slug"))}`;
          const date = dateParts(text(event, "starts_at"));
          const image = getContentGalleryImages(event)[0] || text(event, "image_url");
          return <li key={event.id} className="grid gap-4 py-5 sm:grid-cols-[5.5rem_minmax(0,1fr)_8rem] sm:items-center sm:gap-6 sm:py-6">
            <div className="flex items-baseline gap-2 text-[#24578E] sm:block sm:text-center">{date ? <><span className="text-3xl font-semibold leading-none tracking-tight">{date.day}</span><span className="text-xs font-bold uppercase tracking-[0.14em] sm:mt-1 sm:block">{date.month}</span></> : <CalendarDays aria-hidden="true" className="size-5" />}</div>
            <div className="min-w-0"><h3 className="text-xl font-bold leading-tight text-[#14365F]"><Link href={href} className="underline-offset-4 hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#24578E]">{eventTitle}</Link></h3><div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-slate-600">{date && <time dateTime={text(event, "starts_at")}>{date.full}</time>}{text(event, "location") && <span className="inline-flex items-center gap-1.5"><MapPin aria-hidden="true" className="size-3.5" />{text(event, "location")}</span>}</div>{text(event, "summary") && <p className="mt-2 line-clamp-2 max-w-3xl text-sm leading-6 text-slate-600">{text(event, "summary")}</p>}</div>
            {image && <Link href={href} aria-label={`View ${eventTitle}`} className={`relative hidden aspect-[4/3] overflow-hidden bg-[#dcebf3] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#24578E] sm:block ${past ? "opacity-90" : ""}`}><Image src={image} alt="" fill sizes="128px" unoptimized={!shouldOptimizePublicImage(image)} loading="lazy" className="object-cover" /></Link>}
          </li>;
        })}
      </ol>
    </section>
  );
}
