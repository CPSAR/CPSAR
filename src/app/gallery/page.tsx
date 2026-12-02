import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Images } from "lucide-react";
import { GalleryWall, type GalleryImage } from "@/app/components/GalleryWall";
import { getPublishedContent, type PublicContentRecord } from "@/lib/public-content";
import { getContentGalleryImages } from "@/lib/programme-images";

export const metadata: Metadata = {
  title: "Photo archive",
  description: "Photographs from CPSAR programmes, events, and association activities.",
};

function text(item: PublicContentRecord, field: string) {
  return typeof item[field] === "string" ? item[field] as string : "";
}

export default async function GalleryPage() {
  const [archive, programmes, events] = await Promise.all([
    getPublishedContent("gallery_items", 200),
    getPublishedContent("programmes", 100),
    getPublishedContent("events", 100),
  ]);

  const images: GalleryImage[] = [
    ...archive.map((item) => ({
      id: `archive-${item.id}`,
      src: text(item, "image_url"),
      alt: text(item, "alt_text") || text(item, "caption") || "CPSAR association photograph",
      caption: text(item, "caption"),
      collection: "Association archive" as const,
    })),
    ...programmes.flatMap((item) => {
      const title = text(item, "title");
      const href = `/programs/${encodeURIComponent(text(item, "slug"))}`;
      return getContentGalleryImages(item).map((src, index) => ({ id: `programme-${item.id}-${index}`, src, alt: `${title} activity`, caption: title, collection: "Programme" as const, sourceTitle: title, sourceHref: href }));
    }),
    ...events.flatMap((item) => {
      const title = text(item, "title");
      const href = `/events/${encodeURIComponent(text(item, "slug"))}`;
      return getContentGalleryImages(item).map((src, index) => ({ id: `event-${item.id}-${index}`, src, alt: `${title} activity`, caption: title, collection: "Event" as const, sourceTitle: title, sourceHref: href }));
    }),
  ].filter((image) => image.src).filter((image, index, all) => all.findIndex((candidate) => candidate.src === image.src) === index);

  return (
    <main className="bg-[#eaf4f9] text-[#14365F]">
      <header className="relative isolate overflow-hidden bg-[#14365F] text-white">
        <div aria-hidden="true" className="absolute inset-y-0 right-0 w-[42%] bg-[linear-gradient(135deg,transparent_0%,rgba(91,192,222,0.12)_100%)]" />
        <div className="relative mx-auto grid max-w-[1440px] gap-8 px-5 py-12 sm:px-8 sm:py-16 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-end lg:gap-16 lg:px-10 lg:py-20">
          <div>
            <p className="inline-flex items-center gap-3 text-xs font-bold uppercase tracking-[0.16em] text-[#9be0f5]"><Images aria-hidden="true" className="size-4" />CPSAR photo archive</p>
            <h1 className="mt-5 max-w-3xl text-[clamp(2.6rem,5vw,5rem)] font-bold leading-[0.98] tracking-[-0.05em] [text-wrap:balance]">Moments from our work.</h1>
            <p className="mt-5 max-w-2xl text-base leading-7 text-blue-100 sm:text-lg">Photographs published from CPSAR programmes, events, and association activities.</p>
          </div>
          <div className="flex items-end gap-5 border-l border-white/20 pl-5 lg:min-w-44 lg:pb-1">
            <span className="text-5xl font-semibold leading-none tracking-[-0.05em] text-[#9be0f5]">{images.length.toString().padStart(2, "0")}</span>
            <span className="pb-1 text-sm leading-5 text-blue-100">published<br />photographs</span>
          </div>
        </div>
      </header>

      <section aria-label="CPSAR photographs" className="mx-auto max-w-[1600px] px-5 py-10 sm:px-8 sm:py-14 lg:px-10 lg:py-16">
        {images.length ? <GalleryWall images={images} /> : (
          <div className="grid gap-5 border-y border-[#c7dce9] py-10 sm:grid-cols-[auto_minmax(0,1fr)_auto] sm:items-center sm:gap-8 sm:py-12">
            <span aria-hidden="true" className="flex size-14 items-center justify-center border border-[#b8cfdf] bg-white text-[#24578E]"><Images className="size-6" /></span>
            <div><h2 className="text-2xl font-bold tracking-tight">The archive is ready for CPSAR photographs.</h2><p className="mt-2 max-w-2xl leading-7 text-slate-600">Published photos added to the gallery, programmes, or events will appear here.</p></div>
            <Link href="/programs" className="inline-flex min-h-11 items-center gap-2 text-sm font-bold text-[#24578E] underline-offset-4 hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#24578E]">Browse programmes<ArrowRight aria-hidden="true" className="size-4" /></Link>
          </div>
        )}
      </section>
    </main>
  );
}
