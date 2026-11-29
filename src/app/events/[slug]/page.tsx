import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, CalendarDays, Images, MapPin } from "lucide-react";
import { notFound } from "next/navigation";
import { AssociationCTA } from "@/app/components/AssociationCTA";
import { PublicPageHeader } from "@/app/components/PublicPageHeader";
import { getPublishedBySlug } from "@/lib/public-content";
import { getContentGalleryImages } from "@/lib/programme-images";

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const event = await getPublishedBySlug("events", slug);
  return { title: event && typeof event.title === "string" ? `${event.title} | CPSAR` : "Event | CPSAR" };
}

export default async function EventPage({ params }: Props) {
  const { slug } = await params;
  const event = await getPublishedBySlug("events", slug);
  if (!event) notFound();

  const text = (key: string) => typeof event[key] === "string" ? event[key] as string : "";
  const images = getContentGalleryImages(event);
  const startsAt = text("starts_at");
  const date = startsAt && Number.isFinite(Date.parse(startsAt))
    ? new Intl.DateTimeFormat("en", { dateStyle: "full", timeZone: "Africa/Kigali" }).format(new Date(startsAt))
    : "Date to be announced";

  return (
    <main className="bg-[#eaf4f9] text-[#173a60]">
      <PublicPageHeader tone="dark" eyebrow="CPSAR event" title={text("title")} description={text("summary")} compact>
        <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-3 text-sm font-semibold text-blue-100">
          <span className="inline-flex items-center gap-2"><CalendarDays aria-hidden="true" className="size-4 text-[#9be0f5]" />{date}</span>
          {text("location") && <span className="inline-flex items-center gap-2"><MapPin aria-hidden="true" className="size-4 text-[#9be0f5]" />{text("location")}</span>}
        </div>
        <Link href="/events" className="mt-5 inline-flex min-h-11 items-center gap-2 rounded-md border border-white/35 px-4 text-sm font-bold text-white underline-offset-4 transition-colors hover:border-white hover:bg-white/10 hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"><ArrowLeft aria-hidden="true" className="size-4" />All events</Link>
      </PublicPageHeader>
      <article className="mx-auto max-w-[1120px] px-5 py-14 sm:px-8 sm:py-20">
        {images.length > 0 && (
          <section aria-labelledby="event-gallery" className="mb-12 rounded-2xl border border-[#c7dce9] bg-white p-4 shadow-[0_12px_34px_rgba(18,44,75,0.07)] sm:mb-16 sm:rounded-3xl sm:p-6">
            <div className="mb-5 flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-[#2877a7]"><Images aria-hidden="true" className="size-4 text-[#24578E]" />Event gallery</div>
            <h2 id="event-gallery" className="sr-only">Event photo gallery</h2>
            <ul className="grid gap-4 sm:grid-cols-2">
              {images.map((image, index) => <li key={`${image}-${index}`} className={`overflow-hidden rounded-xl border border-[#d5e4ed] bg-slate-100 ${index === 0 ? "sm:col-span-2" : ""}`}><Image src={image} alt={`${text("title")} — photo ${index + 1}`} width={1400} height={900} unoptimized className={`w-full object-cover ${index === 0 ? "max-h-[36rem]" : "h-64 sm:h-72"}`} /></li>)}
            </ul>
          </section>
        )}
        {text("body") && <div className="max-w-3xl rounded-2xl border border-[#c7dce9] bg-white px-6 py-7 text-base leading-8 text-slate-700 shadow-[0_10px_28px_rgba(18,44,75,0.06)] whitespace-pre-wrap sm:px-9 sm:py-9 sm:text-lg sm:leading-9">{text("body")}</div>}
      </article>
      <AssociationCTA
        eyebrow="Join the CPSAR community"
        title={`Interested in ${text("title")}?`}
        description="Explore membership or contact CPSAR for current participation details, future activities, and ways to contribute."
        primaryLabel="Explore membership"
        primaryHref="/membership"
      />
    </main>
  );
}
