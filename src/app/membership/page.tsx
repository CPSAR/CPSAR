import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, BookOpen, HeartHandshake, Users, Check, MessageCircleMore, ClipboardCheck, Sparkles } from "lucide-react";
import { PublicPageHeader } from "@/app/components/PublicPageHeader";
export const metadata: Metadata = { title: "Membership" };
const benefits = [
  { icon: Users, title: "A connected community", description: "Connect with fellow psychology students and professionals." },
  { icon: BookOpen, title: "Learning and research", description: "Take part in learning, research, and community activities." },
  { icon: HeartHandshake, title: "A chance to contribute", description: "Contribute to the growth of psychology in Rwanda." },
];

export default function Page() {
  return (
    <main className="bg-[#14365F] text-white">
      <PublicPageHeader
        tone="dark"
        layout="split"
        asideLabel="Get involved"
        asideTitle="Find your place in the CPSAR community."
        eyebrow="Membership · Get involved"
        title="Grow with the CPSAR community."
        description="Connect with Rwanda’s clinical psychology community and take part in learning, research, and service."
      >
        <div className="flex flex-col justify-center gap-3 sm:flex-row">
          <Link href="/contact" className="inline-flex min-h-12 items-center justify-center gap-2 rounded-md bg-[#5BC0DE] px-6 text-sm font-bold text-[#102b4b] transition duration-200 hover:-translate-y-0.5 hover:bg-[#8edcf2] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white motion-reduce:transform-none motion-reduce:transition-none">Ask about joining <ArrowRight aria-hidden="true" className="size-4" /></Link>
          <Link href="/resources" className="inline-flex min-h-12 items-center justify-center rounded-md border border-white/40 px-6 text-sm font-semibold text-white transition-colors hover:border-white hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white">Browse resources</Link>
        </div>
      </PublicPageHeader>

      <section aria-label="Membership values" className="border-y border-white/15 bg-[#102d50]">
        <div className="mx-auto grid max-w-7xl gap-4 px-5 py-5 sm:grid-cols-3 sm:px-8 sm:py-6">
          {[
            { icon: Users, label: "Student-led community" },
            { icon: BookOpen, label: "Professional learning" },
            { icon: HeartHandshake, label: "Community contribution" },
          ].map(({ icon: Icon, label }) => (
            <div key={label} className="flex items-center justify-center gap-3 py-2 text-sm font-semibold text-blue-100 sm:text-base">
              <Icon aria-hidden="true" className="size-5 shrink-0 text-[#9be0f5]" />{label}
            </div>
          ))}
        </div>
      </section>

      <section aria-labelledby="membership-journey-title" className="bg-[#eaf4f9] py-14 text-[#173a60] sm:py-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="grid items-end gap-5 border-b border-[#c7dce9] pb-7 md:grid-cols-[minmax(0,1fr)_minmax(18rem,32rem)] md:gap-10">
            <div>
              <p className="inline-flex items-center gap-3 text-xs font-bold uppercase tracking-[0.14em] text-[#24578E]"><span aria-hidden="true" className="h-px w-8 bg-[#5BC0DE]" />How membership works</p>
              <h2 id="membership-journey-title" className="mt-3 max-w-2xl text-3xl font-bold leading-[1.1] tracking-[-0.03em] text-[#173a60] sm:text-4xl" style={{ fontFamily: "var(--font-display)" }}>A clear path to getting involved.</h2>
            </div>
            <p className="leading-7 text-slate-600">The CPSAR team can guide you through current eligibility, requirements, and the best ways to take part.</p>
          </div>
          <ol className="mt-8 grid gap-4 md:grid-cols-3 md:gap-5">
            {[
              { number: "01", title: "Start a conversation", description: "Contact CPSAR to ask about current membership eligibility and opportunities.", Icon: MessageCircleMore },
              { number: "02", title: "Confirm the details", description: "Receive the latest application, fee, and registration information directly from the team.", Icon: ClipboardCheck },
              { number: "03", title: "Choose your contribution", description: "Take part in learning, research, advocacy, or community activities that match your interests.", Icon: Sparkles },
            ].map(({ number, title, description, Icon }) => (
              <li key={number} className="group min-h-56 rounded-2xl border border-[#c7dce9] bg-white p-6 shadow-[0_10px_30px_rgba(18,44,75,0.06)] transition-[transform,box-shadow,border-color] duration-300 hover:-translate-y-1 hover:border-[#5BC0DE] hover:shadow-[0_18px_38px_rgba(18,44,75,0.12)] motion-reduce:transform-none motion-reduce:transition-none sm:p-7">
                <div className="flex items-center justify-between"><span className="text-xs font-bold tracking-[0.16em] text-[#2877a7]">{number}</span><span className="flex size-11 items-center justify-center rounded-xl bg-[#e8f6fb] text-[#24578E] transition-colors group-hover:bg-[#d7f1fa] motion-reduce:transition-none"><Icon aria-hidden="true" className="size-5" /></span></div>
                <h3 className="mt-5 text-xl font-bold tracking-tight text-[#173a60]">{title}</h3>
                <p className="mt-3 max-w-sm text-sm leading-6 text-slate-600">{description}</p>
              </li>
            ))}
          </ol>
          <Link href="/contact" className="mt-7 inline-flex min-h-12 items-center gap-2 rounded-md bg-[#24578E] px-5 text-sm font-bold text-white transition duration-200 hover:-translate-y-0.5 hover:bg-[#173a60] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#24578E] motion-reduce:transform-none motion-reduce:transition-none">Contact the membership team <ArrowRight aria-hidden="true" className="size-4" /></Link>
        </div>
      </section>

      <section aria-labelledby="membership-benefits-title" className="bg-[#14365F] py-14 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="grid items-end gap-5 md:grid-cols-[minmax(0,1fr)_minmax(18rem,32rem)] md:gap-10">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#9be0f5]">Why get involved</p>
              <h2 id="membership-benefits-title" className="mt-3 text-3xl font-bold leading-[1.1] tracking-[-0.03em] text-white sm:text-4xl" style={{ fontFamily: "var(--font-display)" }}>Make room for growth.</h2>
            </div>
            <p className="leading-7 text-blue-100">Membership brings opportunities to connect with the people and work shaping psychology in Rwanda.</p>
          </div>
          <ul className="mt-8 grid gap-4 md:grid-cols-3 md:gap-5">
            {benefits.map(({ icon: Icon, title, description }) => (
              <li key={title} className="group min-h-52 rounded-2xl border border-white/15 bg-[#07558E] p-6 text-white shadow-[0_12px_34px_rgba(5,24,46,0.18)] transition-[transform,box-shadow,border-color] duration-300 hover:-translate-y-1 hover:border-[#5BC0DE]/80 hover:shadow-[0_20px_40px_rgba(5,24,46,0.3)] motion-reduce:transform-none motion-reduce:transition-none sm:p-7">
                <div className="flex size-11 items-center justify-center rounded-xl bg-white/15 text-[#b7edfb] transition-colors group-hover:bg-white/25 motion-reduce:transition-none"><Icon aria-hidden="true" className="size-5" /></div>
                <h3 className="mt-5 text-lg font-bold text-white" style={{ fontFamily: "var(--font-display)" }}>{title}</h3>
                <p className="mt-2 text-sm leading-6 text-blue-100">{description}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section aria-labelledby="membership-next-title" className="bg-[#eaf4f9] py-14 text-[#173a60] sm:py-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#24578E]">Next steps</p>
            <h2 id="membership-next-title" className="mt-3 text-3xl font-bold tracking-tight text-[#173a60] sm:text-4xl" style={{ fontFamily: "var(--font-display)" }}>Get the details you need.</h2>
            <p className="mt-4 leading-7 text-slate-600">Eligibility, fees, and application steps can change. Contact CPSAR for the latest information before applying.</p>
          </div>
          <div className="mt-8 grid gap-5 md:grid-cols-2">
            <article className="group flex h-full flex-col rounded-2xl border border-[#c7dce9] bg-white p-6 shadow-[0_10px_30px_rgba(18,44,75,0.06)] transition-[transform,box-shadow,border-color] duration-300 hover:-translate-y-1 hover:border-[#5BC0DE] hover:shadow-[0_18px_38px_rgba(18,44,75,0.12)] motion-reduce:transform-none motion-reduce:transition-none sm:p-8">
              <div className="flex size-11 items-center justify-center rounded-xl bg-[#e8f6fb] text-[#24578E]"><Users aria-hidden="true" className="size-5" /></div>
              <h3 className="mt-5 text-xl font-bold text-[#173a60]" style={{ fontFamily: "var(--font-display)" }}>How to join</h3>
              <p className="mt-3 flex-1 leading-7 text-slate-600">Contact CPSAR to confirm current eligibility, membership fees, and the application process. The team can provide the latest registration information.</p>
              <Link href="/contact" className="mt-6 inline-flex min-h-11 items-center gap-2 self-start text-sm font-bold text-[#24578E] underline-offset-4 hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#24578E]">Ask about membership <ArrowRight aria-hidden="true" className="size-4" /></Link>
            </article>
            <article className="group flex h-full flex-col rounded-2xl border border-[#c7dce9] bg-white p-6 shadow-[0_10px_30px_rgba(18,44,75,0.06)] transition-[transform,box-shadow,border-color] duration-300 hover:-translate-y-1 hover:border-[#5BC0DE] hover:shadow-[0_18px_38px_rgba(18,44,75,0.12)] motion-reduce:transform-none motion-reduce:transition-none sm:p-8">
              <div className="flex size-11 items-center justify-center rounded-xl bg-[#e8f6fb] text-[#24578E]"><BookOpen aria-hidden="true" className="size-5" /></div>
              <h3 className="mt-5 text-xl font-bold text-[#173a60]" style={{ fontFamily: "var(--font-display)" }}>Membership resources</h3>
              <p className="mt-3 flex-1 leading-7 text-slate-600">Downloadable application forms and member documents are listed in the resources library when available.</p>
              <Link href="/resources" className="mt-6 inline-flex min-h-11 items-center gap-2 self-start text-sm font-bold text-[#24578E] underline-offset-4 hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#24578E]">Browse resources <ArrowRight aria-hidden="true" className="size-4" /></Link>
            </article>
          </div>
          <p className="mt-6 flex items-start gap-2 text-sm leading-6 text-slate-600"><Check aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-[#24578E]" />CPSAR can confirm the latest membership information directly.</p>
        </div>
      </section>
    </main>
  );
}
