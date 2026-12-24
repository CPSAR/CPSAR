import { pageMetadata } from "@/lib/page-metadata";
import { PublicPageHeader } from "@/app/components/PublicPageHeader";
import { ResearchLibrary } from "@/app/components/ResearchLibrary";
import { getPublishedContent, type PublicContentRecord } from "@/lib/public-content";

export const metadata = pageMetadata({
  title: "Research and Publications",
  description: "Research and publications by and for clinical psychology students in Rwanda, shared by CPSAR.",
  path: "/research",
});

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
      <PublicPageHeader title="Research and publications" description="Student research, academic publications and conference contributions from CPSAR." />
      <section aria-label="CPSAR research publications" className="cpsar-container cpsar-section-space">
        {publications.length ? <ResearchLibrary publications={publications} /> : <div className="py-4 sm:py-8"><h2 className="cpsar-type-section font-bold text-[#14365F]">No publications yet</h2><p className="mt-2 leading-7 text-[#425b72]">CPSAR research will be listed here as it is published.</p></div>}
      </section>
    </main>
  );
}
