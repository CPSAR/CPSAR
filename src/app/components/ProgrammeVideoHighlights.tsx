import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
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
    <section aria-labelledby="programme-highlights-title" className="mt-[var(--cpsar-space-section-compact)] rounded-2xl bg-[#14365F] p-[var(--cpsar-space-card)] text-white">
      <div className="grid gap-4 sm:grid-cols-[minmax(0,1fr)_minmax(16rem,28rem)] sm:items-end sm:gap-8">
        <div>
          <h2 id="programme-highlights-title" className="cpsar-type-section font-bold ">Programme highlights</h2>
        </div>
        <p className="max-w-prose leading-7 text-[#d8e7f2]">Watch moments from CPSAR programmes, workshops, and community activities.</p>
      </div>

      <ul className="cpsar-stack cpsar-grid grid md:grid-cols-2">
        {highlights.map((highlight) => (
          <li key={highlight.key} className="group min-w-0 overflow-hidden rounded-2xl border border-white/15 bg-[#0e2d50] shadow-[0_12px_36px_rgba(4,19,36,0.2)] transition-[border-color,transform,box-shadow] duration-300 hover:-translate-y-1 hover:border-[#5BC0DE]/70 hover:shadow-[0_18px_42px_rgba(4,19,36,0.3)] motion-reduce:transform-none motion-reduce:transition-none">
            <div className="aspect-video overflow-hidden bg-[#0a2440]">
              <ProgrammeVideoPlayer video={highlight} programmeTitle={highlight.programmeTitle} />
            </div>
            <div className="flex min-h-32 flex-col gap-5 cpsar-pad lg:flex-row lg:items-center lg:justify-between">
              <div className="min-w-0 space-y-2">
                <p className="text-sm font-semibold text-[#83d8f0]">{highlight.programmeTitle}</p>
                <h3 className="cpsar-type-card break-words font-semibold text-white ">{highlight.title}</h3>
              </div>
              <Link href={`/programs/${encodeURIComponent(highlight.programmeSlug)}`} aria-label={`View ${highlight.programmeTitle} programme details`} className="cpsar-btn cpsar-btn-on-dark shrink-0 self-start sm:self-center">
                Explore <ArrowUpRight aria-hidden="true" className="size-4 text-[#83d8f0] transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 motion-reduce:transform-none" />
              </Link>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
