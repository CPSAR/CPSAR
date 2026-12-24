import Link from "next/link";
import { ArrowRight, BookOpenText, HeartHandshake, Search } from "lucide-react";
import { IntroductionPlayer } from "./IntroductionPlayer";

const priorities = [
  { icon: BookOpenText, title: "Professional development", text: "Workshops, seminars and conferences that build clinical and professional skills." },
  { icon: Search, title: "Evidence-based research", text: "Student research, and events where findings are presented and discussed." },
  { icon: HeartHandshake, title: "Mental health advocacy", text: "Campaigns, outreach and peer support that raise awareness and challenge stigma." },
];

export function HomeAbout() {
  return (
    <section id="who-we-are" aria-labelledby="home-about-title" className="cpsar-section-space scroll-mt-20 bg-white text-[#14365F]">
      <div className="cpsar-split cpsar-container grid lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] ">
        <div>
          <h2 id="home-about-title" className="cpsar-type-section font-bold">Who we are</h2>
          <p className="mt-5 max-w-xl cpsar-lead text-[#425b72]">CPSAR is the Clinical Psychology Students Association of Rwanda. Since August 2002 we have connected clinical psychology students across the country to learn, do research and serve communities.</p>
          <p className="mt-4 hidden max-w-xl leading-7 sm:block text-[#425b72]">Our vision is a generation of competent, compassionate and culturally responsive professionals advancing mental health in Rwanda and beyond.</p>
          <Link href="/about" className="mt-6 inline-flex min-h-11 items-center gap-2 font-semibold text-[#24578E] underline-offset-4 hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#14365F]">Read our story <ArrowRight aria-hidden="true" className="size-4" /></Link>
          <IntroductionPlayer />
        </div>
        <ul className="self-start divide-y divide-[#c7dce9] lg:border-y lg:border-[#c7dce9]">
          {priorities.map(({ icon: Icon, title, text }) => (
            <li key={title} className="flex gap-5 py-[var(--cpsar-space-card)] first:pt-0 last:pb-0 lg:first:pt-[var(--cpsar-space-card)] lg:last:pb-[var(--cpsar-space-card)]">
              <span aria-hidden="true" className="flex size-12 shrink-0 items-center justify-center rounded-full bg-[#14365F] text-[#5BC0DE]"><Icon className="size-5" /></span>
              <div>
                <h3 className="cpsar-type-card font-bold">{title}</h3>
                <p className="mt-2 leading-7 text-[#425b72]">{text}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
