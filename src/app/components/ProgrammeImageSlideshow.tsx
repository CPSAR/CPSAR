"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { useReducedMotion } from "motion/react";
import { Images, Pause, Play } from "lucide-react";
import { shouldOptimizePublicImage } from "@/lib/public-image";

type Props = {
  images: string[];
  title: string;
  href?: string;
  heightClassName?: string;
  label?: string;
  imagePosition?: string;
  showPauseControl?: boolean;
};

export function ProgrammeImageSlideshow({ images, title, href, heightClassName = "h-64", label = "Activity gallery", imagePosition = "center", showPauseControl = false }: Props) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    if (images.length < 2 || paused || reduceMotion) return;
    const timer = window.setInterval(() => {
      setActiveIndex((current) => (current + 1) % images.length);
    }, 4000);
    return () => window.clearInterval(timer);
  }, [images.length, paused, reduceMotion]);

  if (images.length === 0) return null;

  const activeImage = images[activeIndex];
  const content = <>
      <Image
        key={`${activeImage}-${activeIndex}`}
        src={activeImage}
        alt={`${title} — photo ${activeIndex + 1} of ${images.length}`}
        fill
        sizes="(max-width: 768px) 100vw, 50vw"
        unoptimized={!shouldOptimizePublicImage(activeImage)}
        style={{ objectPosition: imagePosition }}
        className="cpsar-photo-swap object-cover transition-transform duration-700 ease-in-out group-hover:scale-[1.025] motion-reduce:animate-none motion-reduce:transition-none"
        preload={showPauseControl && activeIndex === 0}
      />
      <span aria-hidden="true" className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#102d50]/65 via-transparent to-[#102d50]/15 opacity-80 transition-opacity duration-300 group-hover:opacity-100" />
      <span className="pointer-events-none absolute left-4 top-4 inline-flex max-w-[calc(100%-3.5rem)] items-center gap-2 truncate rounded-full border border-white/35 bg-[#102d50]/60 px-3 py-2 text-[0.68rem] font-bold uppercase tracking-[0.13em] text-white shadow-sm backdrop-blur-sm">
        <Images aria-hidden="true" className="size-3.5" />{label}
      </span>
      {showPauseControl && images.length > 1 && <button type="button" onClick={() => setPaused((value) => !value)} aria-label={paused ? "Play programme photos" : "Pause programme photos"} aria-pressed={paused} className="absolute right-4 top-4 z-10 inline-flex size-10 items-center justify-center rounded-full border border-white/35 bg-[#102d50]/65 text-white shadow-sm backdrop-blur-sm transition-colors hover:bg-[#102d50]/90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white">
        {paused ? <Play aria-hidden="true" className="size-4" /> : <Pause aria-hidden="true" className="size-4" />}
      </button>}
      {showPauseControl && <span className="sr-only">Showing photo {activeIndex + 1} of {images.length} from {title}</span>}
      {images.length > 1 && (
        <span className="pointer-events-none absolute inset-x-4 bottom-4 flex items-end justify-between" aria-hidden="true">
          <span className="flex items-center gap-1.5">
            {images.map((image, index) => <span key={`${image}-dot-${index}`} className={`h-1.5 rounded-full transition-all ${index === activeIndex ? "w-5 bg-white" : "w-1.5 bg-white/65"}`} />)}
          </span>
          <span className="rounded-full border border-white/30 bg-[#102d50]/65 px-3 py-1.5 text-xs font-semibold tabular-nums text-white backdrop-blur-sm">{String(activeIndex + 1).padStart(2, "0")} / {String(images.length).padStart(2, "0")}</span>
        </span>
      )}
  </>;
  const className = `group relative block overflow-hidden bg-slate-100 ${heightClassName}`;

  if (href) {
    return <Link href={href} aria-label={`View ${title}`} onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)} onFocus={() => setPaused(true)} onBlur={(event) => { if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setPaused(false); }} className={className}>{content}</Link>;
  }

  return <div role="region" aria-roledescription="carousel" aria-label={`${title} programme photos`} className={className}>{content}</div>;
}
