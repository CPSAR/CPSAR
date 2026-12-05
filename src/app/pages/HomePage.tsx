import { HeroSection } from "../components/home/HeroSection";
import { MissionPillars } from "../components/home/MissionPillars";
import { AudiencePaths } from "../components/home/AudiencePaths";
import { CommunitySpotlight } from "../components/home/CommunitySpotlight";
import { HomePartnerLogos } from "../components/home/HomePartnerLogos";
import { JoinBand } from "../components/home/JoinBand";

export function HomePage() {
  return (
    <main>
      <HeroSection />
      <MissionPillars />
      <CommunitySpotlight />
      <AudiencePaths />
      <HomePartnerLogos />
      <JoinBand />
    </main>
  );
}
