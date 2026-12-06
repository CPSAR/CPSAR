"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRight, Images, Search, X } from "lucide-react";
import { motion, AnimatePresence, useReducedMotion } from "motion/react";
import { ProgrammeImageSlideshow } from "@/app/components/ProgrammeImageSlideshow";

export type ProgrammeCardItem = {
  id: string;
  title: string;
  slug: string;
  summary: string;
  audience: string;
  cadence: string;
  scale: string;
  searchText: string;
  images: string[];
};

export function ProgrammesExplorer({ programmes }: { programmes: ProgrammeCardItem[] }) {
  const [query, setQuery] = useState("");
  const reduceMotion = useReducedMotion();
  const filtered = useMemo(() => {
    const normalized = query.trim().toLocaleLowerCase();
    if (!normalized) return programmes;
    return programmes.filter((programme) =>
      `${programme.title} ${programme.summary} ${programme.searchText}`.toLocaleLowerCase().includes(normalized),
    );
  }, [programmes, query]);

  return (
    <>
      <header className="mb-8 flex min-w-0 flex-col gap-4 border-b border-[#b9d3e2] pb-6 sm:mb-10 sm:flex-row sm:items-end sm:justify-between">
        <div><p className="text-xs font-bold uppercase tracking-[0.16em] text-[#2877a7]">CPSAR programme directory</p><h2 className="mt-2 text-3xl font-bold tracking-[-0.04em] text-[var(--cpsar-navy)] sm:text-4xl">Explore the programmes</h2><p className="mt-3 max-w-2xl text-base leading-7 text-slate-600">Read what each programme is for, who it serves, and how to learn more.</p></div>
        <p className="shrink-0 rounded-full border border-[#b9d3e2] bg-white px-4 py-2 text-sm font-semibold text-[var(--cpsar-navy)]" aria-live="polite">{programmes.length.toString().padStart(2, "0")} {programmes.length === 1 ? "programme" : "programmes"}</p>
      </header>

      <div className="mb-8 max-w-xl">
        <label htmlFor="programme-search" className="mb-2 block text-sm font-semibold text-[var(--cpsar-navy)]">Search programmes</label>
        <div className="relative">
          <Search aria-hidden="true" className="pointer-events-none absolute left-4 top-1/2 size-5 -translate-y-1/2 text-[#64748b]" />
          <input
            id="programme-search"
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Try learning, research, or a programme name"
            className="min-h-14 w-full rounded-xl border border-[#cbd5e1] bg-white py-3 pl-12 pr-12 text-[var(--cpsar-navy)] shadow-sm outline-none transition-all duration-200 focus:border-[var(--cpsar-cyan)] focus:ring-2 focus:ring-[var(--cpsar-cyan)]/50 focus:shadow-lg"
          />
          {query && <button type="button" onClick={() => setQuery("")} aria-label="Clear programme search" className="absolute right-2 top-1/2 flex size-10 -translate-y-1/2 items-center justify-center rounded-lg text-[#64748b] hover:bg-[#f1f5f9] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[var(--cpsar-navy)] transition-all duration-200"><X aria-hidden="true" className="size-4" /></button>}
        </div>
      </div>

      <AnimatePresence mode="wait">
        {filtered.length ? (
          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduceMotion ? undefined : { opacity: 0, y: -10 }}
            transition={{ duration: reduceMotion ? 0 : 0.3 }}
          >
            <p className="mb-4 text-sm text-slate-600" aria-live="polite">Showing {filtered.length} of {programmes.length}</p>
            <ol className="space-y-6">
              {filtered.map((program, index) => {
                const href = `/programs/${encodeURIComponent(program.slug)}`;
                return (
                  <motion.li
                    key={program.id}
                    initial={reduceMotion ? false : { opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: reduceMotion ? 0 : 0.4, delay: reduceMotion ? 0 : index * 0.05 }}
                    className="group grid min-w-0 overflow-hidden rounded-2xl border border-[#c8dce8] bg-white shadow-[0_8px_28px_rgba(20,54,95,0.06)] transition-[border-color,box-shadow] duration-300 hover:border-[#7ccde5] hover:shadow-[0_18px_44px_rgba(20,54,95,0.12)] motion-reduce:transition-none lg:grid-cols-2"
                  >
                    <div className={`relative order-1 min-w-0 bg-[#e5f2f8] ${index % 2 ? "lg:order-2" : "lg:order-1"}`}>
                      {program.images.length ? <ProgrammeImageSlideshow images={program.images} title={program.title} href={href} heightClassName="h-56 sm:h-72 lg:h-full lg:min-h-[25rem]" /> : <div aria-hidden="true" className="flex h-56 items-center justify-center bg-[linear-gradient(145deg,var(--cpsar-navy),var(--cpsar-navy-light))] text-[var(--cpsar-cyan)] sm:h-72 lg:h-full lg:min-h-[25rem]"><Images className="size-10" /></div>}
                    </div>
                    <div className={`order-2 flex min-w-0 flex-col p-6 sm:p-8 lg:justify-center lg:px-10 lg:py-10 ${index % 2 ? "lg:order-1" : "lg:order-2"}`}>
                      <p className="text-xs font-bold uppercase tracking-[0.15em] text-[#2877a7]">Programme {String(index + 1).padStart(2, "0")}</p>
                      <h3 className="mt-3 break-words text-2xl font-bold leading-tight tracking-[-0.035em] text-[var(--cpsar-navy)] sm:text-3xl"><Link href={href} className="rounded-sm underline-offset-4 outline-offset-4 transition-colors hover:text-[#2877a7] hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-[var(--cpsar-navy)]">{program.title}</Link></h3>
                      {program.summary && <div className="mt-5 border-l-[3px] border-[var(--cpsar-cyan)] pl-4"><p className="text-[0.68rem] font-bold uppercase tracking-[0.14em] text-[#54728b]">Purpose</p><p className="mt-2 text-base leading-7 text-slate-700">{program.summary}</p></div>}
                      {(program.audience || program.cadence || program.scale) && <dl className="mt-5 grid gap-3 sm:grid-cols-2">
                        {program.audience && <div className="rounded-xl bg-[#f2f8fb] p-4 sm:col-span-2"><dt className="text-[0.68rem] font-bold uppercase tracking-[0.12em] text-[#54728b]">Designed for</dt><dd className="mt-1.5 text-sm leading-6 text-[var(--cpsar-navy)]">{program.audience}</dd></div>}
                        {program.cadence && <div className="rounded-xl bg-[#f2f8fb] p-4"><dt className="text-[0.68rem] font-bold uppercase tracking-[0.12em] text-[#54728b]">Cadence</dt><dd className="mt-1.5 text-sm font-semibold leading-6 text-[var(--cpsar-navy)]">{program.cadence}</dd></div>}
                        {program.scale && <div className="rounded-xl bg-[#f2f8fb] p-4"><dt className="text-[0.68rem] font-bold uppercase tracking-[0.12em] text-[#54728b]">Reach</dt><dd className="mt-1.5 text-sm font-semibold leading-6 text-[var(--cpsar-navy)]">{program.scale}</dd></div>}
                      </dl>}
                      <Link href={href} className="mt-6 inline-flex min-h-12 items-center gap-2 self-start rounded-full bg-[var(--cpsar-navy)] px-5 text-sm font-bold text-white transition-[transform,background-color] duration-200 hover:-translate-y-0.5 hover:bg-[#24578E] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-[var(--cpsar-navy)] motion-reduce:transform-none motion-reduce:transition-none">Programme details <ArrowRight aria-hidden="true" className="size-4 transition-transform group-hover:translate-x-1 motion-reduce:transform-none" /></Link>
                    </div>
                  </motion.li>
                );
              })}
            </ol>
          </motion.div>
        ) : (
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={reduceMotion ? undefined : { opacity: 0, scale: 0.95 }}
          transition={{ duration: reduceMotion ? 0 : 0.3 }}
          className="rounded-2xl border border-[#cbd5e1] bg-white px-6 py-10 text-center shadow-lg sm:px-10"
        >
          <h3 className="text-xl font-bold text-[var(--cpsar-navy)]">No matching programmes</h3>
          <p className="mx-auto mt-2 max-w-lg leading-7 text-slate-600">Try another search term, or clear the search to browse all published CPSAR programmes.</p>
          <button type="button" onClick={() => setQuery("")} className="mt-5 inline-flex min-h-11 items-center rounded-full bg-gradient-to-r from-[var(--cpsar-navy)] to-[var(--cpsar-navy-light)] px-5 font-semibold text-white transition-all duration-200 hover:shadow-lg hover:shadow-[var(--cpsar-navy)]/25 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--cpsar-navy)]">Show all programmes</button>
        </motion.div>
      )}
      </AnimatePresence>
    </>
  );
}
