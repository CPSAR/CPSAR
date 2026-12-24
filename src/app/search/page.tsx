import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Search } from "lucide-react";
import { PublicPageHeader } from "@/app/components/PublicPageHeader";
import { getPublishedContent, type PublicContentRecord } from "@/lib/public-content";

export const metadata: Metadata = { title: "Search", description: "Search CPSAR programmes, events, news and resources.", robots: { index: false } };

const pages = [
  { title: "About CPSAR", href: "/about", description: "Our story, mission, and the association." },
  { title: "Programmes", href: "/programs", description: "Programmes, learning, and professional development." },
  { title: "Events", href: "/events", description: "Upcoming activities, events, and conferences." },
  { title: "Gallery", href: "/gallery", description: "Photographs from CPSAR activities and gatherings." },
  { title: "Resources", href: "/resources", description: "Research, study materials, and downloadable resources." },
  { title: "Self-check tools", href: "/self-check", description: "Private anxiety, mood and alcohol use questionnaires." },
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

function currentTimestamp() {
  return Date.now();
}

export default async function SearchPage({ searchParams }: { searchParams: Promise<{ q?: string | string[] }> }) {
  const params = await searchParams;
  const rawQuery = typeof params.q === "string" ? params.q : "";
  const query = rawQuery.trim().slice(0, 100);
  const now = currentTimestamp();
  const needle = query.toLocaleLowerCase();

  const contentGroups = query
    ? await Promise.all(searchableTables.map(async (collection) => ({ ...collection, items: await getPublishedContent(collection.table, 100) })))
    : [];

  const matchingPages = query ? pages.filter((page) => `${page.title} ${page.description}`.toLocaleLowerCase().includes(needle)) : [];
  const matchingContent = contentGroups.flatMap((group) => group.items
    .filter((item) => group.table !== "news_articles" || !text(item, "published_at") || Date.parse(text(item, "published_at")) <= now)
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
      <PublicPageHeader title="Search" description="Search pages, programmes, events, news, and published resources." />
      <div className="cpsar-container cpsar-page-header-space">
        <form action="/search" role="search" className="mx-auto max-w-3xl rounded-2xl border border-slate-200 bg-white p-3 shadow-[0_10px_30px_rgba(18,44,75,0.08)] sm:flex sm:items-center sm:p-4">
          <label htmlFor="site-search" className="sr-only">Search the website</label>
          <div className="relative flex-1">
            <Search aria-hidden="true" className="absolute left-4 top-1/2 size-5 -translate-y-1/2 text-[#24578E]" />
            <input id="site-search" name="q" type="search" defaultValue={query} maxLength={100} placeholder="What are you looking for?" className="min-h-12 w-full rounded-full border border-slate-300 bg-white pl-12 pr-4 text-base text-slate-900 outline-none transition focus:border-[#24578E] focus:ring-2 focus:ring-[#5BC0DE]/40" />
          </div>
          <button className="cpsar-btn cpsar-btn-primary mt-3 w-full sm:ml-3 sm:mt-0 sm:w-auto">Search <ArrowRight aria-hidden="true" className="size-4" /></button>
        </form>

        {query && <section aria-live="polite" className="mx-auto mt-12 max-w-4xl">
          <div className="flex flex-col gap-2 border-b border-slate-200 pb-5 sm:flex-row sm:items-end sm:justify-between">
            <div><h2 className="cpsar-type-section mt-2 font-bold text-[#173a60]">{results.length ? `${results.length} ${results.length === 1 ? "result" : "results"} for “${query}”` : `No results for “${query}”`}</h2></div>
          </div>
          {results.length ? <ul className="divide-y divide-slate-200 border-b border-slate-200">
            {results.map((result, index) => <li key={`${result.href}-${result.title}-${index}`} className="group py-6">
              <p className="text-sm font-semibold text-[#2877a7]">{result.label}</p>
              <Link href={result.href} className="mt-2 inline-flex items-center gap-2 text-xl font-bold leading-tight text-[#173a60] outline-offset-4 hover:text-[#24578E] hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#24578E]">{result.title}<ArrowRight aria-hidden="true" className="size-4 transition-transform group-hover:translate-x-1 motion-reduce:transform-none" /></Link>
              {result.description && <p className="mt-2 max-w-3xl leading-7 text-slate-600">{result.description}</p>}
            </li>)}
          </ul> : <p className="mt-6 max-w-2xl border-l-4 border-[#5BC0DE] bg-[#f3f8fb] px-6 py-5 leading-7 text-slate-600">Try another word or browse the navigation links.</p>}
        </section>}
      </div>
    </main>
  );
}
