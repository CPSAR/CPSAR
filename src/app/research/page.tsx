import type { Metadata } from "next";
import { ResearchLibrary } from "@/app/components/ResearchLibrary";
import { getPublishedContent, type PublicContentRecord } from "@/lib/public-content";

export const metadata: Metadata = {
  title: "Research and Publications",
  description: "Explore research and publications shared by the Clinical Psychology Students Association of Rwanda.",
};

function text(item: PublicContentRecord, field: string) {
  return typeof item[field] === "string" ? item[field] as string : "";
}

export default async function ResearchPage() {
  const resources = await getPublishedContent("resources", 500);
  const publications = resources
    .filter((item) => /research|publication|conference/i.test(text(item, "category")))
    .map((item) => ({
      id: item.id,
      title: text(item, "title"),
      summary: text(item, "summary"),
      body: text(item, "body"),
      category: text(item, "category"),
      authors: text(item, "authors"),
      publicationDate: text(item, "publication_date"),
      journal: text(item, "journal"),
      doi: text(item, "doi"),
      url: text(item, "resource_url"),
    }))
    .sort((a, b) => {
      const aDate = Date.parse(a.publicationDate) || 0;
      const bDate = Date.parse(b.publicationDate) || 0;
      return bDate - aDate;
    });

  return (
    <main className="bg-[#eaf4f9] text-[#173a60]">
      <header className="border-b border-[#c7dce9] bg-[#eaf4f9]">
        <div className="cpsar-page-header-space mx-auto grid max-w-[1440px] gap-8 px-[var(--cpsar-page-gutter)] lg:grid-cols-[minmax(0,1fr)_18rem] lg:items-end lg:gap-16">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#2877a7]">CPSAR · Academic record</p>
            <h1 className="mt-5 max-w-4xl text-[clamp(2.7rem,5.2vw,5.2rem)] font-bold leading-[0.98] tracking-[-0.05em] text-[#14365F] [text-wrap:balance]">Research &amp; publications</h1>
            <p className="mt-5 max-w-2xl text-base leading-7 text-slate-600 sm:text-lg">Published research, academic resources, and conference contributions listed by CPSAR.</p>
          </div>
          <div className="border-l-2 border-[#5BC0DE] pl-5">
            <p className="text-3xl font-semibold tracking-tight text-[#14365F]">{publications.length.toString().padStart(2, "0")}</p>
            <p className="mt-1 text-sm leading-6 text-slate-600">published {publications.length === 1 ? "record" : "records"}</p>
          </div>
        </div>
      </header>
      <section aria-label="CPSAR research publications" className="mx-auto max-w-[1200px] px-[var(--cpsar-page-gutter)] py-8 sm:py-12 lg:py-16">
        <ResearchLibrary publications={publications} />
      </section>
    </main>
  );
}
