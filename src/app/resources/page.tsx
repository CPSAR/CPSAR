import type { Metadata } from "next";
import { ArrowUpRight, BookOpenText, FileText } from "lucide-react";
import Link from "next/link";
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
    <main className="bg-[#eaf4f9] text-[#173a60]">
      <header className="border-b border-[#c7dce9] bg-white text-[#14365F]">
        <div className="cpsar-page-header-space mx-auto grid max-w-[1440px] gap-8 px-[var(--cpsar-page-gutter)] lg:grid-cols-[minmax(0,1fr)_18rem] lg:items-end lg:gap-16">
          <div>
            <p className="inline-flex items-center gap-3 text-xs font-bold uppercase tracking-[0.16em] text-[#24578E]"><BookOpenText aria-hidden="true" className="size-4" />CPSAR learning library</p>
            <h1 className="mt-5 max-w-4xl text-[clamp(2.7rem,5.2vw,5.1rem)] font-bold leading-[0.98] tracking-[-0.05em] [text-wrap:balance]">Resources for learning and reflection.</h1>
            <p className="mt-5 max-w-2xl text-base leading-7 text-slate-600 sm:text-lg">Self-check tools and materials published by CPSAR.</p>
          </div>
          <nav aria-label="Resource sections" className="border-l-2 border-[#5BC0DE] pl-5">
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#24578E]">On this page</p>
            <a href="#self-check-tools" className="mt-3 flex min-h-10 items-center justify-between gap-3 border-b border-[#d5e3ec] text-sm font-semibold text-[#14365F] hover:text-[#24578E] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#24578E]">Self-check tools<span aria-hidden="true">↓</span></a>
            <a href="#resource-library" className="flex min-h-10 items-center justify-between gap-3 border-b border-[#d5e3ec] text-sm font-semibold text-[#14365F] hover:text-[#24578E] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#24578E]">Published materials<span aria-hidden="true">↓</span></a>
            <Link href="/research" className="flex min-h-10 items-center justify-between gap-3 text-sm font-semibold text-[#14365F] hover:text-[#24578E] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#24578E]">Research catalogue<span aria-hidden="true">↗</span></Link>
          </nav>
        </div>
      </header>

      <section id="self-check-tools" aria-labelledby="self-check-title" className="scroll-mt-24 border-b border-[#c7dce9] bg-white">
        <div className="mx-auto max-w-[1440px] px-[var(--cpsar-page-gutter)] py-10 sm:py-14 lg:py-16">
          <div className="mb-6 grid gap-4 border-b border-[#d5e3ec] pb-5 md:grid-cols-[minmax(0,1fr)_minmax(16rem,26rem)] md:items-end">
            <div><p className="text-xs font-bold uppercase tracking-[0.14em] text-[#2877a7]">Private self-guided questionnaires</p><h2 id="self-check-title" className="mt-2 text-3xl font-bold tracking-[-0.035em] text-[#14365F] sm:text-4xl">Self-check tools</h2></div>
            <p className="leading-6 text-slate-600">These questionnaires can support personal reflection. They do not provide a diagnosis.</p>
          </div>
          <ScreeningAssessments />
        </div>
      </section>

      <section id="resource-library" aria-labelledby="resource-library-title" className="mx-auto max-w-[1200px] scroll-mt-24 px-[var(--cpsar-page-gutter)] py-10 sm:py-14 lg:py-16">
        <div className="grid gap-5 border-b-2 border-[#14365F] pb-5 sm:grid-cols-[minmax(0,1fr)_auto] sm:items-end">
          <div><p className="text-xs font-bold uppercase tracking-[0.14em] text-[#2877a7]">CPSAR publications and materials</p><h2 id="resource-library-title" className="mt-2 text-3xl font-bold tracking-[-0.035em] text-[#14365F] sm:text-4xl">Published library</h2></div>
          <Link href="/research" className="inline-flex min-h-11 items-center gap-2 self-start border-b border-[#24578E] pb-1 text-sm font-bold text-[#24578E] hover:text-[#14365F] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#24578E] sm:self-auto">Research catalogue<ArrowUpRight aria-hidden="true" className="size-4" /></Link>
        </div>

        {resources.length ? <div className="mt-8 space-y-12 sm:mt-10 sm:space-y-14">
          {Array.from(groups, ([category, items]) => (
            <section key={category} aria-labelledby={`resource-${category.toLowerCase().replaceAll(/[^a-z0-9]+/g, "-")}`}>
              <div className="mb-3 flex items-baseline justify-between gap-4"><h3 id={`resource-${category.toLowerCase().replaceAll(/[^a-z0-9]+/g, "-")}`} className="text-xl font-bold text-[#14365F] sm:text-2xl">{category}</h3><span className="text-sm text-[#54728b]">{items.length.toString().padStart(2, "0")}</span></div>
              <ol className="divide-y divide-[#d4e3ec] border-y border-[#bfd5e3]">
                {items.map((item, index) => (
                  <li key={item.id} className="grid gap-4 py-5 sm:grid-cols-[3rem_minmax(0,1fr)_auto] sm:items-start sm:gap-6 sm:py-6">
                    <span className="pt-1 text-xs font-bold tracking-[0.12em] text-[#7794aa]">{String(index + 1).padStart(2, "0")}</span>
                    <article className="min-w-0">
                      <h4 className="text-lg font-bold leading-snug text-[#173a60] sm:text-xl">{text(item, "title")}</h4>
                      {text(item, "summary") && <p className="mt-2 max-w-3xl leading-7 text-slate-600">{text(item, "summary")}</p>}
                      {text(item, "body") && <p className="mt-2 max-w-3xl whitespace-pre-wrap text-sm leading-6 text-slate-600">{text(item, "body")}</p>}
                    </article>
                    {text(item, "resource_url") ? <a href={text(item, "resource_url")} target="_blank" rel="noreferrer" className="inline-flex min-h-11 items-center gap-2 self-start text-sm font-bold text-[#24578E] underline-offset-4 hover:text-[#14365F] hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#24578E]">Open material<ArrowUpRight aria-hidden="true" className="size-4" /></a> : <span className="inline-flex min-h-11 items-center gap-2 text-sm text-slate-500"><FileText aria-hidden="true" className="size-4" />File not available</span>}
                  </li>
                ))}
              </ol>
            </section>
          ))}
        </div> : <p className="mt-8 border-l-2 border-[#5BC0DE] bg-white px-5 py-4 leading-7 text-slate-600">No published materials have been added yet.</p>}
      </section>
    </main>
  );
}
