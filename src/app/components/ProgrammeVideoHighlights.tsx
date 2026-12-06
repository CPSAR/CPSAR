import Link from "next/link";
import { ArrowRight, Play } from "lucide-react";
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
    <section aria-labelledby="programme-highlights-title" className="mt-16 border-t border-[#b9d3e2] pt-12 sm:mt-20 sm:pt-16">
      <div className="grid gap-5 border-b border-[#b9d3e2] pb-7 sm:grid-cols-[minmax(0,1fr)_minmax(16rem,26rem)] sm:items-end">
        <div>
          <p className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-[#2877a7]"><Play aria-hidden="true" className="size-3.5" />From our programmes</p>
          <h2 id="programme-highlights-title" className="mt-3 text-3xl font-bold tracking-[-0.04em] text-[#14365F] sm:text-4xl">Programme highlights</h2>
        </div>
        <p className="leading-7 text-slate-600">Short films and recordings shared by CPSAR, grouped here after the full programme directory.</p>
      </div>

      <ul className="mt-7 grid gap-6 lg:grid-cols-2">
        {highlights.map((highlight) => (
          <li key={highlight.key} className="overflow-hidden rounded-2xl border border-[#c8dce8] bg-white shadow-[0_8px_28px_rgba(20,54,95,0.06)]">
            <div className="aspect-video bg-[#0d2746]">
              {highlight.kind === "embed" ? <iframe
                src={highlight.url}
                title={`${highlight.title} — ${highlight.programmeTitle}`}
                loading="lazy"
                referrerPolicy="strict-origin-when-cross-origin"
                allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
                className="size-full"
              /> : <video controls playsInline preload="metadata" className="size-full" aria-label={`${highlight.title} — ${highlight.programmeTitle}`}>
                <source src={highlight.url} />
                Your browser does not support the video element.
              </video>}
            </div>
            <div className="flex flex-col gap-3 p-5 sm:flex-row sm:items-end sm:justify-between sm:p-6">
              <div className="min-w-0">
                <p className="text-xs font-bold uppercase tracking-[0.13em] text-[#2877a7]">{highlight.programmeTitle}</p>
                <h3 className="mt-2 text-lg font-bold leading-snug text-[#14365F]">{highlight.title}</h3>
              </div>
              <Link href={`/programs/${encodeURIComponent(highlight.programmeSlug)}`} className="inline-flex min-h-10 shrink-0 items-center gap-2 self-start text-sm font-bold text-[#24578E] underline-offset-4 hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#24578E] sm:self-auto">
                Programme details <ArrowRight aria-hidden="true" className="size-4" />
              </Link>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
