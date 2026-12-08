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
      <section aria-labelledby="home-audio-title" className="relative isolate overflow-hidden bg-[#14365F] px-5 py-12 text-white sm:px-8 sm:py-16 lg:py-20">
        <div aria-hidden="true" className="absolute -right-36 -top-48 size-[34rem] rounded-full border border-[#5BC0DE]/20" />
        <div aria-hidden="true" className="absolute -right-16 -top-28 size-[23rem] rounded-full border border-[#5BC0DE]/15" />
        <div aria-hidden="true" className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#5BC0DE]/70 to-transparent" />
        <div className="relative mx-auto grid max-w-7xl gap-8 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:items-center lg:gap-16">
          <div className="max-w-xl">
            <p className="mb-4 flex items-center gap-3 text-xs font-bold uppercase tracking-[0.18em] text-[#83d8ed]">
              <span aria-hidden="true" className="h-px w-8 bg-[#5BC0DE]" />Listen
            </p>
            <h2 id="home-audio-title" className="m-0 text-[clamp(2rem,3.8vw,3.5rem)] font-bold leading-[1.06] tracking-[-0.045em] text-white [text-wrap:balance]">An introduction to CPSAR</h2>
            <p className="mt-4 max-w-md text-base leading-7 text-white/80">Hear a short introduction to the association.</p>
          </div>
          <div className="min-w-0 border-l-2 border-[#5BC0DE] bg-white p-5 text-[#14365F] shadow-[0_24px_60px_rgba(4,22,44,0.2)] sm:p-7">
            <div className="mb-5 flex items-center gap-4">
              <span aria-hidden="true" className="flex size-12 shrink-0 items-center justify-center rounded-full bg-[#e7f6fb] text-[#14365F]">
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
