import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, CalendarDays, Images } from "lucide-react";
import { AssociationCTA } from "@/app/components/AssociationCTA";
import { PublicPageHeader } from "@/app/components/PublicPageHeader";
import { getPublishedContent, type PublicContentRecord } from "@/lib/public-content";
import { getContentGalleryImages } from "@/lib/programme-images";

export const metadata: Metadata = { title: "Events" };

function text(item: PublicContentRecord, field: string) {
  return typeof item[field] === "string" ? item[field] as string : "";
}

function formatDate(value: string) {
  const date = new Date(value);
  return Number.isNaN(date.valueOf())
    ? "Date to be announced"
    : new Intl.DateTimeFormat("en", { dateStyle: "full", timeZone: "Africa/Kigali" }).format(date);
}

function currentTimestamp() {
  return Date.now();
}

export default async function Page() {
  const events = await getPublishedContent("events", 200);
  const datedEvents = events.filter((event) => Number.isFinite(Date.parse(text(event, "starts_at"))));
  const undated = events.filter((event) => !text(event, "starts_at") || !Number.isFinite(Date.parse(text(event, "starts_at"))));
  const upcoming = datedEvents.filter((event) => Date.parse(text(event, "starts_at")) >= currentTimestamp()).sort((a, b) => Date.parse(text(a, "starts_at")) - Date.parse(text(b, "starts_at")));
  const past = datedEvents.filter((event) => Date.parse(text(event, "starts_at")) < currentTimestamp()).sort((a, b) => Date.parse(text(b, "starts_at")) - Date.parse(text(a, "starts_at")));

  return (
    <main className="bg-[#14365F] text-white">
      <PublicPageHeader
        tone="dark"
        layout="split"
        asideLabel="Take part"
        asideTitle="Make time for learning and connection."
        asideDetails={["Upcoming activities", "Professional learning", "Community events"]}
        imageSrc="/images/cpsar-conference-panel.webp"
        imageAlt="A speaker presenting during a CPSAR mental health event"
        eyebrow="Connect and participate"
        title="Gather, learn, and take part."
        description="Explore CPSAR gatherings, learning opportunities, and community activities."
      />
      <div className="bg-[#eaf4f9] text-[#173a60]">
      <div className="mx-auto max-w-[1440px] px-5 py-14 sm:px-8 sm:py-20 lg:px-10 lg:py-24">
        <EventSection title="Upcoming events" intro="Plan ahead and take part in the next CPSAR activities." events={upcoming} empty="There are no upcoming events with confirmed dates right now. Please check again soon." />
        {undated.length > 0 && <EventSection title="Dates to be confirmed" intro="These published events do not have a confirmed start date yet." events={undated} />}
        <EventSection title="Past events" intro="A record of CPSAR gatherings, learning opportunities, and community activities." events={past} empty="Past events will be listed here." />
      </div>
      </div>
      <AssociationCTA title="Be part of the next CPSAR activity." description="Explore membership or contact CPSAR to ask about published events, participation, and future opportunities." primaryLabel="Explore membership" primaryHref="/membership" />
    </main>
  );
}

function EventSection({ title, intro, events, empty }: { title: string; intro: string; events: PublicContentRecord[]; empty?: string }) {
  const headingId = `events-${title.toLowerCase().replaceAll(" ", "-")}`;

  return (
    <section aria-labelledby={headingId} className="border-t border-[#c7dce9] py-10 first:border-t-0 first:pt-0 sm:py-14">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="inline-flex items-center gap-3 text-xs font-bold uppercase tracking-[0.14em] text-[#24578E]"><span aria-hidden="true" className="h-px w-7 bg-[#5BC0DE]" />CPSAR calendar</p>
          <h2 id={headingId} className="mt-2 text-3xl font-bold tracking-[-0.035em] text-[#173a60] sm:text-4xl" style={{ fontFamily: "var(--font-display)" }}>{title}</h2>
        </div>
        <p className="max-w-xl text-sm leading-6 text-slate-600 sm:text-right">{intro}</p>
      </div>
      {events.length ? <EventList events={events} /> : empty ? <p className="mt-7 max-w-2xl rounded-r-xl border-l-4 border-[#5BC0DE] bg-white px-6 py-5 leading-7 text-slate-600 shadow-sm">{empty}</p> : null}
    </section>
  );
}

function EventList({ events }: { events: PublicContentRecord[] }) {
  return (
    <div className="mt-7 grid gap-5 md:grid-cols-2 xl:gap-7">
      {events.map((event) => {
        const href = `/events/${text(event, "slug")}`;
        const images = getContentGalleryImages(event);
        return (
          <article key={event.id} className="group flex h-full min-w-0 flex-col overflow-hidden rounded-2xl border border-[#c7dce9] bg-white shadow-[0_12px_34px_rgba(18,44,75,0.07)] transition-[transform,box-shadow,border-color] duration-300 hover:-translate-y-1 hover:border-[#5BC0DE] hover:shadow-[0_20px_44px_rgba(18,44,75,0.14)] motion-reduce:transform-none motion-reduce:transition-none">
            <Link href={href} aria-label={`View ${text(event, "title")}`} className="group/image relative block aspect-[16/8] overflow-hidden bg-[linear-gradient(145deg,#14365F,#07558E)] focus-visible:outline focus-visible:outline-4 focus-visible:outline-[#5BC0DE]">
              {images[0] ? <Image src={images[0]} alt={text(event, "title")} fill sizes="(max-width: 768px) 100vw, 50vw" unoptimized className="object-cover transition-transform duration-500 group-hover/image:scale-[1.035] motion-reduce:transform-none motion-reduce:transition-none" /> : <div aria-hidden="true" className="flex size-full items-center justify-center text-[#b7edfb]"><CalendarDays className="size-10" /></div>}
              <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-[#102d50]/65 via-transparent to-transparent" />
              {images.length > 1 && <span className="absolute bottom-4 right-4 inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-[#102d50]/85 px-3 py-1.5 text-xs font-semibold text-white backdrop-blur"><Images aria-hidden="true" className="size-3.5" />{images.length} photos</span>}
            </Link>
            <div className="flex flex-1 flex-col p-6 sm:p-7">
              <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs font-bold uppercase leading-5 tracking-[0.1em] text-[#2877a7]">
                <span className="inline-flex items-center gap-2"><CalendarDays aria-hidden="true" className="size-4 shrink-0 text-[#24578E]" />{formatDate(text(event, "starts_at"))}</span>
                {text(event, "location") && <span className="max-w-full truncate">{text(event, "location")}</span>}
              </div>
              <h3 className="mt-4 text-xl font-bold leading-tight tracking-[-0.02em] text-[#173a60] sm:text-2xl"><Link href={href} className="rounded-sm outline-offset-4 transition-colors hover:text-[#24578E] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#24578E]">{text(event, "title")}</Link></h3>
              {text(event, "summary") && <p className="mt-3 flex-1 leading-7 text-slate-600">{text(event, "summary")}</p>}
              <Link href={href} className="mt-5 inline-flex min-h-11 items-center gap-2 self-start text-sm font-bold text-[#24578E] underline-offset-4 hover:text-[#173a60] hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#24578E]">View event <ArrowRight aria-hidden="true" className="size-4 transition-transform group-hover:translate-x-1 motion-reduce:transform-none" /></Link>
            </div>
          </article>
        );
      })}
    </div>
  );
}
