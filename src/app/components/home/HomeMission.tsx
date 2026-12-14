import Link from "next/link";
import { ArrowRight, Eye, Target } from "lucide-react";

export function HomeMission() {
  return (
    <section aria-labelledby="home-mission-title" className="relative isolate overflow-hidden bg-[#14365F] cpsar-section-space px-[var(--cpsar-page-gutter)] text-white">
      <div aria-hidden="true" className="absolute -left-40 -top-44 size-[30rem] rounded-full border border-[#5BC0DE]/15" />
      <div className="relative mx-auto grid max-w-7xl gap-9 lg:grid-cols-[minmax(0,1.15fr)_minmax(18rem,0.85fr)] lg:items-end lg:gap-16">
        <div>
          <p className="flex items-center gap-3 text-xs font-bold uppercase tracking-[0.17em] text-[#83d8ed]"><span aria-hidden="true" className="h-px w-8 bg-[#5BC0DE]" />Our direction</p>
          <h2 id="home-mission-title" className="mt-5 max-w-4xl text-[clamp(2.2rem,4.6vw,4.2rem)] font-bold leading-[1.06] tracking-[-0.045em] [text-wrap:balance]">A future where clinical psychology students become competent, compassionate, and culturally responsive professionals advancing mental health in Rwanda and beyond.</h2>
          <p className="mt-6 max-w-3xl text-base leading-7 text-blue-100 sm:text-lg sm:leading-8">CPSAR connects clinical psychology students across Rwanda through professional development, research, mental health advocacy, and community engagement.</p>
        </div>
        <aside className="border-l-2 border-[#5BC0DE] pl-6 sm:pl-8">
          <div className="flex items-start gap-4">
            <Target aria-hidden="true" className="mt-1 size-5 shrink-0 text-[#5BC0DE]" />
            <div><p className="text-xs font-bold uppercase tracking-[0.14em] text-[#a9e9fa]">Our mission</p><p className="mt-2 leading-7 text-white/90">To foster professional development, promote evidence-based research, advocate for mental health awareness, and support clinical psychology students to contribute to mental health care and policy.</p></div>
          </div>
          <div className="mt-7 flex items-start gap-4 border-t border-white/15 pt-6">
            <Eye aria-hidden="true" className="mt-1 size-5 shrink-0 text-[#5BC0DE]" />
            <div><p className="text-xs font-bold uppercase tracking-[0.14em] text-[#a9e9fa]">Our vision</p><p className="mt-2 leading-7 text-white/80">Competent, compassionate, and culturally responsive professionals advancing mental health in Rwanda and beyond.</p></div>
          </div>
          <Link href="/about" className="mt-7 inline-flex min-h-11 items-center gap-2 font-semibold text-[#9be0f5] underline-offset-4 transition-colors hover:text-white hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white">Read our story <ArrowRight aria-hidden="true" className="size-4" /></Link>
        </aside>
      </div>
    </section>
  );
}
