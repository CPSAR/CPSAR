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
    <section className="relative isolate flex min-h-[760px] flex-col overflow-hidden bg-[var(--cpsar-navy)] text-white sm:min-h-[800px] lg:min-h-[min(940px,calc(100svh-68px))]">
      <HeroBackgroundSlideshow />

      {/* A deep blue veil protects text contrast while preserving the photo. */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[linear-gradient(90deg,rgba(15,45,74,0.88)_0%,rgba(15,45,74,0.76)_48%,rgba(15,45,74,0.50)_100%)] max-lg:bg-[linear-gradient(180deg,rgba(15,45,74,0.60)_0%,rgba(15,45,74,0.78)_48%,rgba(15,45,74,0.94)_100%)]"
      />
      <div aria-hidden="true" className="absolute -right-56 top-1/2 size-[38rem] -translate-y-1/2 rounded-full border border-[var(--cpsar-cyan)]/15" />
      <div aria-hidden="true" className="absolute -right-36 top-1/2 size-[28rem] -translate-y-1/2 rounded-full border border-[var(--cpsar-cyan)]/15" />

      <div className="relative z-10 mx-auto flex w-full max-w-[1440px] flex-1 items-center px-5 pb-12 pt-32 sm:px-8 sm:pt-36 lg:px-12 lg:pb-16 lg:pt-40 xl:px-20">
        <div className="mx-auto w-full max-w-4xl text-center">
          <p className="mx-auto mb-7 inline-flex items-center justify-center gap-3 rounded-full border border-white/20 bg-[#102d50]/45 px-4 py-2.5 text-[clamp(0.68rem,2vw,0.8rem)] font-bold uppercase leading-none tracking-[0.16em] text-[var(--cpsar-cyan)] backdrop-blur-sm sm:gap-4 sm:px-5">
            <span aria-hidden="true" className="h-px w-7 shrink-0 bg-[var(--cpsar-cyan)] sm:w-10" />
            Clinical Psychology Students Association of Rwanda
          </p>

          <h1
            className="mx-auto max-w-[21ch] text-[clamp(2.8rem,6.2vw,5.5rem)] font-bold leading-[1.02] tracking-[-0.055em] text-white [text-wrap:balance] [text-shadow:0_4px_32px_rgba(15,45,74,0.45)]"
            style={{ fontFamily: "var(--font-display)" }}
          >
            Advancing clinical psychology and mental health in <span className="bg-gradient-to-r from-[var(--cpsar-cyan)] to-[var(--cpsar-light-blue)] bg-clip-text text-transparent">Rwanda.</span>
          </h1>

          <p className="mx-auto mt-7 max-w-[54ch] text-base leading-[1.7] text-white/90 sm:text-lg">
            CPSAR is a national professional development and advocacy association bringing together clinical psychology students and emerging professionals to advance psychological education, research, collaboration, and community mental health initiatives.
          </p>

          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            <Link
              href="/membership"
              className="group inline-flex min-h-14 w-full items-center justify-center gap-4 rounded-full bg-gradient-to-r from-[var(--cpsar-cyan)] to-[var(--cpsar-light-blue)] px-8 text-sm font-bold text-[var(--cpsar-navy)] shadow-[0_14px_36px_rgba(15,45,74,0.35)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_20px_48px_rgba(15,45,74,0.45)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white motion-reduce:transform-none motion-reduce:transition-none sm:w-auto"
            >
              Join CPSAR
              <ArrowRight aria-hidden="true" className="size-4 transition-transform group-hover:translate-x-1 motion-reduce:transform-none" />
            </Link>
            <Link
              href="/programs"
              className="inline-flex min-h-14 w-full items-center justify-center gap-3 rounded-full border-2 border-white/30 bg-white/5 px-8 text-sm font-semibold text-white backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:border-white/50 hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white motion-reduce:transform-none motion-reduce:transition-none sm:w-auto"
            >
              Our Work
            </Link>
          </div>

          <div className="mt-9 flex flex-wrap items-center justify-center gap-x-6 gap-y-3 border-t border-white/20 pt-5 text-sm text-white/85">
            <p className="inline-flex items-center gap-3 rounded-full border border-white/20 bg-white/10 px-4 py-2.5 backdrop-blur-sm"><span aria-hidden="true" className="size-2 rounded-full bg-[var(--cpsar-cyan)] shadow-[0_0_12px_rgba(91,192,222,0.8)]" /><span className="text-xs font-bold uppercase tracking-[0.14em] text-white/75">Established</span><strong className="font-semibold text-white">August 2002</strong></p>
            <span aria-hidden="true" className="hidden h-5 w-px bg-white/25 sm:block" />
            <a href="#home-paths-title" className="inline-flex min-h-11 items-center gap-2 font-semibold underline-offset-4 transition-colors hover:text-[var(--cpsar-cyan)] hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white motion-reduce:transition-none">
              <ArrowDown aria-hidden="true" className="size-4" />Explore CPSAR
            </a>
          </div>
        </div>
      </div>

      <div className="relative z-10 overflow-hidden border-t border-white/20 bg-[var(--cpsar-navy-light)]/50 py-3 backdrop-blur-md" aria-hidden="true">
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
