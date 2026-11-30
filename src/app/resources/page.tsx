import type { Metadata } from "next";
import { ArrowUpRight, FileText } from "lucide-react";
import { AssociationCTA } from "@/app/components/AssociationCTA";
import { PublicPageHeader } from "@/app/components/PublicPageHeader";
import { getPublishedContent, type PublicContentRecord } from "@/lib/public-content";
import ScreeningAssessments from "./ScreeningAssessments";

export const metadata: Metadata = { title: "Resources" };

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
    <main className="bg-[#14365F] text-white">
      <PublicPageHeader
        tone="dark"
        layout="compact"
        eyebrow="Learn and explore"
        title="Explore, learn, and reflect."
        description="Find learning materials, published work, and private self-check tools from CPSAR."
      />
      <div className="bg-[#eaf4f9] text-[#173a60]">
      <div className="mx-auto max-w-[1440px] px-5 py-12 sm:px-8 sm:py-16 lg:px-10 lg:py-20">
        <ScreeningAssessments />

        {resources.length ? (
          <div className="mt-16 space-y-14 sm:mt-20 sm:space-y-16">
            {Array.from(groups, ([category, items]) => (
              <section key={category} aria-labelledby={`resource-${category.toLowerCase().replaceAll(/[^a-z0-9]+/g, "-")}`} className="border-t border-[#c7dce9] pt-8 sm:pt-10">
                <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
                  <div>
                    <p className="inline-flex items-center gap-3 text-xs font-bold uppercase tracking-[0.14em] text-[#24578E]"><span aria-hidden="true" className="h-px w-7 bg-[#5BC0DE]" />Resource library</p>
                    <h2 id={`resource-${category.toLowerCase().replaceAll(/[^a-z0-9]+/g, "-")}`} className="mt-2 text-3xl font-bold tracking-[-0.035em] text-[#173a60] sm:text-4xl" style={{ fontFamily: "var(--font-display)" }}>{category}</h2>
                  </div>
                  <p className="text-sm font-medium text-slate-600">{items.length} {items.length === 1 ? "resource" : "resources"}</p>
                </div>
                <ul className="mt-7 grid gap-4 md:grid-cols-2 xl:grid-cols-3 xl:gap-5">
                  {items.map((item) => (
                    <li key={item.id} className="group flex h-full min-w-0 flex-col rounded-2xl border border-[#c7dce9] bg-white p-5 shadow-[0_10px_28px_rgba(18,44,75,0.06)] transition-[transform,box-shadow,border-color] duration-300 hover:-translate-y-1 hover:border-[#5BC0DE] hover:shadow-[0_18px_38px_rgba(18,44,75,0.12)] motion-reduce:transform-none motion-reduce:transition-none sm:p-6">
                      <span aria-hidden="true" className="flex size-11 items-center justify-center rounded-xl bg-[#e8f6fb] text-[#24578E] transition-colors group-hover:bg-[#d7f1fa] motion-reduce:transition-none"><FileText className="size-5" /></span>
                      <h3 className="mt-5 text-xl font-bold leading-tight text-[#173a60]">{text(item, "title")}</h3>
                      {text(item, "summary") && <p className="mt-3 leading-7 text-slate-600">{text(item, "summary")}</p>}
                      {text(item, "body") && <p className="mt-3 whitespace-pre-wrap text-sm leading-6 text-slate-600">{text(item, "body")}</p>}
                      {text(item, "resource_url") ? <a href={text(item, "resource_url")} target="_blank" rel="noreferrer" className="mt-6 inline-flex min-h-11 items-center gap-2 self-start border-t border-[#dbe7ee] pt-5 text-sm font-bold text-[#24578E] underline-offset-4 transition-colors hover:text-[#173a60] hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#24578E]">Open or download <ArrowUpRight aria-hidden="true" className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 motion-reduce:transform-none" /></a> : <p className="mt-6 border-t border-[#dbe7ee] pt-5 text-sm text-slate-500">File not available yet.</p>}
                    </li>
                  ))}
                </ul>
              </section>
            ))}
          </div>
        ) : <p className="mt-16 max-w-2xl rounded-r-xl border-l-4 border-[#5BC0DE] bg-white px-6 py-5 leading-7 text-slate-600 shadow-sm">No public resources have been added yet. Check back for reports, research, and policies.</p>}
      </div>
      </div>
      <AssociationCTA
        title="Build your next step with CPSAR."
        description="Explore the association’s programmes, connect with the community, or contact CPSAR to learn more about contributing to mental-health learning and service."
        primaryLabel="Explore programmes"
        primaryHref="/programs"
      />
    </main>
  );
}
