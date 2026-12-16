"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, Expand, Images, X } from "lucide-react";
import { shouldOptimizePublicImage } from "@/lib/public-image";

type Props = { images: string[]; title: string };

const tileRatios = ["aspect-[4/3]", "aspect-[3/2]", "aspect-square", "aspect-[5/4]", "aspect-[4/5]"];

export function ProgrammeGallery({ images, title }: Props) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (activeIndex !== null && !dialog.open) dialog.showModal();
    if (activeIndex === null && dialog.open) dialog.close();
  }, [activeIndex]);

  useEffect(() => {
    if (activeIndex === null || images.length < 2) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "ArrowLeft") {
        event.preventDefault();
        setActiveIndex((current) => current === null ? null : (current - 1 + images.length) % images.length);
      }
      if (event.key === "ArrowRight") {
        event.preventDefault();
        setActiveIndex((current) => current === null ? null : (current + 1) % images.length);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [activeIndex, images.length]);

  if (!images.length) return null;

  const closeViewer = () => setActiveIndex(null);
  const move = (direction: -1 | 1) => setActiveIndex((current) => current === null ? null : (current + direction + images.length) % images.length);

  return (
    <section aria-labelledby="programme-gallery-title" className="scroll-mt-28 overflow-hidden rounded-2xl border border-[#c7dce9] bg-white shadow-[0_18px_48px_rgba(20,54,95,0.08)]">
      <header className="flex flex-wrap items-end justify-between gap-4 border-b border-[#c7dce9] bg-[#f2f7fa] px-5 py-5 sm:px-7 sm:py-6">
        <div>
          <p className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-[#2877a7]"><Images aria-hidden="true" className="size-4" />Programme gallery</p>
          <h2 id="programme-gallery-title" className="mt-2 text-2xl font-bold tracking-[-0.03em] text-[#14365F] sm:text-3xl">Moments from {title}</h2>
          <p className="mt-2 max-w-xl text-sm leading-6 text-slate-600">Photographs from the programme. Select any image to view it at full size.</p>
        </div>
        <p className="rounded-full border border-[#c7dce9] bg-white px-4 py-2 text-sm font-semibold tabular-nums text-[#14365F]">{String(images.length).padStart(2, "0")} <span className="font-normal text-slate-500">photos</span></p>
      </header>

      <div className="columns-2 gap-3 p-3 sm:columns-3 sm:gap-4 sm:p-5 xl:columns-4">
        {images.map((image, index) => (
          <button
            key={`${image}-${index}`}
            type="button"
            onClick={() => setActiveIndex(index)}
            aria-label={`Open photo ${index + 1} of ${images.length} from ${title}`}
            className="group relative mb-3 block w-full break-inside-avoid overflow-hidden rounded-xl bg-[#dceaf2] text-left shadow-[0_4px_16px_rgba(20,54,95,0.08)] outline-offset-4 transition-[transform,box-shadow] duration-300 hover:-translate-y-0.5 hover:shadow-[0_14px_28px_rgba(20,54,95,0.16)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#24578E] motion-reduce:transform-none motion-reduce:transition-none sm:mb-4"
          >
            <span className={`relative block w-full ${tileRatios[index % tileRatios.length]}`}>
              <Image src={image} alt="" fill sizes="(max-width: 640px) 48vw, (max-width: 1024px) 31vw, 24vw" unoptimized={!shouldOptimizePublicImage(image)} loading="lazy" className="object-cover transition-transform duration-500 group-hover:scale-[1.035] motion-reduce:transform-none motion-reduce:transition-none" />
              <span aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-[#102d50]/65 via-transparent to-transparent opacity-70 transition-opacity duration-300 group-hover:opacity-100 motion-reduce:transition-none" />
              <span className="absolute inset-x-0 bottom-0 flex items-center justify-between gap-2 px-3 pb-3 pt-8 text-xs font-semibold text-white sm:px-4 sm:pb-4">
                <span>Photo {String(index + 1).padStart(2, "0")}</span>
                <Expand aria-hidden="true" className="size-4 opacity-0 transition-opacity group-hover:opacity-100 motion-reduce:transition-none" />
              </span>
            </span>
          </button>
        ))}
      </div>

      <dialog
        ref={dialogRef}
        aria-label={`${title} photo viewer`}
        onClose={closeViewer}
        onCancel={closeViewer}
        onClick={(event) => { if (event.target === event.currentTarget) closeViewer(); }}
        className="m-auto max-h-[94svh] w-[min(96vw,88rem)] max-w-none overflow-hidden border-0 bg-transparent p-0 text-white backdrop:bg-[#07182a]/95"
      >
        {activeIndex !== null && <div className="relative flex max-h-[94svh] flex-col overflow-hidden rounded-xl border border-white/15 bg-[#0b2038] shadow-2xl">
          <header className="flex items-center justify-between gap-4 border-b border-white/10 px-4 py-3 sm:px-6">
            <p className="min-w-0 truncate text-sm font-semibold">{title}<span className="mx-2 text-white/40" aria-hidden="true">/</span><span className="font-normal text-white/70">Photo {activeIndex + 1} of {images.length}</span></p>
            <button type="button" autoFocus onClick={closeViewer} aria-label="Close photo viewer" className="inline-flex size-11 shrink-0 items-center justify-center rounded-full border border-white/20 bg-white/5 text-white transition-colors hover:bg-white/15 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"><X aria-hidden="true" className="size-5" /></button>
          </header>
          <div className="relative flex min-h-0 flex-1 items-center justify-center bg-[#07182a] p-2 sm:p-5">
            <div className="relative h-[min(72svh,48rem)] w-full">
              <Image src={images[activeIndex]} alt={`${title} activity photograph ${activeIndex + 1} of ${images.length}`} fill sizes="96vw" unoptimized={!shouldOptimizePublicImage(images[activeIndex])} className="object-contain" />
            </div>
            {images.length > 1 && <>
              <button type="button" onClick={() => move(-1)} aria-label="Previous photo" className="absolute left-3 top-1/2 inline-flex size-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/25 bg-[#07182a]/75 text-white shadow-lg transition-colors hover:bg-[#14365F] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:left-6 sm:size-12"><ArrowLeft aria-hidden="true" className="size-5" /></button>
              <button type="button" onClick={() => move(1)} aria-label="Next photo" className="absolute right-3 top-1/2 inline-flex size-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/25 bg-[#07182a]/75 text-white shadow-lg transition-colors hover:bg-[#14365F] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:right-6 sm:size-12"><ArrowRight aria-hidden="true" className="size-5" /></button>
            </>}
          </div>
        </div>}
      </dialog>
    </section>
  );
}
