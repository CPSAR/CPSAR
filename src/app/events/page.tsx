import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CalendarDays } from "lucide-react";
import { AssociationCTA } from "@/app/components/AssociationCTA";
import { PublicPageHeader } from "@/app/components/PublicPageHeader";
import { getPublishedContent, type PublicContentRecord } from "@/lib/public-content";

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
    <main className="bg-white">
      <PublicPageHeader
        eyebrow="Connect and participate"
        title="Events"
        description="Explore CPSAR gatherings, learning opportunities, and community activities."
      />
      <div className="mx-auto max-w-[1440px] px-5 py-14 sm:px-8 sm:py-20 lg:px-10 lg:py-24">
        <EventSection title="Upcoming events" intro="Plan ahead and take part in the next CPSAR activities." events={upcoming} empty="There are no upcoming events with confirmed dates right now. Please check again soon." />
        {undated.length > 0 && <EventSection title="Dates to be confirmed" intro="These published events do not have a confirmed start date yet." events={undated} />}
        <EventSection title="Past events" intro="A record of CPSAR gatherings, learning opportunities, and community activities." events={past} empty="Past events will be listed here." />
      </div>
      <AssociationCTA title="Be part of the next CPSAR activity." description="Explore membership or contact CPSAR to ask about published events, participation, and future opportunities." primaryLabel="Explore membership" primaryHref="/membership" />
    </main>
  );
}

function EventSection({ title, intro, events, empty }: { title: string; intro: string; events: PublicContentRecord[]; empty?: string }) {
  const headingId = `events-${title.toLowerCase().replaceAll(" ", "-")}`;

  return (
    <section aria-labelledby={headingId} className="border-t border-slate-200 py-10 first:border-t-0 first:pt-0 sm:py-14">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#2877a7]">CPSAR calendar</p>
          <h2 id={headingId} className="mt-2 text-3xl font-bold tracking-[-0.035em] text-[#173a60] sm:text-4xl">{title}</h2>
        </div>
        <p className="max-w-xl text-sm leading-6 text-slate-600 sm:text-right">{intro}</p>
      </div>
      {events.length ? <EventList events={events} /> : empty ? <p className="mt-7 max-w-2xl border-l-4 border-[#5BC0DE] bg-[#f3f8fb] px-6 py-5 leading-7 text-slate-600">{empty}</p> : null}
    </section>
  );
}

function EventList({ events }: { events: PublicContentRecord[] }) {
  return (
    <div className="mt-7 grid gap-5 md:grid-cols-2 xl:gap-7">
      {events.map((event) => {
        const href = `/events/${text(event, "slug")}`;
        return (
          <article key={event.id} className="group flex h-full gap-4 border border-slate-200 bg-white p-5 shadow-[0_8px_24px_rgba(18,44,75,0.05)] transition-[transform,box-shadow,border-color] duration-300 hover:-translate-y-1 hover:border-[#5BC0DE]/70 hover:shadow-[0_16px_36px_rgba(18,44,75,0.11)] motion-reduce:transform-none motion-reduce:transition-none sm:gap-5 sm:p-6">
            <span aria-hidden="true" className="flex size-11 shrink-0 items-center justify-center bg-[#e8f3fb] text-[#24578E]"><CalendarDays className="size-5" /></span>
            <div className="flex min-w-0 flex-1 flex-col">
              <p className="text-xs font-bold uppercase leading-5 tracking-[0.12em] text-[#2877a7]">{formatDate(text(event, "starts_at"))}{text(event, "location") ? ` · ${text(event, "location")}` : ""}</p>
              <h3 className="mt-3 text-xl font-bold leading-tight tracking-[-0.02em] text-[#173a60] sm:text-2xl"><Link href={href} className="outline-offset-4 hover:text-[#24578E] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#24578E]">{text(event, "title")}</Link></h3>
              {text(event, "summary") && <p className="mt-3 flex-1 leading-7 text-slate-600">{text(event, "summary")}</p>}
              <Link href={href} className="mt-5 inline-flex min-h-11 items-center gap-2 self-start text-sm font-bold text-[#24578E] underline-offset-4 hover:text-[#173a60] hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#24578E]">View event <ArrowRight aria-hidden="true" className="size-4 transition-transform group-hover:translate-x-1 motion-reduce:transform-none" /></Link>
            </div>
          </article>
        );
      })}
    </div>
  );
}
