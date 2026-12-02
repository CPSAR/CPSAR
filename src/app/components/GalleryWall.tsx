"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, X } from "lucide-react";

export type GalleryImage = {
  id: string;
  src: string;
  alt: string;
  caption: string;
  collection: "Association archive" | "Programme" | "Event";
  sourceTitle?: string;
  sourceHref?: string;
};

const composition = [
  "aspect-[4/5]",
  "aspect-[5/4]",
  "aspect-[4/3]",
  "aspect-[3/4]",
  "aspect-[5/4]",
  "aspect-[4/5]",
];

export function GalleryWall({ images }: { images: GalleryImage[] }) {
  const [selected, setSelected] = useState<GalleryImage | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (selected && !dialog.open) dialog.showModal();
    if (!selected && dialog.open) dialog.close();
  }, [selected]);

  return (
    <>
      <div className="columns-1 gap-5 sm:columns-2 lg:columns-3 xl:gap-7">
        {images.map((image, index) => (
          <figure key={image.id} className="mb-5 break-inside-avoid sm:mb-6">
            <button type="button" onClick={() => setSelected(image)} aria-label={`View photograph: ${image.alt}`} className={`group relative block w-full overflow-hidden bg-[#d6e6ef] text-left focus-visible:outline focus-visible:outline-4 focus-visible:outline-offset-4 focus-visible:outline-[#5BC0DE] ${composition[index % composition.length]}`}>
              <Image src={image.src} alt={image.alt} fill sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw" unoptimized className="object-cover transition-transform duration-500 group-hover:scale-[1.025] motion-reduce:transform-none motion-reduce:transition-none" />
              <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#071d35]/85 via-[#071d35]/25 to-transparent px-5 pb-5 pt-16 text-white opacity-0 transition-opacity duration-200 group-hover:opacity-100 group-focus-visible:opacity-100 motion-reduce:transition-none">
                <span className="block text-[0.68rem] font-bold uppercase tracking-[0.14em] text-[#b8eafa]">{image.collection}</span>
                <span className="mt-1 block text-sm font-semibold leading-5">{image.caption || image.alt}</span>
              </span>
            </button>
            <figcaption className="flex items-start justify-between gap-3 border-b border-[#c7dce9] py-3">
              <div className="min-w-0">
                <p className="text-[0.65rem] font-bold uppercase tracking-[0.14em] text-[#2877a7]">{image.collection}</p>
                <p className="mt-1 text-sm leading-5 text-[#355a7e]">{image.caption || image.alt}</p>
              </div>
              {image.sourceHref && image.sourceTitle && <Link href={image.sourceHref} aria-label={`View ${image.sourceTitle}`} className="mt-1 inline-flex size-9 shrink-0 items-center justify-center text-[#24578E] transition-colors hover:bg-white hover:text-[#14365F] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#24578E]"><ArrowUpRight aria-hidden="true" className="size-4" /></Link>}
            </figcaption>
          </figure>
        ))}
      </div>

      <dialog ref={dialogRef} onClose={() => setSelected(null)} onClick={(event) => { if (event.target === dialogRef.current) setSelected(null); }} aria-label={selected?.alt ?? "CPSAR photograph"} className="m-auto max-h-[94svh] max-w-[min(94vw,1200px)] overflow-visible border-0 bg-transparent p-0 text-white backdrop:bg-[#071d35]/95 backdrop:backdrop-blur-sm">
        {selected && <div className="relative flex max-h-[94svh] min-w-[min(94vw,24rem)] flex-col bg-[#071d35] p-3 sm:p-4">
          <button type="button" autoFocus onClick={() => setSelected(null)} aria-label="Close photograph" className="absolute right-5 top-5 z-10 flex size-11 items-center justify-center rounded-full bg-[#071d35]/80 text-white ring-1 ring-white/30 hover:bg-white hover:text-[#14365F] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"><X aria-hidden="true" className="size-5" /></button>
          <div className="relative min-h-0 flex-1 overflow-hidden" style={{ height: "min(76svh, 850px)", width: "min(90vw, 1120px)" }}>
            <Image src={selected.src} alt={selected.alt} fill sizes="90vw" unoptimized className="object-contain" />
          </div>
          <div className="flex flex-wrap items-center justify-between gap-3 px-1 pt-3 text-sm">
            <p className="leading-6 text-white/90">{selected.caption || selected.alt}</p>
            {selected.sourceHref && selected.sourceTitle && <Link href={selected.sourceHref} onClick={() => setSelected(null)} className="inline-flex min-h-10 items-center gap-2 font-semibold text-[#9be0f5] underline-offset-4 hover:underline">{selected.sourceTitle}<ArrowUpRight aria-hidden="true" className="size-4" /></Link>}
          </div>
        </div>}
      </dialog>
    </>
  );
}
