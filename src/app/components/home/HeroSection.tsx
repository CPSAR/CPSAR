import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowRight } from "lucide-react";
import { HeroBackgroundSlideshow } from "./HeroBackgroundSlideshow";

const photoStrip = [
  "/images/HagyImagesStudio0782569627.jpg",
  "/images/HagyImagesStudio0782569627(1).jpg",
  "/images/HagyImagesStudio0782569627(109).jpg",
  "/images/HagyImagesStudio0782569627(117).jpg",
  "/images/HagyImagesStudio0782569627(153).jpg",
  "/images/HagyImagesStudio0782569627(2).jpg",
  "/images/HagyImagesStudio0782569627(22).jpg",
  "/images/HagyImagesStudio0782569627(90).jpg",
  "/images/cpsar-outdoor-conversation.jpg",
  "/images/cpsar-workshop-audience.webp",
  "/images/cpsar-workshop-speaker.webp",
  "/images/cpsar-outdoor-discussion.jpg",
  "/images/cpsar-conference-panel.webp",
  "/images/cpsar-delegates-session.webp",
  "/images/cpsar-campus-group.webp",
  "/images/cpsar-conference-hall.webp",
  "/images/cpsar-community-group.webp",
  "/images/cpsar-peer-discussion.webp",
];

export function HeroSection() {
  return (
    <section className="relative isolate flex min-h-screen flex-col overflow-hidden bg-[var(--cpsar-navy)] text-white">
      <div aria-hidden="true" className="pointer-events-none absolute -right-56 top-28 size-[38rem] rounded-full border border-[var(--cpsar-cyan)]/15" />
      <div aria-hidden="true" className="pointer-events-none absolute -right-36 top-44 size-[28rem] rounded-full border border-[var(--cpsar-cyan)]/15" />

      <div className="relative z-10 mx-auto grid w-full max-w-[1440px] flex-1 items-center gap-9 px-[var(--cpsar-page-gutter)] pb-12 pt-24 sm:gap-12 sm:pt-28 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:gap-14 lg:px-12 lg:pb-14 lg:pt-28 xl:px-20">
        <div className="relative mx-auto w-full max-w-[680px] lg:mx-0">
          <div aria-hidden="true" className="absolute -inset-2 rotate-2 rounded-[2rem] bg-[var(--cpsar-cyan)]/85 sm:-inset-3 sm:rounded-[2.5rem]" />
          <div className="relative aspect-[1.04/1] overflow-hidden rounded-[1.7rem] border border-white/20 bg-[#24578E] shadow-[0_28px_80px_rgba(4,22,44,0.28)] sm:rounded-[2.2rem] lg:aspect-[0.96/1]">
            <HeroBackgroundSlideshow />
            <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-[#0d2b4d]/70 via-transparent to-[#0d2b4d]/10" />
            <p className="absolute bottom-4 left-4 inline-flex items-center gap-2 rounded-full border border-white/25 bg-[#14365F]/70 px-4 py-2 text-xs font-semibold text-white shadow-lg backdrop-blur-md sm:bottom-6 sm:left-6 sm:px-5 sm:py-2.5 sm:text-sm">
              <span aria-hidden="true" className="size-2 rounded-full bg-[var(--cpsar-cyan)]" />Established August 2002
            </p>
          </div>
        </div>

        <div className="mx-auto w-full max-w-2xl text-center lg:mx-0 lg:text-left">
          <p className="mb-5 flex max-w-full items-center justify-center gap-3 text-center text-[clamp(0.62rem,1.2vw,0.78rem)] font-bold uppercase leading-5 tracking-[0.12em] text-[var(--cpsar-cyan)] lg:justify-start lg:text-left">
            <span aria-hidden="true" className="h-px w-7 shrink-0 bg-[var(--cpsar-cyan)] sm:w-10" />
            <span className="min-w-0">Clinical Psychology Students Association of Rwanda</span>
          </p>

          <h1
            className="max-w-[18ch] text-[clamp(2.55rem,4.7vw,4.6rem)] font-bold leading-[1.04] tracking-[-0.05em] text-white [text-wrap:balance]"
            style={{ fontFamily: "var(--font-display)" }}
          >
            Advancing clinical psychology and mental health in <span className="text-[var(--cpsar-cyan)]">Rwanda.</span>
          </h1>

          <p className="mx-auto mt-5 max-w-[55ch] text-base leading-[1.75] text-white/85 sm:mt-6 sm:text-lg lg:mx-0">
            CPSAR is a national professional development and advocacy association bringing together clinical psychology students and emerging professionals to advance psychological education, research, collaboration, and community mental health initiatives.
          </p>

          <div className="mt-7 flex flex-col justify-center gap-3 min-[520px]:flex-row lg:justify-start">
            <Link
              href="/membership"
              className="group inline-flex min-h-14 w-full items-center justify-center gap-4 rounded-full bg-[var(--cpsar-cyan)] px-8 text-sm font-bold text-[var(--cpsar-navy)] shadow-[0_14px_36px_rgba(15,45,74,0.35)] transition-all duration-300 hover:-translate-y-1 hover:bg-[#82d8ee] hover:shadow-[0_20px_48px_rgba(15,45,74,0.45)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white motion-reduce:transform-none motion-reduce:transition-none min-[520px]:w-auto"
            >
              Join CPSAR
              <ArrowRight aria-hidden="true" className="size-4 transition-transform group-hover:translate-x-1 motion-reduce:transform-none" />
            </Link>
            <Link
              href="/programs"
              className="inline-flex min-h-14 w-full items-center justify-center gap-3 rounded-full border border-white/45 bg-white/[0.04] px-8 text-sm font-semibold text-white transition-all duration-300 hover:-translate-y-1 hover:border-white hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white motion-reduce:transform-none motion-reduce:transition-none min-[520px]:w-auto"
            >
              Our Work
            </Link>
          </div>

          <a href="#home-paths-title" className="mx-auto mt-6 inline-flex min-h-11 items-center gap-2 font-semibold text-white/85 underline-offset-4 transition-colors hover:text-[var(--cpsar-cyan)] hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white motion-reduce:transition-none lg:mx-0">
            <ArrowDown aria-hidden="true" className="size-4" />Explore CPSAR
          </a>
        </div>
      </div>

      <div className="relative z-10 overflow-hidden border-t border-white/15 bg-[#102f54]/70 py-3 backdrop-blur-md" aria-hidden="true">
        <div className="cpsar-photo-marquee flex w-max gap-3 px-3">
          {[...photoStrip, ...photoStrip].map((src, index) => (
            <div key={`${src}-${index}`} className="relative h-[80px] w-[130px] shrink-0 overflow-hidden rounded-xl bg-[var(--cpsar-navy)] ring-1 ring-white/20 sm:h-[100px] sm:w-[165px] lg:h-[112px] lg:w-[185px]">
              <Image src={src} alt="" fill sizes="(max-width: 640px) 130px, 185px" className="object-cover opacity-80 transition-all duration-300 hover:opacity-100 hover:scale-105" />
            </div>
          ))}
        </div>
      </div>

      <div aria-hidden="true" className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[var(--cpsar-cyan)]/60 to-transparent" />
    </section>
  );
}
