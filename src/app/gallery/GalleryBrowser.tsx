"use client";

import Image from "next/image";
import { ArrowLeft, ArrowRight, Expand, LoaderCircle, X, ZoomIn, ZoomOut } from "lucide-react";
import { useEffect, useRef, useState, type MouseEvent, type TouchEvent } from "react";
import type { GalleryPhoto } from "@/lib/home-gallery";
import { shouldOptimizePublicImage } from "@/lib/public-image";

const viewerHistoryKey = "cpsarGalleryViewer";

function indexFromHash(photos: GalleryPhoto[]) {
  const index = photos.findIndex((photo) => photo.id === window.location.hash.slice(1));
  return index < 0 ? null : index;
}

function photoUrl(id?: string) {
  const url = new URL(window.location.href);
  url.hash = id ?? "";
  return url;
}

function PhotoCanvas({ photo, zoomed }: { photo: GalleryPhoto; zoomed: boolean }) {
  const [size, setSize] = useState({ width: photo.width ?? 1500, height: photo.height ?? 1000 });
  const [status, setStatus] = useState<"loading" | "loaded" | "error">("loading");
  const viewportRef = useRef<HTMLDivElement>(null);
  const [viewport, setViewport] = useState({ width: 0, height: 0 });

  useEffect(() => {
    const element = viewportRef.current;
    if (!element) return;
    const measure = () => setViewport({ width: element.clientWidth, height: element.clientHeight });
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  const fitWidth = Math.min(viewport.width, viewport.height * size.width / size.height);
  const zoomWidth = Math.round(fitWidth * 1.8);
  const zoomHeight = Math.round(zoomWidth * size.height / size.width);

  useEffect(() => {
    const element = viewportRef.current;
    if (!element) return;
    element.scrollLeft = zoomed ? (element.scrollWidth - element.clientWidth) / 2 : 0;
    element.scrollTop = zoomed ? (element.scrollHeight - element.clientHeight) / 2 : 0;
  }, [zoomed, zoomWidth, zoomHeight]);

  return (
    <div ref={viewportRef} tabIndex={zoomed ? 0 : undefined} role={zoomed ? "region" : undefined} aria-label={zoomed ? "Zoomed photo, scroll to explore" : undefined} className="relative h-full w-full overflow-auto focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#9be0f5]">
      {status === "loading" && (
        <div role="status" className="absolute inset-0 flex items-center justify-center gap-2 text-sm text-white/75">
          <LoaderCircle aria-hidden="true" className="size-5 animate-spin motion-reduce:animate-none" />
          Loading photo
        </div>
      )}
      {status === "error" ? (
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 px-5 text-center text-sm text-white/85">
          <p>This photo could not be loaded.</p>
          <a href={photo.src} target="_blank" rel="noreferrer" className="rounded-md px-3 py-2 font-semibold text-[#9be0f5] underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white">
            Open original photo
          </a>
        </div>
      ) : (
        <div className="flex min-h-full min-w-full items-center justify-center" style={zoomed && zoomWidth ? { width: zoomWidth, height: zoomHeight } : { height: "100%" }}>
          <Image
            src={photo.src}
            alt={photo.title}
            width={size.width}
            height={size.height}
            loading="eager"
            sizes={zoomed ? "180vw" : "(max-width: 767px) 100vw, 90vw"}
            onLoad={(event) => {
              const { naturalWidth, naturalHeight } = event.currentTarget;
              if (!photo.width && naturalWidth && naturalHeight) setSize({ width: naturalWidth, height: naturalHeight });
              setStatus("loaded");
            }}
            unoptimized={!shouldOptimizePublicImage(photo.src)}
            onError={() => setStatus("error")}
            style={zoomed && zoomWidth ? { width: zoomWidth, height: zoomHeight } : undefined}
            className={`block shrink-0 rounded-sm shadow-[0_12px_42px_rgba(0,0,0,0.3)] transition-opacity duration-200 motion-reduce:transition-none ${zoomed && zoomWidth ? "max-w-none" : "h-auto max-h-full w-auto max-w-full"} ${status === "loaded" ? "opacity-100" : "opacity-0"}`}
          />
        </div>
      )}
    </div>
  );
}

function ViewerArrow({ direction, onClick, className = "" }: {
  direction: "previous" | "next";
  onClick: () => void;
  className?: string;
}) {
  const Icon = direction === "previous" ? ArrowLeft : ArrowRight;
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={direction === "previous" ? "Previous photo" : "Next photo"}
      className={`size-11 shrink-0 items-center justify-center rounded-full border border-white/25 bg-white/5 text-white transition-colors hover:border-[#9be0f5] hover:bg-white/15 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#9be0f5] motion-reduce:transition-none ${className}`}
    >
      <Icon aria-hidden="true" className="size-5" />
    </button>
  );
}

export function GalleryBrowser({ photos }: { photos: GalleryPhoto[] }) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const [zoomed, setZoomed] = useState(false);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const stripRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLAnchorElement | null>(null);
  const lastPhotoId = useRef<string | null>(null);
  const touchStart = useRef<{ x: number; y: number } | null>(null);
  const isOpen = activeIndex !== null;
  const activePhoto = activeIndex === null ? null : photos[activeIndex];

  useEffect(() => {
    const syncFromUrl = () => {
      const index = indexFromHash(photos);
      if (index !== null) lastPhotoId.current = photos[index].id;
      setZoomed(false);
      setActiveIndex(index);
    };
    syncFromUrl();
    window.addEventListener("hashchange", syncFromUrl);
    window.addEventListener("popstate", syncFromUrl);
    return () => {
      window.removeEventListener("hashchange", syncFromUrl);
      window.removeEventListener("popstate", syncFromUrl);
    };
  }, [photos]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (isOpen && !dialog.open) {
      dialog.showModal();
      closeButtonRef.current?.focus();
    }
    if (!isOpen && dialog.open) {
      dialog.close();
      const target = triggerRef.current ?? (lastPhotoId.current ? document.getElementById(lastPhotoId.current) : null);
      triggerRef.current = null;
      window.requestAnimationFrame(() => target?.focus());
    }
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => { document.body.style.overflow = previous; };
  }, [isOpen]);

  useEffect(() => {
    const strip = stripRef.current;
    if (!strip || activeIndex === null) return;
    const selected = strip.querySelector<HTMLElement>('[aria-current="true"]');
    if (!selected) return;
    const left = selected.getBoundingClientRect().left - strip.getBoundingClientRect().left + strip.scrollLeft - (strip.clientWidth - selected.clientWidth) / 2;
    strip.scrollTo({
      left,
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth",
    });
  }, [activeIndex]);

  function openPhoto(index: number, fromGrid = false) {
    const photo = photos[index];
    lastPhotoId.current = photo.id;
    setZoomed(false);
    if (fromGrid) {
      window.history.pushState({ ...window.history.state, [viewerHistoryKey]: true }, "", photoUrl(photo.id));
    } else {
      window.history.replaceState(window.history.state, "", photoUrl(photo.id));
    }
    setActiveIndex(index);
  }

  function closeViewer() {
    setZoomed(false);
    setActiveIndex(null);
    if (window.history.state?.[viewerHistoryKey]) {
      window.history.back();
    } else {
      window.history.replaceState(window.history.state, "", photoUrl());
    }
  }

  function movePhoto(direction: -1 | 1) {
    if (activeIndex === null) return;
    openPhoto((activeIndex + direction + photos.length) % photos.length);
  }

  function handleGridClick(event: MouseEvent<HTMLAnchorElement>, index: number) {
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    triggerRef.current = event.currentTarget;
    openPhoto(index, true);
  }

  function handleTouchEnd(event: TouchEvent<HTMLDivElement>) {
    const start = touchStart.current;
    touchStart.current = null;
    if (!start || zoomed) return;
    const touch = event.changedTouches[0];
    const dx = touch.clientX - start.x;
    const dy = touch.clientY - start.y;
    if (Math.abs(dx) > 55 && Math.abs(dx) > Math.abs(dy) * 1.5) movePhoto(dx < 0 ? 1 : -1);
  }

  return (
    <section aria-label="CPSAR photographs" className="cpsar-container cpsar-section-space">
      <ul className="grid gap-3 min-[400px]:grid-cols-2 sm:gap-5 lg:grid-cols-3 xl:grid-cols-4">
        {photos.map((photo, index) => (
          <li key={photo.id} className="min-w-0">
            <a
              id={photo.id}
              href={`#${photo.id}`}
              aria-label={`View photo ${index + 1}, ${photo.title}`}
              onClick={(event) => handleGridClick(event, index)}
              className="group block overflow-hidden rounded-2xl border border-[#c7dce9] bg-white shadow-[0_6px_20px_rgba(20,54,95,0.06)] transition-[border-color,box-shadow] hover:border-[#5BC0DE] hover:shadow-[0_14px_30px_rgba(20,54,95,0.12)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#24578E] motion-reduce:transition-none"
            >
              <span className="relative block aspect-[4/3] overflow-hidden bg-[#dcebf3]">
                <Image src={photo.src} alt="" fill unoptimized={!shouldOptimizePublicImage(photo.src)} sizes="(max-width: 399px) 100vw, (max-width: 1023px) 50vw, (max-width: 1279px) 33vw, 25vw" className="object-cover transition-transform duration-500 group-hover:scale-[1.03] motion-reduce:transform-none motion-reduce:transition-none" />
                <span aria-hidden="true" className="absolute right-3 top-3 flex size-9 items-center justify-center rounded-full bg-[#14365F]/75 text-white"><Expand className="size-4" /></span>
              </span>
            </a>
          </li>
        ))}
      </ul>

      <dialog
        ref={dialogRef}
        aria-label="CPSAR photo viewer"
        onCancel={(event) => { event.preventDefault(); closeViewer(); }}
        onKeyDown={(event) => {
          if (zoomed && (event.target as HTMLElement).closest('[aria-label="Zoomed photo, scroll to explore"]')) return;
          if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
            event.preventDefault();
            movePhoto(event.key === "ArrowLeft" ? -1 : 1);
          }
        }}
        className="cpsar-gallery-viewer fixed inset-0 m-0 h-[100dvh] max-h-none w-full max-w-none overflow-hidden border-0 bg-[#091a2c] p-0 text-white backdrop:bg-[#091a2c]"
      >
        {activePhoto && activeIndex !== null && (
          <div className="flex h-full min-h-0 flex-col">
            <header className="flex shrink-0 items-center justify-between gap-3 border-b border-white/15 px-4 py-3 sm:px-7 lg:px-10">
              <div className="flex min-w-0 items-center gap-3">
                <span aria-hidden="true" className="h-7 w-1 shrink-0 rounded-full bg-[#5BC0DE]" />
                <div>
                  <p className="text-sm font-bold sm:text-base">CPSAR photo gallery</p>
                  <p className="text-xs tabular-nums text-white/65">Photo {activeIndex + 1} of {photos.length}</p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <button type="button" onClick={() => setZoomed((value) => !value)} aria-label={zoomed ? "Fit photo to screen" : "Zoom in"} aria-pressed={zoomed} className="cpsar-btn cpsar-btn-on-dark">
                  {zoomed ? <ZoomOut aria-hidden="true" className="size-5" /> : <ZoomIn aria-hidden="true" className="size-5" />}
                  <span className="hidden sm:inline">{zoomed ? "Fit photo" : "Zoom in"}</span>
                </button>
                <button ref={closeButtonRef} type="button" onClick={closeViewer} aria-label="Close photo viewer" className="cpsar-btn cpsar-btn-on-dark">
                  <X aria-hidden="true" className="size-5" /><span className="hidden sm:inline">Close</span>
                </button>
              </div>
            </header>

            <div
              className="grid min-h-0 flex-1 grid-cols-[minmax(0,1fr)] grid-rows-[minmax(0,1fr)] items-center gap-2 px-3 py-3 md:grid-cols-[44px_minmax(0,1fr)_44px] md:gap-4 md:px-5 lg:gap-6 lg:px-8"
              style={{ touchAction: zoomed ? "pan-x pan-y pinch-zoom" : "pan-y pinch-zoom" }}
              onTouchStart={(event) => { touchStart.current = { x: event.touches[0].clientX, y: event.touches[0].clientY }; }}
              onTouchEnd={handleTouchEnd}
              onTouchCancel={() => { touchStart.current = null; }}
            >
              <ViewerArrow direction="previous" onClick={() => movePhoto(-1)} className="hidden md:inline-flex" />
              <div className="relative h-full min-h-0 w-full overflow-hidden">
                <PhotoCanvas key={activePhoto.id} photo={activePhoto} zoomed={zoomed} />
              </div>
              <ViewerArrow direction="next" onClick={() => movePhoto(1)} className="hidden md:inline-flex" />
            </div>

            <footer className="shrink-0 border-t border-white/15 bg-[#10263d] px-4 pb-3 pt-3 sm:px-7 lg:px-10">
              <p aria-live="polite" aria-atomic="true" className="sr-only">
                Photo {activeIndex + 1} of {photos.length}, {activePhoto.title}
              </p>
              <div className="flex justify-center gap-2 md:hidden">
                <ViewerArrow direction="previous" onClick={() => movePhoto(-1)} className="inline-flex" />
                <ViewerArrow direction="next" onClick={() => movePhoto(1)} className="inline-flex" />
              </div>
              <div ref={stripRef} role="group" aria-label="Choose a photo" className="cpsar-gallery-filmstrip relative mt-3 flex gap-2 overflow-x-auto pb-1 md:mt-0">
                {photos.map((photo, index) => (
                  <button
                    key={photo.id}
                    type="button"
                    aria-label={`View photo ${index + 1}, ${photo.title}`}
                    aria-current={index === activeIndex ? "true" : undefined}
                    onClick={() => openPhoto(index)}
                    className={`relative h-12 w-[4.5rem] shrink-0 overflow-hidden rounded-md border-2 transition-[border-color,opacity] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9be0f5] sm:h-14 sm:w-20 motion-reduce:transition-none ${index === activeIndex ? "border-[#5BC0DE] opacity-100" : "border-transparent opacity-65 hover:opacity-100"}`}
                  >
                    <Image src={photo.src} alt="" fill unoptimized={!shouldOptimizePublicImage(photo.src)} sizes="80px" className="object-cover" />
                  </button>
                ))}
              </div>
            </footer>
          </div>
        )}
      </dialog>
    </section>
  );
}
