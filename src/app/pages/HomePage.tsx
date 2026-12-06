import { HeroSection } from "../components/home/HeroSection";
import { AudiencePaths } from "../components/home/AudiencePaths";
import { HomePartnerLogos } from "../components/home/HomePartnerLogos";
import { Headphones } from "lucide-react";

export function HomePage() {
  return (
    <main>
      <HeroSection />
      <section aria-labelledby="home-audio-title" className="bg-[#eaf5fa] px-5 py-8 sm:px-8 sm:py-10">
        <div className="mx-auto flex max-w-7xl flex-col gap-5 rounded-2xl border border-[#d2e5ef] bg-white/90 p-5 shadow-[0_14px_38px_rgba(20,54,95,0.08)] sm:p-7 lg:flex-row lg:items-center lg:justify-between lg:gap-10">
          <div className="flex items-start gap-4">
            <span aria-hidden="true" className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-[#14365F] text-[#5BC0DE]">
              <Headphones className="size-5" />
            </span>
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#286087]">Listen</p>
              <h2 id="home-audio-title" className="mt-1 text-xl font-bold tracking-tight text-[#14365F] sm:text-2xl">An introduction to CPSAR</h2>
              <p className="mt-1 max-w-xl text-sm leading-6 text-[#425b72]">Hear a short introduction to the association.</p>
            </div>
          </div>
          <audio aria-label="Listen to an introduction to CPSAR" controls preload="metadata" className="w-full min-w-0 lg:max-w-[32rem]">
            <source src="/audio/cpsar-introduction.mp4" type="audio/mp4" />
            Your browser does not support audio playback.
          </audio>
        </div>
      </section>
      <AudiencePaths />
      <HomePartnerLogos />
    </main>
  );
}
