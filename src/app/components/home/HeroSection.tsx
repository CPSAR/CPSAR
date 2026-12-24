import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowRight } from "lucide-react";
import { BrandMark } from "../BrandMark";
import homeHeroImage from "../../../../public/images/HomeHero.webp";

export function HeroSection() {
  return (
    <section className="relative isolate flex flex-col lg:min-h-[min(100svh,50rem)] overflow-hidden bg-[var(--cpsar-navy)] text-white">
      <BrandMark draw strokeWidth={1.3} className="pointer-events-none absolute -right-24 top-16 hidden w-[30rem] text-[var(--cpsar-cyan)]/45 md:block lg:-right-40 lg:-top-6 lg:w-[62rem]" />

      <div className="cpsar-split cpsar-container relative z-10 grid w-full min-w-0 flex-1 items-center pb-[var(--cpsar-space-section-compact)] pt-[calc(var(--cpsar-nav-height)+var(--cpsar-space-stack))] md:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)]">
        {/* One cut-out photo: the group stands in front of the panel and their heads rise above its top edge. */}
        <div className="relative order-2 mx-auto w-full min-w-0 max-w-[44rem] pb-6 sm:pb-7">
          <BrandMark draw strokeWidth={1.8} className="pointer-events-none absolute inset-x-0 -top-7 mx-auto w-[88%] text-[var(--cpsar-cyan)]/55 md:hidden" />
          <div className="relative overflow-hidden rounded-b-[2rem]">
            <div aria-hidden="true" className="absolute inset-x-0 bottom-0 top-[25%] rounded-[2rem] bg-[var(--cpsar-cyan)]" />
            <Image
              src={homeHeroImage}
              alt="Four CPSAR members posing together and smiling"
              priority
              sizes="(max-width: 1023px) 92vw, (max-width: 1440px) 48vw, 704px"
              className="cpsar-hero-photo relative mx-auto block h-auto w-[97%]"
            />
          </div>
          <p className="absolute bottom-0 left-4 rounded-xl bg-white px-4 py-2 text-sm text-[var(--cpsar-navy)] shadow-[0_14px_34px_rgba(4,22,44,0.35)] lg:left-6 lg:rounded-2xl lg:px-6 lg:py-4">
            <span className="block font-bold lg:text-lg">Since August 2002</span>
            <span className="hidden text-sm text-[#425b72] lg:block">A student-led association</span>
          </p>
        </div>

        <div className="cpsar-hero-copy order-1 mx-auto w-full min-w-0 max-w-2xl text-center md:mx-0 md:text-left">
          <p className="mb-4 text-base font-bold text-[var(--cpsar-cyan)] sm:text-lg">Clinical Psychology Students Association of Rwanda</p>

          <h1
            className="cpsar-type-hero mx-auto font-bold md:mx-0 text-white"
           
          >
            Advancing clinical psychology and mental health in <span className="text-[var(--cpsar-cyan)]">Rwanda.</span>
          </h1>

          <p className="mx-auto mt-5 max-w-[55ch] text-base leading-[1.75] text-white/85 sm:mt-6 sm:text-lg md:mx-0">
            We are students learning to care for Rwanda’s mental health, together: in class, in research and in our communities.
          </p>

          <div className="mt-8 flex flex-col justify-center gap-3 min-[480px]:flex-row md:flex-col md:justify-start lg:flex-row">
            <Link
              href="/membership"
              className="cpsar-btn cpsar-btn-accent w-full min-[480px]:w-auto md:w-full lg:w-auto"
            >
              Join CPSAR
              <ArrowRight aria-hidden="true" className="size-4 transition-transform group-hover:translate-x-1 motion-reduce:transform-none" />
            </Link>
            <Link
              href="/programs"
              className="cpsar-btn cpsar-btn-on-dark w-full min-[480px]:w-auto md:w-full lg:w-auto"
            >
              See our work
            </Link>
          </div>

          <a href="#who-we-are" className="mx-auto mt-6 inline-flex min-h-11 items-center gap-2 font-semibold text-white/85 underline-offset-4 transition-colors hover:text-[var(--cpsar-cyan)] hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white motion-reduce:transition-none md:mx-0">
            <ArrowDown aria-hidden="true" className="size-4" />Who we are
          </a>
        </div>
      </div>

      <div aria-hidden="true" className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[var(--cpsar-cyan)]/60 to-transparent" />
    </section>
  );
}
