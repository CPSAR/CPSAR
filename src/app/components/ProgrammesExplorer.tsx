"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRight, Images, Search, X } from "lucide-react";
import { ProgrammeImageSlideshow } from "@/app/components/ProgrammeImageSlideshow";

export type ProgrammeCardItem = {
  id: string;
  title: string;
  slug: string;
  summary: string;
  audience: string;
  searchText: string;
  images: string[];
};

export function ProgrammesExplorer({ programmes }: { programmes: ProgrammeCardItem[] }) {
  const [query, setQuery] = useState("");
  const filtered = useMemo(() => {
    const normalized = query.trim().toLocaleLowerCase();
    if (!normalized) return programmes;
    return programmes.filter((programme) =>
      `${programme.title} ${programme.summary} ${programme.searchText}`.toLocaleLowerCase().includes(normalized),
    );
  }, [programmes, query]);

  return (
    <>
      <header className="mb-8 flex min-w-0 flex-col gap-5 border-b border-[#bfd5e3] pb-7 sm:mb-10 sm:pb-8 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#2877a7]">Explore our work</p>
          <h2 className="mt-2 text-3xl font-bold tracking-[-0.035em] text-[#14365F] sm:text-4xl">Find a programme to explore.</h2>
          <p className="mt-3 max-w-2xl leading-7 text-slate-600">Explore CPSAR’s learning, research, and community work. Search by programme name or topic, then open a programme to see its purpose, photos, and ways to take part.</p>
        </div>
        <p className="shrink-0 text-sm font-semibold text-[#24578E]" aria-live="polite">
          {programmes.length} published {programmes.length === 1 ? "programme" : "programmes"}
        </p>
      </header>

      <div className="mb-7 max-w-xl">
        <label htmlFor="programme-search" className="mb-2 block text-sm font-semibold text-[#173a60]">Search programmes</label>
        <div className="relative">
          <Search aria-hidden="true" className="pointer-events-none absolute left-4 top-1/2 size-5 -translate-y-1/2 text-[#55728d]" />
          <input
            id="programme-search"
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Try learning, research, or a programme name"
            className="min-h-14 w-full rounded-xl border border-[#b8cfdf] bg-white py-3 pl-12 pr-12 text-[#173a60] shadow-sm outline-none transition focus:border-[#24578E] focus:ring-2 focus:ring-[#5BC0DE]/50"
          />
          {query && <button type="button" onClick={() => setQuery("")} aria-label="Clear programme search" className="absolute right-2 top-1/2 flex size-10 -translate-y-1/2 items-center justify-center rounded-lg text-[#355a7e] hover:bg-[#eaf4f9] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#24578E]"><X aria-hidden="true" className="size-4" /></button>}
        </div>
      </div>

      {filtered.length ? (
        <>
          <p className="mb-5 text-sm text-slate-600" aria-live="polite">Showing {filtered.length} of {programmes.length} {programmes.length === 1 ? "programme" : "programmes"}</p>
          <div className="grid gap-5 md:grid-cols-2 xl:gap-7">
            {filtered.map((program) => {
              const href = `/programs/${encodeURIComponent(program.slug)}`;
              return (
                <article key={program.id} className="group flex h-full min-w-0 flex-col overflow-hidden rounded-2xl border border-[#c7dce9] bg-white shadow-[0_12px_34px_rgba(18,44,75,0.08)] transition-[transform,box-shadow,border-color] duration-300 hover:-translate-y-1 hover:border-[#5BC0DE] hover:shadow-[0_20px_44px_rgba(18,44,75,0.15)] motion-reduce:transform-none motion-reduce:transition-none">
                  {program.images.length ? <ProgrammeImageSlideshow images={program.images} title={program.title} href={href} heightClassName="h-60 sm:h-72" /> : <div aria-hidden="true" className="flex h-52 items-center justify-center bg-[radial-gradient(circle_at_top_right,rgba(91,192,222,0.34),transparent_38%),linear-gradient(145deg,#14365F,#07558E)] text-[#b7edfb] sm:h-60"><Images className="size-10" /></div>}
                  <div className="flex min-w-0 flex-1 flex-col p-5 sm:p-7">
                    <p className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-[#2877a7]"><span aria-hidden="true" className="h-px w-6 bg-[#5BC0DE]" />CPSAR programme</p>
                    <h3 className="mt-3 break-words text-2xl font-bold leading-tight tracking-[-0.03em] text-[#173a60] sm:text-3xl"><Link href={href} className="rounded-sm outline-offset-4 transition-colors hover:text-[#24578E] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#24578E]">{program.title}</Link></h3>
                    {program.summary && <div className="mt-4 flex-1"><p className="text-[0.68rem] font-bold uppercase tracking-[0.14em] text-[#54728b]">Purpose</p><p className="mt-1.5 leading-7 text-slate-600">{program.summary}</p></div>}
                    {program.audience && <div className="mt-4 rounded-lg border-l-2 border-[#5BC0DE] bg-[#f3f8fb] px-4 py-3"><p className="text-[0.68rem] font-bold uppercase tracking-[0.14em] text-[#54728b]">Designed for</p><p className="mt-1 text-sm leading-6 text-[#173a60]">{program.audience}</p></div>}
                    <div className="mt-6 border-t border-[#dbe7ee] pt-5"><Link href={href} className="inline-flex min-h-11 items-center gap-2 text-sm font-bold text-[#24578E] underline-offset-4 transition-colors hover:text-[#173a60] hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#24578E]">Learn more <ArrowRight aria-hidden="true" className="size-4 transition-transform group-hover:translate-x-1 motion-reduce:transform-none" /></Link></div>
                  </div>
                </article>
              );
            })}
          </div>
        </>
      ) : (
        <div className="rounded-2xl border border-[#c7dce9] bg-white px-6 py-10 text-center shadow-sm sm:px-10">
          <h3 className="text-xl font-bold text-[#14365F]">No matching programmes</h3>
          <p className="mx-auto mt-2 max-w-lg leading-7 text-slate-600">Try another search term, or clear the search to browse all published CPSAR programmes.</p>
          <button type="button" onClick={() => setQuery("")} className="mt-5 inline-flex min-h-11 items-center rounded-full bg-[#14365F] px-5 font-semibold text-white transition hover:bg-[#24578E] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#24578E]">Show all programmes</button>
        </div>
      )}
    </>
  );
}
