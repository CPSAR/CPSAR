import Link from "next/link";
import { ArrowRight } from "lucide-react";

export function HomeClosingCTA() {
  return (
    <section aria-labelledby="home-closing-title" className="relative isolate overflow-hidden bg-[#07558E] px-5 py-12 text-white sm:px-8 sm:py-16 lg:py-20">
      <div aria-hidden="true" className="absolute -right-20 -top-40 size-[28rem] rounded-full border border-white/15" />
      <div className="relative mx-auto flex max-w-7xl flex-col gap-7 sm:flex-row sm:items-center sm:justify-between sm:gap-10">
        <div className="max-w-3xl"><p className="text-xs font-bold uppercase tracking-[0.16em] text-[#b5effb]">Take part</p><h2 id="home-closing-title" className="mt-3 text-[clamp(2rem,4vw,3.5rem)] font-bold leading-[1.08] tracking-[-0.04em]">Connect with CPSAR.</h2><p className="mt-3 max-w-2xl leading-7 text-white/85">Find out how to join the association or get in touch with the team.</p></div>
        <div className="flex shrink-0 flex-col gap-3 min-[480px]:flex-row sm:flex-col lg:flex-row">
          <Link href="/membership" className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-[#5BC0DE] px-6 font-bold text-[#14365F] transition-colors hover:bg-[#a9e9fa] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white">Membership <ArrowRight aria-hidden="true" className="size-4" /></Link>
          <Link href="/contact" className="inline-flex min-h-12 items-center justify-center rounded-full border border-white/65 px-6 font-semibold text-white transition-colors hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white">Contact CPSAR</Link>
        </div>
      </div>
    </section>
  );
}
