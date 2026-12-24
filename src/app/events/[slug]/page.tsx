import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, CalendarDays, MapPin } from "lucide-react";
import { notFound } from "next/navigation";
import { EventActions } from "@/app/components/EventActions";
import { siteUrl } from "@/lib/site";
import { eventWhen } from "@/lib/event-schedule";
import { pageMetadata, shortDescription } from "@/lib/page-metadata";
import { getPublishedBySlug } from "@/lib/public-content";
import { getContentGalleryImages } from "@/lib/programme-images";
import { shouldOptimizePublicImage } from "@/lib/public-image";

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const event = await getPublishedBySlug("events", slug);
  if (!event) return { title: "Event not found", robots: { index: false } };
  const text = (key: string) => typeof event[key] === "string" ? event[key] as string : "";
  const when = [eventWhen(text("starts_at"), text("ends_at")), text("location")].filter(Boolean).join(", ");
  return pageMetadata({ title: text("title"), description: shortDescription(`${when}. ${text("summary")}`, when), path: `/events/${encodeURIComponent(slug)}`, ownPreview: true });
}

export default async function EventPage({ params }: Props) {
  const { slug } = await params;
  const event = await getPublishedBySlug("events", slug);
  if (!event) notFound();

  const text = (key: string) => typeof event[key] === "string" ? event[key] as string : "";
  const images = getContentGalleryImages(event);
  const date = eventWhen(text("starts_at"), text("ends_at"));

  return (
    <main className="bg-[#f3f8fb] text-[#173a60]">
      <article>
        <header className="cpsar-split cpsar-container grid pb-[var(--cpsar-space-section-compact)] pt-5 lg:grid-cols-[minmax(0,1fr)_minmax(18rem,0.65fr)] lg:items-end">
          <div>
            <Link href="/events" className="inline-flex min-h-11 items-center gap-2 text-sm font-bold text-[#24578E] underline-offset-4 hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#24578E]"><ArrowLeft aria-hidden="true" className="size-4" />All events</Link>
            <h1 className="cpsar-type-page mt-4 max-w-4xl font-bold text-[#14365F]">{text("title")}</h1>
            {text("summary") && <p className="mt-5 max-w-3xl text-lg leading-8 text-slate-600">{text("summary")}</p>}
          </div>
          <div className="border-y border-[#bfd5e3] py-4 lg:border-y-0 lg:border-l-2 lg:border-[#5BC0DE] lg:py-2 lg:pl-6">
            <p className="flex items-start gap-3 text-sm font-semibold leading-6 text-[#355a7e]"><CalendarDays aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-[#24578E]" />{date}</p>
            {text("location") && <p className="mt-3 flex items-start gap-3 text-base leading-7 text-slate-600"><MapPin aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-[#24578E]" />{text("location")}</p>}
            <EventActions event={{ id: event.id, title: text("title"), location: text("location"), summary: text("summary"), startsAt: text("starts_at"), endsAt: text("ends_at"), updatedAt: text("updated_at"), url: `${siteUrl}/events/${encodeURIComponent(slug)}` }} />
          </div>
        </header>

        {images.length > 0 && <section aria-labelledby="event-gallery-title" className="cpsar-container pb-10 sm:pb-14">
          <h2 id="event-gallery-title" className="cpsar-type-section sr-only">Photographs from {text("title")}</h2>
          <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {images.map((image, index) => <li key={`${image}-${index}`} className={`relative overflow-hidden rounded-2xl bg-[#dcebf3] ${index === 0 ? "aspect-[16/10] sm:col-span-2 sm:row-span-2 sm:aspect-auto sm:min-h-[26rem]" : "aspect-[4/3]"}`}><Image src={image} alt={`${text("title")} — photo ${index + 1}`} fill sizes={index === 0 ? "(max-width: 640px) 100vw, 66vw" : "(max-width: 640px) 100vw, 33vw"} unoptimized={!shouldOptimizePublicImage(image)} loading={index === 0 ? "eager" : "lazy"} className="object-cover" /></li>)}
          </ul>
        </section>}

        <section className="border-t border-[#d3e3ec] bg-white">
          <div className="cpsar-split cpsar-container grid cpsar-section-space lg:grid-cols-[minmax(12rem,0.45fr)_minmax(0,1fr)]">
            <h2 className="cpsar-type-section font-bold text-[#14365F]">Event details</h2>
            {text("body") ? <div className="max-w-3xl whitespace-pre-wrap text-base leading-8 text-slate-700 sm:text-lg sm:leading-9">{text("body")}</div> : <p className="max-w-2xl leading-7 text-slate-600">Further details for this event have not been published.</p>}
          </div>
        </section>
        <footer className="cpsar-container flex flex-col gap-4 py-7 sm:flex-row sm:items-center sm:justify-between"><p className="text-base leading-7 text-slate-600">For participation details, contact CPSAR.</p><Link href="/contact" className="inline-flex min-h-11 items-center gap-2 border-b border-[#24578E] pb-1 text-sm font-bold text-[#24578E] hover:text-[#14365F] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#24578E]">Contact CPSAR</Link></footer>
      </article>
    </main>
  );
}
