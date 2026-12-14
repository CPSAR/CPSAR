import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import DonateMotion from "./DonateMotion";
import { ArrowRight, BookOpenCheck, HandHeart, HeartHandshake, ShieldCheck } from "lucide-react";

export const metadata: Metadata = {
  title: "Donate to CPSAR",
  description: "Support CPSAR’s work in psychology education, research, and community engagement in Rwanda.",
};

const priorities = [
  {
    icon: BookOpenCheck,
    title: "Learning and professional growth",
    description: "Help create opportunities for clinical psychology students to learn, connect, and develop their skills.",
  },
  {
    icon: HeartHandshake,
    title: "Community engagement",
    description: "Support activities that bring mental health education and conversation into the community.",
  },
  {
    icon: HandHeart,
    title: "Research and advocacy",
    description: "Contribute to student research and a stronger collective voice for psychology in Rwanda.",
  },
];

export default function DonatePage() {
  return (
    <main className="bg-white [--cpsar-navy:#14365F] [--cpsar-blue:#5BC0DE]">
      <section className="relative isolate overflow-hidden bg-[#14365F] pt-14 text-white sm:pt-16">
        <div aria-hidden="true" className="pointer-events-none absolute -right-24 -top-36 size-[32rem] rounded-full border border-white/10" />
        <div aria-hidden="true" className="pointer-events-none absolute -right-8 -top-20 size-80 rounded-full border border-[#5BC0DE]/20" />
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-[var(--cpsar-page-gutter)] pb-14 sm:pb-16 lg:grid-cols-[1.05fr_0.95fr] lg:gap-14 lg:pb-20">
          <DonateMotion as="div" className="relative z-10" kind="hero-copy">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#5BC0DE]">Support CPSAR</p>
            <h1 className="mt-4 max-w-2xl text-4xl font-bold leading-[1.08] tracking-[-0.04em] text-white sm:text-5xl lg:text-6xl">
              Help strengthen psychology in Rwanda.
            </h1>
            <p className="mt-6 max-w-xl text-base leading-7 text-blue-100 sm:text-lg sm:leading-8">
              Your support can help CPSAR create learning opportunities, contribute to research, and connect students with community mental health work.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link href="/contact" className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-[#5BC0DE] px-5 py-3 text-sm font-bold text-[#102d50] transition duration-200 hover:-translate-y-0.5 hover:bg-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white">
                Ask how to donate <ArrowRight aria-hidden="true" className="size-4" />
              </Link>
              <a href="tel:+250791507709" className="inline-flex min-h-12 items-center justify-center rounded-xl border border-white/60 bg-white/5 px-5 py-3 text-sm font-semibold text-white transition duration-200 hover:-translate-y-0.5 hover:bg-white/15 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white">
                Call CPSAR
              </a>
            </div>
          </DonateMotion>
          <DonateMotion as="div" className="relative min-h-72 overflow-hidden border border-white/15 sm:min-h-96" kind="hero-image">
            <Image
              src="/images/HagyImagesStudio0782569627(90).jpg"
              alt="CPSAR community members taking part in an activity together"
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 45vw"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#102c49]/75 via-[#102c49]/5 to-transparent" aria-hidden="true" />
            <p className="absolute bottom-5 left-5 right-5 max-w-md text-sm font-medium leading-6 text-white sm:bottom-7 sm:left-7">
              Supporting the people and ideas that advance mental health in Rwanda.
            </p>
          </DonateMotion>
        </div>
      </section>

      <section className="cpsar-section-space bg-[#edf6fa]" aria-labelledby="support-priorities">
        <div className="mx-auto max-w-7xl px-[var(--cpsar-page-gutter)]">
        <div className="max-w-2xl">
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#24578E]">Where support helps</p>
          <h2 id="support-priorities" className="mt-3 text-3xl font-bold tracking-tight text-[#14365F] sm:text-4xl">Invest in a stronger psychology community.</h2>
          <p className="mt-4 leading-7 text-slate-600">Contributions can help CPSAR continue its work across education, research, and community engagement.</p>
        </div>
        <div className="mt-9 grid gap-5 md:grid-cols-3">
          {priorities.map(({ icon: Icon, title, description }, index) => (
            <DonateMotion as="article" key={title} className="rounded-2xl border border-[#d7e8f0] bg-white p-6 shadow-sm shadow-[#14365F]/5 transition duration-200 hover:-translate-y-1 hover:shadow-md" kind="priority" delay={index * 0.07}>
              <span className="flex size-11 items-center justify-center rounded-xl bg-[#5BC0DE]/15 text-[#14365F]">
                <Icon aria-hidden="true" className="size-5" />
              </span>
              <h3 className="mt-5 text-lg font-bold text-[#14365F]">{title}</h3>
              <p className="mt-2 text-sm leading-6 text-slate-600">{description}</p>
            </DonateMotion>
          ))}
        </div>
        </div>
      </section>

      <section className="border-y border-[#d7e8f0] bg-white" aria-labelledby="donation-process">
        <div className="mx-auto grid max-w-7xl gap-10 px-[var(--cpsar-page-gutter)] py-16 sm:py-20 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#24578E]">A clear next step</p>
            <h2 id="donation-process" className="mt-3 text-3xl font-bold tracking-tight text-[#14365F] sm:text-4xl">Talk with our team before you give.</h2>
            <p className="mt-4 leading-7 text-slate-600">CPSAR can confirm current donation methods, any active fundraising priorities, and how to document your contribution.</p>
          </div>
          <ol className="space-y-4">
            {[
              ["01", "Get in touch", "Tell CPSAR whether you are considering a financial contribution, in-kind support, or a collaboration."],
              ["02", "Confirm the details", "Ask the team to confirm the current process, intended use, and any relevant terms before proceeding."],
              ["03", "Agree on follow-up", "If you need an acknowledgement or update, discuss that with CPSAR when arranging your support."],
            ].map(([number, title, detail]) => (
              <li key={number} className="flex gap-4 rounded-2xl border border-[#d7e8f0] bg-[#f7fbfd] p-5 transition-colors hover:border-[#5BC0DE]/70 sm:p-6">
                <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-[#14365F] text-sm font-bold tracking-wider text-white">{number}</span>
                <div>
                  <h3 className="font-bold text-[#14365F]">{title}</h3>
                  <p className="mt-1 text-sm leading-6 text-slate-600">{detail}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="cpsar-section-space bg-[#edf6fa]" aria-labelledby="donation-faq">
        <div className="mx-auto max-w-4xl px-[var(--cpsar-page-gutter)]">
        <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#24578E]">Good to know</p>
        <h2 id="donation-faq" className="mt-3 text-3xl font-bold tracking-tight text-[#14365F] sm:text-4xl">Donation questions</h2>
        <div className="mt-7 divide-y divide-[#d7e8f0] overflow-hidden rounded-2xl border border-[#d7e8f0] bg-white px-5 sm:px-7">
          <details className="group py-5">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold text-slate-900 [&::-webkit-details-marker]:hidden">How can I make a donation?<span aria-hidden="true" className="text-xl text-[#24578E] transition-transform group-open:rotate-45">+</span></summary>
            <p className="mt-3 max-w-3xl text-sm leading-6 text-slate-600">Contact CPSAR to confirm the current donation options and instructions. The team can also discuss in-kind contributions and organizational support.</p>
          </details>
          <details className="group py-5">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold text-slate-900 [&::-webkit-details-marker]:hidden">Can I support a specific activity?<span aria-hidden="true" className="text-xl text-[#24578E] transition-transform group-open:rotate-45">+</span></summary>
            <p className="mt-3 max-w-3xl text-sm leading-6 text-slate-600">Ask CPSAR about current priorities and whether a contribution can be directed to a particular activity. Confirm any conditions with the team before making a contribution.</p>
          </details>
          <details className="group py-5">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold text-slate-900 [&::-webkit-details-marker]:hidden">Can organizations discuss a partnership?<span aria-hidden="true" className="text-xl text-[#24578E] transition-transform group-open:rotate-45">+</span></summary>
            <p className="mt-3 max-w-3xl text-sm leading-6 text-slate-600">Yes. Use the contact page to describe your organization and the kind of collaboration you would like to explore.</p>
          </details>
        </div>
        </div>
      </section>

      <section className="bg-[#14365F]">
        <div className="mx-auto flex max-w-7xl flex-col gap-6 px-[var(--cpsar-page-gutter)] py-12 sm:py-14 md:flex-row md:items-center md:justify-between">
          <div className="flex gap-4">
            <ShieldCheck aria-hidden="true" className="mt-1 size-6 shrink-0 text-[#5BC0DE]" />
            <div>
              <h2 className="text-xl font-bold text-white">Want to support CPSAR?</h2>
              <p className="mt-2 max-w-2xl text-sm leading-6 text-blue-100">Get in touch to confirm the current options and discuss how your contribution could support the association’s work.</p>
            </div>
          </div>
          <Link href="/contact" className="inline-flex min-h-12 shrink-0 items-center justify-center gap-2 rounded-xl bg-[#5BC0DE] px-5 py-3 text-sm font-bold text-[#102d50] transition duration-200 hover:-translate-y-0.5 hover:bg-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white">
            Contact CPSAR <ArrowRight aria-hidden="true" className="size-4" />
          </Link>
        </div>
      </section>
    </main>
  );
}
