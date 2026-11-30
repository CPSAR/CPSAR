"use client";

import Image from "next/image";
import { useState } from "react";
import { ChevronLeft, ChevronRight, Images } from "lucide-react";

type Props = { images: string[]; title: string };

export function ProgrammeGallery({ images, title }: Props) {
  const [activeIndex, setActiveIndex] = useState(0);
  if (!images.length) return null;

  const move = (direction: -1 | 1) => setActiveIndex((current) => (current + direction + images.length) % images.length);

  return (
    <section aria-labelledby="programme-gallery-title" className="scroll-mt-28 rounded-2xl border border-[#c7dce9] bg-white p-4 shadow-[0_12px_34px_rgba(18,44,75,0.07)] sm:rounded-3xl sm:p-6">
      <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
        <div>
          <p className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-[#2877a7]"><Images aria-hidden="true" className="size-4 text-[#24578E]" />Programme gallery</p>
          <h2 id="programme-gallery-title" className="mt-2 text-2xl font-bold tracking-[-0.03em] text-[#14365F] sm:text-3xl">Moments from {title}</h2>
        </div>
        <p className="text-sm font-semibold tabular-nums text-[#355a7e]" aria-live="polite">{activeIndex + 1} <span aria-hidden="true">/</span> {images.length}<span className="sr-only"> photos</span></p>
      </div>

      <div className="group relative isolate aspect-[4/3] overflow-hidden rounded-xl bg-[#dceaf2] sm:aspect-[16/9]">
        <Image src={images[activeIndex]} alt={`${title} activity, photo ${activeIndex + 1} of ${images.length}`} fill sizes="(max-width: 768px) 100vw, 75vw" unoptimized priority={activeIndex === 0} className="object-cover" />
        {images.length > 1 && <>
          <button type="button" onClick={() => move(-1)} aria-label="Show previous programme photo" className="absolute left-3 top-1/2 flex size-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/60 bg-[#102d50]/80 text-white shadow-lg transition hover:scale-105 hover:bg-[#102d50] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white motion-reduce:transform-none sm:left-5 sm:size-12"><ChevronLeft aria-hidden="true" className="size-6" /></button>
          <button type="button" onClick={() => move(1)} aria-label="Show next programme photo" className="absolute right-3 top-1/2 flex size-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/60 bg-[#102d50]/80 text-white shadow-lg transition hover:scale-105 hover:bg-[#102d50] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white motion-reduce:transform-none sm:right-5 sm:size-12"><ChevronRight aria-hidden="true" className="size-6" /></button>
        </>}
      </div>

      {images.length > 1 && <div className="mt-4 grid grid-cols-4 gap-2 sm:grid-cols-6 md:grid-cols-8" aria-label="Choose a programme photo">
        {images.map((image, index) => <button key={`${image}-${index}`} type="button" onClick={() => setActiveIndex(index)} aria-label={`Show photo ${index + 1}`} aria-current={activeIndex === index ? "true" : undefined} className={`relative aspect-[4/3] overflow-hidden rounded-lg border-2 transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#24578E] ${activeIndex === index ? "border-[#24578E] ring-2 ring-[#5BC0DE]/60" : "border-transparent opacity-75 hover:opacity-100"}`}><Image src={image} alt="" fill sizes="(max-width: 640px) 25vw, 12vw" unoptimized className="object-cover" /></button>)}
      </div>}
    </section>
  );
}
