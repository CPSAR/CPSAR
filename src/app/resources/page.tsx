import { pageMetadata } from "@/lib/page-metadata";
import { EmptyState } from "@/app/components/EmptyState";
import { PublicPageHeader } from "@/app/components/PublicPageHeader";
import { ArrowUpRight, FileText } from "lucide-react";
import Link from "next/link";
import { getPublishedContent, type PublicContentRecord } from "@/lib/public-content";

export const metadata = pageMetadata({
  title: "Resources",
  description: "Study materials and documents shared by CPSAR for clinical psychology students.",
  path: "/resources",
});

function text(item: PublicContentRecord, field: string) {
  return typeof item[field] === "string" ? item[field] as string : "";
}

export default async function Page() {
  const resources = await getPublishedContent("resources", 200);
  const groups = new Map<string, PublicContentRecord[]>();

  for (const item of resources) {
    const category = text(item, "category") || "Documents";
    groups.set(category, [...(groups.get(category) ?? []), item]);
  }

  return (
    <main className="bg-[#eaf4f9] text-[#173a60]">
      <PublicPageHeader title="Resources" description="Study materials, forms and publications shared by CPSAR.">
        <div className="flex flex-col gap-3 sm:flex-row">
          <Link href="/self-check" className="cpsar-btn cpsar-btn-primary">Use the self-check tools</Link>
          <Link href="/research" className="cpsar-btn cpsar-btn-outline">Browse research</Link>
        </div>
      </PublicPageHeader>

      <section id="resource-library" aria-labelledby="resource-library-title" className="cpsar-container cpsar-section-space">
        <div className="grid gap-5 border-b-2 border-[#14365F] pb-5 sm:grid-cols-[minmax(0,1fr)_auto] sm:items-end">
          <div><h2 id="resource-library-title" className="cpsar-type-section font-bold text-[#14365F]">Library</h2></div>
        </div>

        {resources.length ? <div className="mt-8 space-y-12 sm:mt-10 sm:space-y-14">
          {Array.from(groups, ([category, items]) => (
            <section key={category} aria-labelledby={`resource-${category.toLowerCase().replaceAll(/[^a-z0-9]+/g, "-")}`}>
              <div className="mb-3 flex items-baseline justify-between gap-4"><h3 id={`resource-${category.toLowerCase().replaceAll(/[^a-z0-9]+/g, "-")}`} className="cpsar-type-card font-bold text-[#14365F] ">{category}</h3><span className="text-sm text-[#54728b]">{items.length} {items.length === 1 ? "item" : "items"}</span></div>
              <ol className="divide-y divide-[#d4e3ec] border-y border-[#bfd5e3]">
                {items.map((item) => (
                  <li key={item.id} className="grid gap-4 py-5 sm:grid-cols-[minmax(0,1fr)_auto] sm:items-start sm:gap-6 sm:py-6">
                    <article className="min-w-0">
                      <h4 className="cpsar-type-subheading font-bold text-[#173a60] ">{text(item, "title")}</h4>
                      {text(item, "summary") && <p className="mt-2 max-w-3xl leading-7 text-slate-600">{text(item, "summary")}</p>}
                      {text(item, "body") && <p className="mt-2 max-w-3xl whitespace-pre-wrap text-base leading-7 text-slate-600">{text(item, "body")}</p>}
                    </article>
                    {text(item, "resource_url") ? <a href={text(item, "resource_url")} target="_blank" rel="noreferrer" className="inline-flex min-h-11 items-center gap-2 self-start text-sm font-bold text-[#24578E] underline-offset-4 hover:text-[#14365F] hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#24578E]">Open material<ArrowUpRight aria-hidden="true" className="size-4" /></a> : <span className="inline-flex min-h-11 items-center gap-2 text-sm text-slate-500"><FileText aria-hidden="true" className="size-4" />File not available</span>}
                  </li>
                ))}
              </ol>
            </section>
          ))}
        </div> : <EmptyState title="No study materials yet" text="Materials will appear here once they are published." />}
      </section>
    </main>
  );
}
