import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Handshake } from "lucide-react";
import { getPublishedContent, type PublicContentRecord } from "@/lib/public-content";
import { shouldOptimizePublicImage } from "@/lib/public-image";

export const metadata: Metadata = { title: "Partners" };

function text(item: PublicContentRecord, field: string) {
  return typeof item[field] === "string" ? item[field] as string : "";
}

export default async function Page() {
  const items = await getPublishedContent("partners", 200);
  items.sort((a, b) => Number(a.display_order ?? 0) - Number(b.display_order ?? 0));

  return (
    <main className="bg-[#f4f8fb] text-[#14365F]">
      <header className="border-b border-[#c7dce9] bg-white text-[#14365F]">
        <div className="cpsar-page-header-space mx-auto grid max-w-[1440px] gap-8 px-[var(--cpsar-page-gutter)] lg:grid-cols-[minmax(0,1fr)_auto] lg:items-end">
          <div><p className="inline-flex items-center gap-3 text-xs font-bold uppercase tracking-[0.16em] text-[#24578E]"><Handshake aria-hidden="true" className="size-4" />CPSAR · Collaboration</p><h1 className="mt-5 max-w-4xl text-[clamp(2.8rem,5.5vw,5.2rem)] font-bold leading-[0.98] tracking-[-0.05em]">Working together.</h1><p className="mt-5 max-w-2xl text-base leading-7 text-slate-600 sm:text-lg">Organizations listed by CPSAR.</p></div>
          <div className="border-l-2 border-[#5BC0DE] pl-5"><p className="text-4xl font-semibold tracking-tight text-[#14365F]">{items.length.toString().padStart(2, "0")}</p><p className="mt-1 text-sm text-slate-600">published {items.length === 1 ? "partner" : "partners"}</p></div>
        </div>
      </header>

      <section aria-label="Published CPSAR partners" className="mx-auto max-w-[1280px] px-[var(--cpsar-page-gutter)] py-8 sm:py-12 lg:py-16">
        {items.length ? <ol className="divide-y divide-[#bfd5e3] border-y border-[#bfd5e3]">
          {items.map((item, index) => {
            const name = text(item, "name");
            const website = text(item, "website");
            const logo = text(item, "logo_url");
            return <li key={item.id} className="grid gap-5 py-7 sm:grid-cols-[4rem_12rem_minmax(0,1fr)_auto] sm:items-center sm:gap-7 sm:py-9">
              <span className="text-sm font-semibold tracking-[0.14em] text-[#6a8ba6]">{String(index + 1).padStart(2, "0")}</span>
              <div className="flex h-20 items-center sm:h-24">{logo ? <Image src={logo} alt={`${name} logo`} width={240} height={96} unoptimized={!shouldOptimizePublicImage(logo)} className="max-h-full max-w-full object-contain object-left" /> : <span aria-hidden="true" className="flex size-14 items-center justify-center border border-[#c7dce9] bg-white text-[#24578E]"><Handshake className="size-6" /></span>}</div>
              <div className="min-w-0"><h2 className="text-2xl font-bold leading-tight tracking-[-0.03em] text-[#14365F] sm:text-3xl">{name}</h2>{text(item, "summary") && <p className="mt-2 max-w-2xl leading-7 text-slate-600">{text(item, "summary")}</p>}</div>
              {website && <a href={website} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center gap-2 self-start text-sm font-bold text-[#24578E] underline-offset-4 hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#24578E] sm:self-auto">Website<ArrowUpRight aria-hidden="true" className="size-4" /></a>}
            </li>;
          })}
        </ol> : <div className="grid gap-4 border-y border-[#bfd5e3] py-10 sm:grid-cols-[minmax(0,1fr)_auto] sm:items-center sm:py-12"><div><p className="text-xs font-bold uppercase tracking-[0.14em] text-[#2877a7]">Directory</p><h2 className="mt-2 text-2xl font-bold">No partners have been published here yet.</h2><p className="mt-2 max-w-2xl leading-7 text-slate-600">Partner details will appear after CPSAR publishes them.</p></div></div>}
      </section>

      <section aria-labelledby="partner-benefits-title" className="bg-[#14365F] text-white">
        <div className="cpsar-page-header-space mx-auto grid max-w-[1280px] gap-10 px-[var(--cpsar-page-gutter)] lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-16">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#5BC0DE]">For prospective collaborators</p>
            <h2 id="partner-benefits-title" className="mt-4 max-w-xl text-3xl font-bold leading-tight tracking-[-0.035em] sm:text-4xl">What a partnership can make possible.</h2>
            <p className="mt-5 max-w-lg leading-7 text-blue-100">CPSAR welcomes collaboration that strengthens student development, psychological research, and community mental health engagement.</p>
            <Link href="/contact" className="mt-7 inline-flex min-h-11 items-center gap-2 border-b border-[#5BC0DE] pb-1 text-sm font-bold text-[#5BC0DE] transition-colors hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white">
              Discuss a partnership <ArrowUpRight aria-hidden="true" className="size-4" />
            </Link>
          </div>
          <ol className="divide-y divide-white/15 border-y border-white/15">
            <li className="grid gap-3 py-5 sm:grid-cols-[3.5rem_minmax(0,1fr)] sm:gap-5 sm:py-6">
              <span className="text-sm font-semibold tracking-[0.14em] text-[#5BC0DE]">01</span>
              <div><h3 className="text-lg font-bold text-white">Develop future practitioners</h3><p className="mt-2 leading-7 text-blue-100">Create opportunities for learning, knowledge exchange, and professional development with clinical psychology students.</p></div>
            </li>
            <li className="grid gap-3 py-5 sm:grid-cols-[3.5rem_minmax(0,1fr)] sm:gap-5 sm:py-6">
              <span className="text-sm font-semibold tracking-[0.14em] text-[#5BC0DE]">02</span>
              <div><h3 className="text-lg font-bold text-white">Strengthen research and evidence</h3><p className="mt-2 leading-7 text-blue-100">Explore shared research questions and ways to exchange knowledge in psychology and mental health.</p></div>
            </li>
            <li className="grid gap-3 py-5 sm:grid-cols-[3.5rem_minmax(0,1fr)] sm:gap-5 sm:py-6">
              <span className="text-sm font-semibold tracking-[0.14em] text-[#5BC0DE]">03</span>
              <div><h3 className="text-lg font-bold text-white">Extend community engagement</h3><p className="mt-2 leading-7 text-blue-100">Work together on mental health awareness and community-focused activities.</p></div>
            </li>
          </ol>
        </div>
      </section>

      <footer className="border-t border-[#bfd5e3] bg-[#e5f0f6]">
        <div className="mx-auto flex max-w-[1280px] flex-col gap-4 px-[var(--cpsar-page-gutter)] py-7 sm:flex-row sm:items-center sm:justify-between">
          <p className="max-w-2xl leading-7 text-[#355a7e]">For questions about CPSAR partnerships, contact the association directly.</p>
          <Link href="/contact" className="inline-flex min-h-11 items-center gap-2 self-start border-b border-[#24578E] pb-1 text-sm font-bold text-[#24578E] hover:text-[#14365F] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#24578E] sm:self-auto">Contact CPSAR<ArrowUpRight aria-hidden="true" className="size-4" /></Link>
        </div>
      </footer>
    </main>
  );
}
