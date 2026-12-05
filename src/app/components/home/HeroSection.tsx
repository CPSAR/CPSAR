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
    <section className="relative isolate flex min-h-[720px] flex-col overflow-hidden bg-[var(--cpsar-navy)] text-white sm:min-h-[780px] lg:min-h-[min(900px,calc(100svh-68px))]">
      <HeroBackgroundSlideshow />

      {/* A deep blue veil protects text contrast while preserving the photo. */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[linear-gradient(90deg,rgba(15,45,74,0.40)_0%,rgba(15,45,74,0.78)_45%,rgba(15,45,74,0.95)_100%)] max-lg:bg-[linear-gradient(180deg,rgba(15,45,74,0.45)_0%,rgba(15,45,74,0.70)_38%,rgba(15,45,74,0.96)_100%)]"
      />
      <div aria-hidden="true" className="absolute -right-56 top-1/2 size-[38rem] -translate-y-1/2 rounded-full border border-[var(--cpsar-cyan)]/15" />
      <div aria-hidden="true" className="absolute -right-36 top-1/2 size-[28rem] -translate-y-1/2 rounded-full border border-[var(--cpsar-cyan)]/15" />

      <div className="relative z-10 mx-auto flex w-full max-w-[1440px] flex-1 items-center justify-center px-5 pb-14 pt-32 sm:px-8 sm:pt-36 lg:px-12 lg:pb-20 lg:pt-40 xl:px-20">
        <div className="mx-auto w-full max-w-4xl text-center">
          <p className="mb-8 inline-flex items-center justify-center gap-3 whitespace-nowrap rounded-full bg-white/10 px-5 py-2.5 text-[clamp(0.75rem,2.2vw,0.875rem)] font-bold uppercase leading-none tracking-[0.18em] text-[var(--cpsar-cyan)] backdrop-blur-sm sm:gap-4 sm:text-[0.875rem]">
            <span aria-hidden="true" className="h-px w-4 shrink-0 bg-[var(--cpsar-cyan)] sm:w-10" />
            CLINICAL PSYCHOLOGY STUDENTS ASSOCIATION
            <span aria-hidden="true" className="h-px w-4 shrink-0 bg-[var(--cpsar-cyan)] sm:w-10" />
          </p>

          <h1
            className="mx-auto max-w-[22ch] text-[clamp(2.75rem,5.5vw,4.5rem)] font-bold leading-[1.08] tracking-[-0.05em] text-white [text-wrap:balance] [text-shadow:0_4px_32px_rgba(15,45,74,0.45)]"
            style={{ fontFamily: "var(--font-display)" }}
          >
            Advancing clinical psychology and mental health <span className="bg-gradient-to-r from-[var(--cpsar-cyan)] to-[var(--cpsar-light-blue)] bg-clip-text text-transparent">in Rwanda.</span>
          </h1>

          <p className="mx-auto mt-8 max-w-[52ch] text-lg leading-[1.6] text-white/90 sm:text-xl">
            CPSAR is a national professional development and advocacy association bringing together clinical psychology students and emerging professionals to advance psychological education, research, collaboration and community mental health initiatives.
          </p>

          <div className="mt-10 flex flex-col justify-center gap-4 sm:flex-row">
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

          <a
            href="#home-paths-title"
            className="mt-8 inline-flex min-h-11 items-center gap-2 rounded-sm text-sm font-medium text-white/85 underline-offset-4 transition-colors hover:text-white hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white motion-reduce:transition-none"
          >
            <ArrowDown aria-hidden="true" className="size-4" />
            Explore CPSAR
          </a>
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
