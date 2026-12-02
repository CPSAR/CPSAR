"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowUpRight, BookOpenText, Search } from "lucide-react";

export type PublicationItem = {
  id: string;
  title: string;
  summary: string;
  body: string;
  category: string;
  authors: string;
  publicationDate: string;
  journal: string;
  doi: string;
  url: string;
};

export function ResearchLibrary({ publications }: { publications: PublicationItem[] }) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All");
  const categories = useMemo(() => ["All", ...new Set(publications.map((item) => item.category).filter(Boolean))], [publications]);
  const filtered = useMemo(() => publications.filter((item) => {
    const matchesCategory = category === "All" || item.category === category;
    const searchable = [item.title, item.summary, item.body, item.authors, item.journal, item.doi, item.category].join(" ").toLocaleLowerCase();
    return matchesCategory && searchable.includes(query.trim().toLocaleLowerCase());
  }), [publications, query, category]);

  return (
    <>
      <div className="grid gap-4 border-y border-[#c7dce9] py-5 sm:grid-cols-[minmax(0,1fr)_14rem] sm:items-end">
        <div>
          <label htmlFor="research-search" className="mb-2 block text-sm font-semibold text-[#173a60]">Search publications</label>
          <div className="relative"><Search aria-hidden="true" className="absolute left-4 top-1/2 size-5 -translate-y-1/2 text-[#55728d]" /><input id="research-search" type="search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Title, author, topic, or DOI" className="min-h-12 w-full rounded-lg border border-[#b8cfdf] bg-white pl-12 pr-4 text-[#173a60] outline-none focus:border-[#24578E] focus:ring-2 focus:ring-[#5BC0DE]/50" /></div>
        </div>
        <div><label htmlFor="research-category" className="mb-2 block text-sm font-semibold text-[#173a60]">Filter by type</label><select id="research-category" value={category} onChange={(event) => setCategory(event.target.value)} className="min-h-12 w-full rounded-lg border border-[#b8cfdf] bg-white px-3 text-[#173a60] outline-none focus:border-[#24578E] focus:ring-2 focus:ring-[#5BC0DE]/50">{categories.map((item) => <option key={item} value={item}>{item}</option>)}</select></div>
      </div>
      <p className="mt-5 text-sm text-slate-600" aria-live="polite">{filtered.length} {filtered.length === 1 ? "publication" : "publications"}</p>
      {filtered.length ? <ul className="mt-4 divide-y divide-[#d5e3ec] border-b border-[#d5e3ec]">
        {filtered.map((item) => <li key={item.id} className="grid gap-4 py-7 md:grid-cols-[minmax(0,1fr)_auto] md:items-start md:gap-8">
          <article className="min-w-0">
            <div className="flex flex-wrap items-center gap-2 text-xs font-semibold uppercase tracking-[0.12em] text-[#2877a7]">{item.category && <span>{item.category}</span>}{item.publicationDate && <><span aria-hidden="true" className="size-1 rounded-full bg-[#5BC0DE]" /><time dateTime={item.publicationDate}>{item.publicationDate}</time></>}</div>
            <h2 className="mt-2 break-words text-xl font-bold leading-snug text-[#14365F] sm:text-2xl">{item.title}</h2>
            {item.authors && <p className="mt-2 text-sm font-medium leading-6 text-[#355a7e]">{item.authors}</p>}
            {item.journal && <p className="mt-1 text-sm italic text-slate-600">{item.journal}</p>}
            {item.summary && <p className="mt-3 max-w-3xl leading-7 text-slate-600">{item.summary}</p>}
            {item.body && <p className="mt-3 max-w-3xl whitespace-pre-wrap text-sm leading-6 text-slate-600">{item.body}</p>}
            {item.doi && <p className="mt-3 break-all text-sm text-slate-600">DOI: {item.doi}</p>}
          </article>
          {item.url && <Link href={item.url} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center gap-2 justify-self-start rounded-full border border-[#24578E] px-4 text-sm font-bold text-[#24578E] transition-colors hover:bg-[#14365F] hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#24578E]">Read publication <ArrowUpRight aria-hidden="true" className="size-4" /></Link>}
        </li>)}
      </ul> : <div className="mt-6 border-l-4 border-[#5BC0DE] bg-white px-5 py-4 text-slate-600">No publications match those filters.</div>}
      {!publications.length && <div className="mt-6 rounded-xl border border-dashed border-[#9db9cc] bg-white p-6"><BookOpenText aria-hidden="true" className="size-6 text-[#24578E]" /><p className="mt-3 font-semibold text-[#173a60]">The research catalogue is ready for CPSAR publications.</p><p className="mt-1 text-sm leading-6 text-slate-600">Published resources categorized as Research will appear here with their authors, publication details, and links.</p></div>}
    </>
  );
}
