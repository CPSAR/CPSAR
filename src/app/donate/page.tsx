import { pageMetadata } from "@/lib/page-metadata";
import { PublicPageHeader } from "@/app/components/PublicPageHeader";
import Link from "next/link";
import { ArrowRight, ShieldCheck } from "lucide-react";

export const metadata = pageMetadata({
  title: "Donate",
  description: "Support CPSAR’s work in psychology education, student research and community mental health in Rwanda. See how to give.",
  path: "/donate",
});

const priorities = [
  {
    title: "Learning and professional growth",
    description: "Help create opportunities for clinical psychology students to learn, connect, and develop their skills.",
  },
  {
    title: "Community engagement",
    description: "Support activities that bring mental health education and conversation into the community.",
  },
  {
    title: "Research and advocacy",
    description: "Contribute to student research and a stronger collective voice for psychology in Rwanda.",
  },
];

export default function DonatePage() {
  return (
    <main className="bg-white [--cpsar-navy:#14365F] [--cpsar-blue:#5BC0DE]">
      <PublicPageHeader
        title="Support CPSAR"
        description="Your support helps CPSAR create learning opportunities, contribute to research and connect students with community mental health work."
        imageSrc="/images/HagyImagesStudio0782569627(90).jpg"
        imageAlt="Participants gathered indoors at a CPSAR activity"
      >
        <div className="flex flex-col gap-3 sm:flex-row">
          <Link href="/contact?subject=partnership" className="cpsar-btn cpsar-btn-primary">Ask how to donate <ArrowRight aria-hidden="true" className="size-4" /></Link>
          <a href="tel:+250791507709" className="cpsar-btn cpsar-btn-outline">Call CPSAR</a>
        </div>
      </PublicPageHeader>

      <section className="cpsar-section-space bg-[#edf6fa]" aria-labelledby="support-priorities">
        <div className="cpsar-container">
        <div className="max-w-2xl">
          <h2 id="support-priorities" className="cpsar-type-section mt-3 font-bold text-[#14365F] ">Invest in a stronger psychology community.</h2>
          <p className="mt-4 leading-7 text-slate-600">Contributions can help CPSAR continue its work across education, research, and community engagement.</p>
        </div>
        <div className="mt-9 grid cpsar-grid md:grid-cols-3">
          {priorities.map(({ title, description }) => (
            <div key={title} className="border-t-2 border-[#5BC0DE] pt-5">
              <h3 className="cpsar-type-card font-bold text-[#14365F]">{title}</h3>
              <p className="mt-2 leading-7 text-[#425b72]">{description}</p>
            </div>
          ))}
        </div>
        </div>
      </section>

      <section className="border-y border-[#d7e8f0] bg-white" aria-labelledby="donation-process">
        <div className="cpsar-split cpsar-container grid cpsar-section-space lg:grid-cols-[0.8fr_1.2fr] ">
          <div>
            <h2 id="donation-process" className="cpsar-type-section mt-3 font-bold text-[#14365F] ">Talk with our team before you give.</h2>
            <p className="mt-4 leading-7 text-slate-600">CPSAR can confirm current donation methods, any active fundraising priorities, and how to document your contribution.</p>
          </div>
          <ol className="space-y-7">
            {[
              ["1", "Get in touch", "Tell CPSAR whether you are considering a financial contribution, in-kind support, or a collaboration."],
              ["2", "Confirm the details", "Ask the team to confirm the current process, intended use, and any relevant terms before proceeding."],
              ["3", "Agree on follow-up", "If you need an acknowledgement or update, discuss that with CPSAR when arranging your support."],
            ].map(([number, title, detail]) => (
              <li key={number} className="flex gap-5">
                <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-[#14365F] font-bold text-white">{number}</span>
                <div>
                  <h3 className="cpsar-type-card font-bold text-[#14365F]">{title}</h3>
                  <p className="mt-1 text-base leading-7 text-slate-600">{detail}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="cpsar-section-space bg-[#edf6fa]" aria-labelledby="donation-faq">
        <div className="cpsar-container">
        <h2 id="donation-faq" className="cpsar-type-section mt-3 font-bold text-[#14365F] ">Donation questions</h2>
        <div className="cpsar-stack max-w-4xl divide-y divide-[#d7e8f0] overflow-hidden rounded-2xl border border-[#d7e8f0] bg-white px-5 sm:px-7">
          <details className="group">
            <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 py-4 font-semibold text-slate-900 [&::-webkit-details-marker]:hidden">How can I make a donation?<span aria-hidden="true" className="text-xl text-[#24578E] transition-transform group-open:rotate-45">+</span></summary>
            <p className="pb-5 leading-7 text-slate-600">Contact CPSAR to confirm the current donation options and instructions. The team can also discuss in-kind contributions and organizational support.</p>
          </details>
          <details className="group">
            <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 py-4 font-semibold text-slate-900 [&::-webkit-details-marker]:hidden">Can I support a specific activity?<span aria-hidden="true" className="text-xl text-[#24578E] transition-transform group-open:rotate-45">+</span></summary>
            <p className="pb-5 leading-7 text-slate-600">Ask CPSAR about current priorities and whether a contribution can be directed to a particular activity. Confirm any conditions with the team before making a contribution.</p>
          </details>
          <details className="group">
            <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 py-4 font-semibold text-slate-900 [&::-webkit-details-marker]:hidden">Can organizations discuss a partnership?<span aria-hidden="true" className="text-xl text-[#24578E] transition-transform group-open:rotate-45">+</span></summary>
            <p className="pb-5 leading-7 text-slate-600">Yes. Use the contact page to describe your organization and the kind of collaboration you would like to explore.</p>
          </details>
        </div>
        </div>
      </section>

      <section className="bg-[#14365F]">
        <div className="cpsar-container flex flex-col gap-6 py-12 sm:py-14 md:flex-row md:items-center md:justify-between">
          <div className="flex gap-4">
            <ShieldCheck aria-hidden="true" className="mt-1 size-6 shrink-0 text-[#5BC0DE]" />
            <div>
              <h2 className="cpsar-type-section font-bold text-white">Want to support CPSAR?</h2>
              <p className="mt-2 max-w-2xl text-base leading-7 text-blue-100">Get in touch to confirm the current options and discuss how your contribution could support the association’s work.</p>
            </div>
          </div>
          <Link href="/contact" className="cpsar-btn cpsar-btn-accent shrink-0">
            Contact CPSAR <ArrowRight aria-hidden="true" className="size-4" />
          </Link>
        </div>
      </section>
    </main>
  );
}
