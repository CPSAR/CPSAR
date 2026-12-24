import { HeroSection } from "../components/home/HeroSection";
import { HomeEvents } from "../components/home/HomeEvents";
import { HomeAbout } from "../components/home/HomeAbout";
import { HomeImpact } from "../components/home/HomeImpact";
import { HomePhotoBand } from "../components/home/HomePhotoBand";
import { HomeWellbeing } from "../components/home/HomeWellbeing";
import { HomeProgrammes } from "../components/home/HomeProgrammes";
import { HomeLatestUpdates } from "../components/home/HomeLatestUpdates";
import { AudiencePaths } from "../components/home/AudiencePaths";
import { HomeLeadership } from "../components/home/HomeLeadership";
import { HomeTestimonials } from "../components/home/HomeTestimonials";
import { HomePartnerLogos } from "../components/home/HomePartnerLogos";
import { HomeClosingCTA } from "../components/home/HomeClosingCTA";

/** Order follows the visitor's questions: who are you, what do you do, what is it to me, who is behind it. */
export function HomePage() {
  return (
    <main>
      <HeroSection />
      <HomeEvents />
      <HomeAbout />
      <HomePhotoBand />
      <HomeProgrammes />
      <HomeTestimonials />
      <HomeImpact />
      <HomeWellbeing />
      <HomeLatestUpdates />
      <AudiencePaths />
      <HomeLeadership />
      <HomePartnerLogos />
      <HomeClosingCTA />
    </main>
  );
}
