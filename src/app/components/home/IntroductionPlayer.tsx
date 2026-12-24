"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { Pause, Play } from "lucide-react";

const knownLength = 80;

function clock(seconds: number) {
  return `${Math.floor(seconds / 60)}:${String(Math.floor(seconds % 60)).padStart(2, "0")}`;
}

export function IntroductionPlayer() {
  const audio = useRef<HTMLAudioElement>(null);
  const [playing, setPlaying] = useState(false);
  const [time, setTime] = useState(0);
  const [length, setLength] = useState(knownLength);
  const [failed, setFailed] = useState(false);

  async function toggle() {
    const element = audio.current;
    if (!element) return;
    if (!element.paused) return element.pause();
    try { await element.play(); setFailed(false); }
    catch { setFailed(true); }
  }

  return (
    <div className="mt-8 max-w-xl">
      <div className="flex items-center gap-4 sm:gap-5">
        <div className="relative size-24 shrink-0 overflow-hidden rounded-2xl sm:size-28">
          <Image src="/images/cpsar-introduction.webp" alt="" fill sizes="112px" className="object-cover" />
        </div>
        <div className="min-w-0 flex-1">
          <p className="font-bold">Hear who we are</p>
          <div className="mt-2 flex items-center gap-3 sm:gap-4">
            <button type="button" onClick={toggle} aria-label={playing ? "Pause the introduction" : "Play the introduction"} className="flex size-12 shrink-0 items-center justify-center rounded-full bg-[#14365F] text-white transition-[background-color,transform] hover:bg-[#24578E] active:scale-95 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#14365F] motion-reduce:transform-none">
              {playing ? <Pause aria-hidden="true" className="size-5 fill-current" /> : <Play aria-hidden="true" className="ml-0.5 size-5 fill-current" />}
            </button>
            <div className="min-w-0 flex-1">
              <input
                type="range" min={0} max={Math.round(length)} step={1} value={Math.min(Math.round(time), Math.round(length))}
                aria-label="Position in the introduction" aria-valuetext={`${clock(time)} of ${clock(length)}`}
                onChange={(event) => { const next = Number(event.target.value); setTime(next); if (audio.current) audio.current.currentTime = next; }}
                className="-my-2.5 block h-11 w-full cursor-pointer accent-[#14365F]"
              />
              <p aria-hidden="true" className="text-sm tabular-nums text-[#425b72]">{clock(time)} / {clock(length)}</p>
            </div>
          </div>
        </div>
      </div>
      {failed && <p role="alert" className="mt-3 text-sm font-medium text-red-700">The introduction could not be played. Please try again.</p>}
      <audio
        ref={audio} preload="none" src="/audio/cpsar-introduction.mp4"
        onPlay={() => setPlaying(true)} onPause={() => setPlaying(false)} onEnded={() => setTime(0)}
        onTimeUpdate={(event) => setTime(event.currentTarget.currentTime)}
        onLoadedMetadata={(event) => { if (Number.isFinite(event.currentTarget.duration)) setLength(event.currentTarget.duration); if (time) event.currentTarget.currentTime = time; }}
      />
    </div>
  );
}
