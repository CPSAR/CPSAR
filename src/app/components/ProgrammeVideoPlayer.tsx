"use client";

import { useState } from "react";
import Image from "next/image";
import { Play } from "lucide-react";
import type { ProgrammeVideoHighlight } from "@/lib/programme-videos";
import { shouldOptimizePublicImage } from "@/lib/public-image";

export function ProgrammeVideoPlayer({ video, programmeTitle }: { video: ProgrammeVideoHighlight; programmeTitle: string }) {
  const [playing, setPlaying] = useState(false);

  if (playing) {
    if (video.kind === "embed") {
      const autoplayUrl = new URL(video.url);
      autoplayUrl.searchParams.set("autoplay", "1");
      autoplayUrl.searchParams.set("playsinline", "1");

      return (
        <iframe
          src={autoplayUrl.toString()}
          title={`${video.title} — ${programmeTitle}`}
          referrerPolicy="strict-origin-when-cross-origin"
          allow="autoplay; accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          allowFullScreen
          className="size-full"
        />
      );
    }

    return (
      <video controls autoPlay playsInline preload="auto" poster={video.poster} className="size-full" aria-label={`${video.title} — ${programmeTitle}`}>
        <source src={video.url} />
        Your browser does not support the video element.
      </video>
    );
  }

  return (
    <button
      type="button"
      onClick={() => setPlaying(true)}
      aria-label={`Play ${video.title} from ${programmeTitle}`}
      className="group relative block size-full overflow-hidden bg-[#0d2746] text-left focus-visible:outline focus-visible:outline-4 focus-visible:outline-offset-[-4px] focus-visible:outline-[#5BC0DE]"
    >
      {video.poster && <Image src={video.poster} alt="" fill sizes="(max-width: 1023px) 100vw, 50vw" unoptimized={!shouldOptimizePublicImage(video.poster)} className="object-cover transition-transform duration-500 group-hover:scale-[1.035] motion-reduce:transform-none motion-reduce:transition-none" />}
      <span aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-[#0b2948]/75 via-[#0b2948]/15 to-transparent" />
      <span className="absolute inset-0 flex flex-col items-center justify-center gap-3 text-white">
        <span className="flex size-16 items-center justify-center rounded-full border border-white/70 bg-[#14365F]/80 text-[#5BC0DE] shadow-xl backdrop-blur-sm transition duration-300 group-hover:scale-105 group-hover:bg-[#5BC0DE] group-hover:text-[#14365F] motion-reduce:transform-none motion-reduce:transition-none sm:size-[4.5rem]">
          <Play aria-hidden="true" className="ml-1 size-7 fill-current" />
        </span>
        <span className="rounded-full bg-[#0b2948]/55 px-4 py-1.5 text-sm font-semibold backdrop-blur-sm">Play highlight</span>
      </span>
    </button>
  );
}
