import { HeroSection } from "../components/home/HeroSection";
import { AudiencePaths } from "../components/home/AudiencePaths";
import { HomePartnerLogos } from "../components/home/HomePartnerLogos";
import { HomeMission } from "../components/home/HomeMission";
import { HomeWorkAreas } from "../components/home/HomeWorkAreas";
import { HomeProgrammes } from "../components/home/HomeProgrammes";
import { HomeLeadership } from "../components/home/HomeLeadership";
import { HomeLatestUpdates } from "../components/home/HomeLatestUpdates";
import { HomeClosingCTA } from "../components/home/HomeClosingCTA";
import { Headphones } from "lucide-react";

export function HomePage() {
  return (
    <main>
      <HeroSection />
      <AudiencePaths />
      <HomePartnerLogos />
      <HomeMission />
      <HomeWorkAreas />
      <HomeProgrammes />
      <HomeLeadership />
      <HomeLatestUpdates />
      <section aria-labelledby="home-audio-title" className="cpsar-section-space relative isolate overflow-hidden bg-[#eaf4f9] px-[var(--cpsar-page-gutter)] text-[#14365F]">
        <div aria-hidden="true" className="absolute -right-36 -top-48 size-[34rem] rounded-full border border-[#14365F]/10" />
        <div aria-hidden="true" className="absolute -right-16 -top-28 size-[23rem] rounded-full border border-[#14365F]/10" />
        <div aria-hidden="true" className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#5BC0DE] to-transparent" />
        <div className="relative mx-auto grid min-w-0 max-w-7xl gap-7 sm:gap-9 lg:grid-cols-[minmax(0,0.9fr)_minmax(20rem,1.1fr)] lg:items-center lg:gap-12 xl:gap-16">
          <div className="min-w-0 max-w-xl">
            <p className="mb-3 flex items-center gap-3 text-xs font-bold uppercase tracking-[0.18em] text-[#24578E] sm:mb-4">
              <span aria-hidden="true" className="h-px w-8 bg-[#5BC0DE]" />Listen
            </p>
            <h2 id="home-audio-title" className="m-0 max-w-[14ch] text-[clamp(1.9rem,5vw,3.5rem)] font-bold leading-[1.08] tracking-[-0.045em] [text-wrap:balance]">An introduction to CPSAR</h2>
            <p className="mt-4 max-w-md text-base leading-7 text-[#425b72]">Hear a short introduction to the association.</p>
          </div>
          <div className="min-w-0 rounded-xl border border-[#d4e7f0] border-l-4 border-l-[#5BC0DE] bg-white p-4 text-[#14365F] shadow-[0_24px_60px_rgba(20,54,95,0.12)] sm:rounded-2xl sm:p-6 lg:p-7">
            <div className="mb-5 flex items-center gap-4">
              <span aria-hidden="true" className="flex size-12 shrink-0 items-center justify-center rounded-full bg-[#14365F] text-[#5BC0DE]">
                <Headphones className="size-5" />
              </span>
              <div className="min-w-0">
                <p className="text-sm font-bold text-[#14365F]">CPSAR introduction</p>
                <p className="mt-1 text-xs text-[#597287]">Audio overview</p>
              </div>
            </div>
            <audio aria-label="Listen to an introduction to CPSAR" controls preload="metadata" className="w-full min-w-0">
              <source src="/audio/cpsar-introduction.mp4" type="audio/mp4" />
              Your browser does not support audio playback.
            </audio>
          </div>
        </div>
      </section>
      <HomeClosingCTA />
    </main>
  );
}
