import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, BookOpen, CalendarDays, Users } from "lucide-react";
import { PublicPageHeader } from "@/app/components/PublicPageHeader";
export const metadata: Metadata = { title: "Membership" };
export default function Page() {
  return (
    <main className="bg-[#f4f8fb] text-[#14365F]">
      <PublicPageHeader
        tone="dark"
        layout="editorial"
        asideLabel="Membership enquiries"
        asideTitle="Get the current information directly from CPSAR."
        imageSrc="/images/cpsar-peer-discussion.webp"
        imageAlt="CPSAR students in conversation during an association activity"
        eyebrow="CPSAR · Membership"
        title="Join the association."
        description="Contact CPSAR for current eligibility, fees, and application details."
      >
        <div className="flex flex-wrap gap-3">
          <Link href="/contact" className="inline-flex min-h-12 items-center justify-center gap-2 rounded-md bg-[#5BC0DE] px-6 text-sm font-bold text-[#102b4b] transition-colors hover:bg-[#8edcf2] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white">Ask about membership <ArrowRight aria-hidden="true" className="size-4" /></Link>
        </div>
      </PublicPageHeader>

      <section aria-labelledby="membership-information" className="cpsar-page-header-space mx-auto grid max-w-[1280px] gap-10 px-[var(--cpsar-page-gutter)] lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:gap-16">
        <div><p className="text-xs font-bold uppercase tracking-[0.14em] text-[#2877a7]">Start here</p><h2 id="membership-information" className="mt-3 text-3xl font-bold leading-tight tracking-[-0.035em] sm:text-4xl">Membership information</h2><p className="mt-4 leading-7 text-slate-600">CPSAR can provide current information on eligibility, fees, application steps, and member participation.</p><Link href="/contact" className="mt-6 inline-flex min-h-12 items-center gap-2 bg-[#14365F] px-5 text-sm font-bold text-white transition-colors hover:bg-[#24578E] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#14365F]">Contact CPSAR<ArrowRight aria-hidden="true" className="size-4" /></Link></div>
        <div className="border-y border-[#bfd5e3]">
          <Link href="/programs" className="group flex min-h-24 items-center justify-between gap-5 border-b border-[#bfd5e3] py-5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#24578E]"><span className="flex items-center gap-4"><span className="flex size-11 items-center justify-center border border-[#c7dce9] bg-white text-[#24578E]"><Users aria-hidden="true" className="size-5" /></span><span><span className="block font-bold text-[#14365F]">Programmes</span><span className="mt-1 block text-sm text-slate-600">See published CPSAR activities.</span></span></span><ArrowRight aria-hidden="true" className="size-5 shrink-0 text-[#24578E] transition-transform group-hover:translate-x-1" /></Link>
          <Link href="/events" className="group flex min-h-24 items-center justify-between gap-5 border-b border-[#bfd5e3] py-5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#24578E]"><span className="flex items-center gap-4"><span className="flex size-11 items-center justify-center border border-[#c7dce9] bg-white text-[#24578E]"><CalendarDays aria-hidden="true" className="size-5" /></span><span><span className="block font-bold text-[#14365F]">Events</span><span className="mt-1 block text-sm text-slate-600">Check event dates and details.</span></span></span><ArrowRight aria-hidden="true" className="size-5 shrink-0 text-[#24578E] transition-transform group-hover:translate-x-1" /></Link>
          <Link href="/resources" className="group flex min-h-24 items-center justify-between gap-5 py-5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#24578E]"><span className="flex items-center gap-4"><span className="flex size-11 items-center justify-center border border-[#c7dce9] bg-white text-[#24578E]"><BookOpen aria-hidden="true" className="size-5" /></span><span><span className="block font-bold text-[#14365F]">Resources</span><span className="mt-1 block text-sm text-slate-600">Browse published materials.</span></span></span><ArrowRight aria-hidden="true" className="size-5 shrink-0 text-[#24578E] transition-transform group-hover:translate-x-1" /></Link>
        </div>
      </section>
    </main>
  );
}
