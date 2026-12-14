import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Search } from "lucide-react";
import { PublicPageHeader } from "@/app/components/PublicPageHeader";
import { getPublishedContent, type PublicContentRecord } from "@/lib/public-content";

export const metadata: Metadata = { title: "Search CPSAR" };

const pages = [
  { title: "About CPSAR", href: "/about", description: "Our story, mission, and the association." },
  { title: "Programmes", href: "/programs", description: "Programmes, learning, and professional development." },
  { title: "Events", href: "/events", description: "Upcoming activities, events, and conferences." },
  { title: "Resources", href: "/resources", description: "Research, study materials, and downloadable resources." },
  { title: "Research and Publications", href: "/research", description: "CPSAR research, academic publications, and conference contributions." },
  { title: "News and updates", href: "/news", description: "Latest CPSAR news and announcements." },
  { title: "Leadership", href: "/leadership", description: "CPSAR leadership and team profiles." },
  { title: "Membership", href: "/membership", description: "Membership information and opportunities." },
  { title: "Partners", href: "/partners", description: "CPSAR partner organizations." },
  { title: "Alumni", href: "/alumni", description: "Connect with the CPSAR alumni community." },
  { title: "Contact", href: "/contact", description: "Contact the CPSAR team." },
];

const searchableTables = [
  { table: "programmes", label: "Programme", href: (item: PublicContentRecord) => `/programs/${text(item, "slug")}` },
  { table: "events", label: "Event", href: (item: PublicContentRecord) => `/events/${text(item, "slug")}` },
  { table: "news_articles", label: "News", href: (item: PublicContentRecord) => `/news/${text(item, "slug")}` },
  { table: "resources", label: "Resource", href: (item: PublicContentRecord) => /research|publication|conference/i.test(text(item, "category")) ? "/research" : "/resources" },
  { table: "partners", label: "Partner", href: () => "/partners" },
  { table: "leadership_members", label: "Team", href: () => "/leadership" },
  { table: "alumni_members", label: "Alumni", href: () => "/alumni" },
];

function text(item: PublicContentRecord, key: string) {
  return typeof item[key] === "string" ? item[key] as string : "";
}

export default async function SearchPage({ searchParams }: { searchParams: Promise<{ q?: string | string[] }> }) {
  const params = await searchParams;
  const rawQuery = typeof params.q === "string" ? params.q : "";
  const query = rawQuery.trim().slice(0, 100);
  const needle = query.toLocaleLowerCase();

  const contentGroups = query
    ? await Promise.all(searchableTables.map(async (collection) => ({ ...collection, items: await getPublishedContent(collection.table, 100) })))
    : [];

  const matchingPages = query ? pages.filter((page) => `${page.title} ${page.description}`.toLocaleLowerCase().includes(needle)) : [];
  const matchingContent = contentGroups.flatMap((group) => group.items
    .filter((item) => ["title", "name", "summary", "body", "bio", "role", "category", "caption", "alt_text"].some((field) => text(item, field).toLocaleLowerCase().includes(needle)))
    .map((item) => ({
      title: text(item, "title") || text(item, "name") || text(item, "caption") || group.label,
      description: text(item, "summary") || text(item, "role") || text(item, "category") || text(item, "caption"),
      label: group.label,
      href: group.href(item),
    })));

  const results = [...matchingPages.map((page) => ({ ...page, label: "Page" })), ...matchingContent].slice(0, 40);

  return (
    <main className="min-h-[65vh] bg-white">
      <PublicPageHeader eyebrow="Find your way" title="Search CPSAR" description="Search pages, programmes, events, news, and published resources." compact />
      <div className="cpsar-page-header-space mx-auto max-w-5xl px-[var(--cpsar-page-gutter)]">
        <form action="/search" role="search" className="border border-slate-200 bg-white p-3 shadow-[0_10px_30px_rgba(18,44,75,0.08)] sm:flex sm:items-center sm:p-4">
          <label htmlFor="site-search" className="sr-only">Search the website</label>
          <div className="relative flex-1">
            <Search aria-hidden="true" className="absolute left-4 top-1/2 size-5 -translate-y-1/2 text-[#24578E]" />
            <input id="site-search" name="q" type="search" defaultValue={query} maxLength={100} placeholder="What are you looking for?" className="min-h-12 w-full border border-slate-300 bg-white pl-12 pr-4 text-base text-slate-900 outline-none transition focus:border-[#24578E] focus:ring-2 focus:ring-[#5BC0DE]/40" />
          </div>
          <button className="mt-3 inline-flex min-h-12 w-full items-center justify-center gap-2 bg-[#14365F] px-6 font-semibold text-white transition hover:bg-[#24578E] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#14365F] sm:ml-3 sm:mt-0 sm:w-auto">Search <ArrowRight aria-hidden="true" className="size-4" /></button>
        </form>

        {query && <section aria-live="polite" className="mt-12">
          <div className="flex flex-col gap-2 border-b border-slate-200 pb-5 sm:flex-row sm:items-end sm:justify-between">
            <div><p className="text-xs font-bold uppercase tracking-[0.16em] text-[#2877a7]">Search results</p><h2 className="mt-2 text-2xl font-bold tracking-[-0.025em] text-[#173a60]">{results.length ? `${results.length} results for “${query}”` : `No results for “${query}”`}</h2></div>
          </div>
          {results.length ? <ul className="divide-y divide-slate-200 border-b border-slate-200">
            {results.map((result, index) => <li key={`${result.href}-${result.title}-${index}`} className="group py-6">
              <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#2877a7]">{result.label}</p>
              <Link href={result.href} className="mt-2 inline-flex items-center gap-2 text-xl font-bold leading-tight text-[#173a60] outline-offset-4 hover:text-[#24578E] hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#24578E]">{result.title}<ArrowRight aria-hidden="true" className="size-4 transition-transform group-hover:translate-x-1 motion-reduce:transform-none" /></Link>
              {result.description && <p className="mt-2 max-w-3xl leading-7 text-slate-600">{result.description}</p>}
            </li>)}
          </ul> : <p className="mt-6 max-w-2xl border-l-4 border-[#5BC0DE] bg-[#f3f8fb] px-6 py-5 leading-7 text-slate-600">Try another word or browse the navigation links.</p>}
        </section>}
      </div>
    </main>
  );
}
