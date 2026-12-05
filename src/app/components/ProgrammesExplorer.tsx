"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRight, Images, Search, X } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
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
  const filtered = useMemo(() => {
    const normalized = query.trim().toLocaleLowerCase();
    if (!normalized) return programmes;
    return programmes.filter((programme) =>
      `${programme.title} ${programme.summary} ${programme.searchText}`.toLocaleLowerCase().includes(normalized),
    );
  }, [programmes, query]);

  return (
    <>
      <header className="mb-8 flex min-w-0 flex-col gap-4 border-b-2 border-[var(--cpsar-navy)] pb-6 sm:mb-10 sm:flex-row sm:items-end sm:justify-between">
        <div><p className="text-xs font-bold uppercase tracking-[0.16em] text-[var(--cpsar-cyan)]">Programme index</p><h2 className="mt-2 text-2xl font-bold tracking-[-0.035em] text-[var(--cpsar-navy)] sm:text-3xl">Published programmes</h2></div>
        <p className="shrink-0 text-sm font-semibold text-[var(--cpsar-navy-light)]" aria-live="polite">{programmes.length.toString().padStart(2, "0")} {programmes.length === 1 ? "programme" : "programmes"}</p>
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
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3 }}
          >
            <p className="mb-4 text-sm text-slate-600" aria-live="polite">Showing {filtered.length} of {programmes.length}</p>
            <ol className="divide-y divide-[#e2e8f0] border-y border-[#e2e8f0]">
              {filtered.map((program, index) => {
                const href = `/programs/${encodeURIComponent(program.slug)}`;
                return (
                  <motion.li
                    key={program.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4, delay: index * 0.05 }}
                    className="grid min-w-0 gap-0 bg-white lg:grid-cols-2 hover:shadow-lg transition-shadow duration-300"
                  >
                    <div className={`relative min-w-0 p-6 sm:p-8 lg:flex lg:flex-col lg:justify-center lg:px-10 lg:py-10 ${index % 2 ? "lg:order-2" : ""}`}>
                      <p className="text-xs font-bold uppercase tracking-[0.14em] text-[var(--cpsar-cyan)]">Programme {String(index + 1).padStart(2, "0")}</p>
                      <h3 className="mt-3 break-words text-2xl font-bold leading-tight tracking-[-0.03em] text-[var(--cpsar-navy)] sm:text-3xl"><Link href={href} className="rounded-sm underline-offset-4 outline-offset-4 transition-all duration-200 hover:text-[var(--cpsar-accent)] hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-[var(--cpsar-navy)]">{program.title}</Link></h3>
                      {program.summary && <div className="mt-4"><p className="text-[0.68rem] font-bold uppercase tracking-[0.14em] text-[#64748b]">Purpose</p><p className="mt-1.5 leading-7 text-slate-600">{program.summary}</p></div>}
                      {program.audience && <div className="mt-4 border-l-2 border-[var(--cpsar-cyan)] bg-gradient-to-r from-[var(--cpsar-cyan)]/10 to-transparent px-4 py-3 rounded-r-lg"><p className="text-[0.68rem] font-bold uppercase tracking-[0.14em] text-[#64748b]">Designed for</p><p className="mt-1 text-sm leading-6 text-[var(--cpsar-navy)]">{program.audience}</p></div>}
                      {(program.cadence || program.scale) && <dl className="mt-4 grid gap-x-5 gap-y-3 border-y border-[#dbe7ee] py-3 sm:grid-cols-2">
                        {program.cadence && <div><dt className="text-[0.68rem] font-bold uppercase tracking-[0.12em] text-[#64748b]">Cadence</dt><dd className="mt-1 text-sm font-semibold leading-6 text-[var(--cpsar-navy)]">{program.cadence}</dd></div>}
                        {program.scale && <div><dt className="text-[0.68rem] font-bold uppercase tracking-[0.12em] text-[#64748b]">Reach</dt><dd className="mt-1 text-sm font-semibold leading-6 text-[var(--cpsar-navy)]">{program.scale}</dd></div>}
                      </dl>}
                      <Link href={href} className="mt-5 inline-flex min-h-11 items-center gap-2 self-start text-sm font-bold text-[var(--cpsar-navy)] underline-offset-4 transition-all duration-200 hover:text-[var(--cpsar-accent)] hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--cpsar-navy)]">Explore programme <ArrowRight aria-hidden="true" className="size-4 transition-transform hover:translate-x-1" /></Link>
                    </div>
                    <div className={`min-w-0 bg-gradient-to-br from-[#e0f2fe] to-[#f0f9ff] ${index % 2 ? "lg:order-1" : ""}`}>
                      {program.images.length ? <ProgrammeImageSlideshow images={program.images} title={program.title} href={href} heightClassName="h-60 sm:h-80 lg:h-full lg:min-h-[24rem]" /> : <div aria-hidden="true" className="flex h-52 items-center justify-center bg-[linear-gradient(145deg,var(--cpsar-navy),var(--cpsar-navy-light))] text-[var(--cpsar-cyan)] sm:h-72 lg:h-full lg:min-h-[24rem]"><Images className="size-10" /></div>}
                    </div>
                  </motion.li>
                );
              })}
            </ol>
          </motion.div>
        ) : (
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.95 }}
          transition={{ duration: 0.3 }}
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
