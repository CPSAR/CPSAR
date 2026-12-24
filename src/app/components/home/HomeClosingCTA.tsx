import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { BrandMark } from "../BrandMark";

export function HomeClosingCTA() {
  return (
    <section aria-labelledby="home-closing-title" className="cpsar-section-space relative isolate overflow-hidden bg-[var(--cpsar-navy-light)] text-white">
      <BrandMark className="absolute -bottom-24 -right-10 -z-10 hidden w-[24rem] md:block text-[var(--cpsar-cyan)]/40 lg:w-[34rem]" />
      <div className="cpsar-container relative grid gap-7 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-center lg:gap-10">
        <div className="min-w-0 max-w-3xl"><h2 id="home-closing-title" className="cpsar-type-display font-bold">Take part in CPSAR</h2><p className="cpsar-lead mt-3 max-w-2xl text-white/90">There is a place for you here. Join as a student, or talk to us about working together.</p></div>
        <div className="flex min-w-0 flex-col gap-3 min-[480px]:flex-row">
          <Link href="/membership" className="cpsar-btn cpsar-btn-accent">Join CPSAR <ArrowRight aria-hidden="true" className="size-4" /></Link>
          <Link href="/contact?subject=partnership" className="cpsar-btn cpsar-btn-on-dark bg-[var(--cpsar-navy-light)] hover:!bg-[var(--cpsar-navy)]">Partner with us</Link>
        </div>
      </div>
    </section>
  );
}
