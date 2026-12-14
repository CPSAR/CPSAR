import Link from "next/link";
import { ArrowUpRight, Play } from "lucide-react";
import { ProgrammeVideoPlayer } from "@/app/components/ProgrammeVideoPlayer";
import type { ProgrammeVideoHighlight } from "@/lib/programme-videos";

export type ProgrammeVideoGroup = {
  programmeTitle: string;
  programmeSlug: string;
  videos: ProgrammeVideoHighlight[];
};

export function ProgrammeVideoHighlights({ groups }: { groups: ProgrammeVideoGroup[] }) {
  const highlights = groups.flatMap((group) => group.videos.map((video, index) => ({
    ...video,
    programmeTitle: group.programmeTitle,
    programmeSlug: group.programmeSlug,
    key: `${group.programmeSlug}-${index}`,
  })));

  if (!highlights.length) return null;

  return (
    <section aria-labelledby="programme-highlights-title" className="mt-16 overflow-hidden rounded-[1.75rem] bg-[#14365F] px-5 py-8 text-white shadow-[0_24px_64px_rgba(20,54,95,0.18)] sm:mt-20 sm:rounded-[2rem] sm:px-8 sm:py-10 lg:mt-24 lg:px-11 lg:py-12">
      <div className="grid gap-5 border-b border-white/15 pb-7 sm:grid-cols-[minmax(0,1fr)_minmax(16rem,28rem)] sm:items-end sm:gap-8 sm:pb-9">
        <div>
          <p className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-[#83d8f0]"><Play aria-hidden="true" className="size-3.5" />CPSAR in motion</p>
          <h2 id="programme-highlights-title" className="mt-3 text-3xl font-bold leading-tight tracking-[-0.04em] sm:text-4xl lg:text-[2.75rem]">Programme highlights</h2>
        </div>
        <p className="max-w-prose text-sm leading-6 text-[#d8e7f2] sm:text-base sm:leading-7">Watch moments from CPSAR programmes, workshops, and community activities.</p>
      </div>

      <ul className="mt-7 grid gap-5 sm:mt-9 sm:gap-7 lg:grid-cols-2">
        {highlights.map((highlight) => (
          <li key={highlight.key} className="group min-w-0 overflow-hidden rounded-2xl border border-white/15 bg-[#0e2d50] shadow-[0_12px_36px_rgba(4,19,36,0.2)] transition-[border-color,transform,box-shadow] duration-300 hover:-translate-y-1 hover:border-[#5BC0DE]/70 hover:shadow-[0_18px_42px_rgba(4,19,36,0.3)] motion-reduce:transform-none motion-reduce:transition-none">
            <div className="aspect-video overflow-hidden bg-[#0a2440]">
              <ProgrammeVideoPlayer video={highlight} programmeTitle={highlight.programmeTitle} />
            </div>
            <div className="flex min-h-32 flex-col gap-5 p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6 lg:p-7">
              <div className="min-w-0 space-y-2">
                <p className="text-[0.68rem] font-bold uppercase tracking-[0.15em] text-[#83d8f0]">{highlight.programmeTitle}</p>
                <h3 className="break-words text-lg font-semibold leading-snug text-white sm:text-xl">{highlight.title}</h3>
              </div>
              <Link href={`/programs/${encodeURIComponent(highlight.programmeSlug)}`} aria-label={`View ${highlight.programmeTitle} programme details`} className="inline-flex min-h-11 shrink-0 items-center gap-2 self-start rounded-full border border-white/25 px-4 text-sm font-semibold text-white transition-colors hover:border-[#83d8f0] hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-[#83d8f0] sm:self-center">
                Explore <ArrowUpRight aria-hidden="true" className="size-4 text-[#83d8f0] transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 motion-reduce:transform-none" />
              </Link>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
