import { pageMetadata } from "@/lib/page-metadata";
import Link from "next/link";
import { ArrowRight, BookOpen, CalendarDays, Users } from "lucide-react";
import { PublicPageHeader } from "@/app/components/PublicPageHeader";
export const metadata = pageMetadata({
  title: "Membership",
  description: "How to join CPSAR, and the programmes, events and resources that members can take part in.",
  path: "/membership",
});
const steps = [
  ["Send us a message", "Tell us your name, university and year of study."],
  ["Get the details", "The team replies with current eligibility, fees and application steps."],
  ["Take part", "Join programmes, events and research with other members."],
];

export default function Page() {
  return (
    <main className="bg-[#f4f8fb] text-[#14365F]">
      <PublicPageHeader
        title="Join CPSAR"
        description="Membership connects you with clinical psychology students across Rwanda, and with the programmes, research and community work we do together."
        imageSrc="/images/cpsar-peer-discussion.webp"
        imageAlt="CPSAR students in conversation outdoors"
      >
        <Link href="/contact?subject=membership" className="cpsar-btn cpsar-btn-primary">Ask to join <ArrowRight aria-hidden="true" className="size-4" /></Link>
      </PublicPageHeader>

      <section aria-labelledby="membership-information" className="cpsar-split cpsar-container cpsar-page-header-space grid lg:grid-cols-2 ">
        <div>
          <h2 id="membership-information" className="cpsar-type-section font-bold">How to join</h2>
          <ol className="mt-6 space-y-5">
            {steps.map(([title, detail], index) => (
              <li key={title} className="flex gap-4">
                <span aria-hidden="true" className="flex size-10 shrink-0 items-center justify-center rounded-full bg-[#14365F] font-bold text-white">{index + 1}</span>
                <div><h3 className="font-bold">{title}</h3><p className="mt-1 leading-7 text-slate-600">{detail}</p></div>
              </li>
            ))}
          </ol>
        </div>
        <div><h2 className="cpsar-type-section font-bold">What you can take part in</h2><div className="mt-6 border-y border-[#bfd5e3]">
          <Link href="/programs" className="group flex min-h-24 items-center justify-between gap-5 border-b border-[#bfd5e3] py-5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#24578E]"><span className="flex items-center gap-4"><span className="flex size-11 shrink-0 items-center justify-center rounded-full bg-white text-[#24578E]"><Users aria-hidden="true" className="size-5" /></span><span><span className="block font-bold text-[#14365F]">Programmes</span><span className="mt-1 block text-sm text-slate-600">Workshops, campaigns, peer support and conferences.</span></span></span><ArrowRight aria-hidden="true" className="size-5 shrink-0 text-[#24578E] transition-transform group-hover:translate-x-1" /></Link>
          <Link href="/events" className="group flex min-h-24 items-center justify-between gap-5 border-b border-[#bfd5e3] py-5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#24578E]"><span className="flex items-center gap-4"><span className="flex size-11 shrink-0 items-center justify-center rounded-full bg-white text-[#24578E]"><CalendarDays aria-hidden="true" className="size-5" /></span><span><span className="block font-bold text-[#14365F]">Events</span><span className="mt-1 block text-sm text-slate-600">Check event dates and details.</span></span></span><ArrowRight aria-hidden="true" className="size-5 shrink-0 text-[#24578E] transition-transform group-hover:translate-x-1" /></Link>
          <Link href="/resources" className="group flex min-h-24 items-center justify-between gap-5 py-5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#24578E]"><span className="flex items-center gap-4"><span className="flex size-11 shrink-0 items-center justify-center rounded-full bg-white text-[#24578E]"><BookOpen aria-hidden="true" className="size-5" /></span><span><span className="block font-bold text-[#14365F]">Resources</span><span className="mt-1 block text-sm text-slate-600">Browse published materials.</span></span></span><ArrowRight aria-hidden="true" className="size-5 shrink-0 text-[#24578E] transition-transform group-hover:translate-x-1" /></Link>
        </div></div>
      </section>
    </main>
  );
}
