import PreloaderCurtain from "@/components/PreloaderCurtain";
import HudNavbar from "@/components/HudNavbar";
import HeroSection from "@/components/HeroSection";
import MarqueeRibbon from "@/components/MarqueeRibbon";
import ManifestoSection from "@/components/ManifestoSection";
import CenturyTimeline from "@/components/CenturyTimeline";
import SplitWorldSection from "@/components/SplitWorldSection";
import ShowsShowcase from "@/components/ShowsShowcase";
import MediaVaultSection from "@/components/MediaVaultSection";
import LegendsVellumSection from "@/components/LegendsVellumSection";
import TeamArchiveSection from "@/components/TeamArchiveSection";
import PartnersSection from "@/components/PartnersSection";
import VenueGuideSection from "@/components/VenueGuideSection";
import CentenaryFooter from "@/components/CentenaryFooter";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-[#0A0A0A] text-[#F2EFE9]">
      <PreloaderCurtain />
      <HudNavbar />
      <main>
        <HeroSection />
        <MarqueeRibbon />
        <ManifestoSection />
        <CenturyTimeline />
        <SplitWorldSection />
        <ShowsShowcase />
        <MediaVaultSection />
        <LegendsVellumSection />
        <TeamArchiveSection />
        <PartnersSection />
        <VenueGuideSection />
      </main>
      <CentenaryFooter />
    </div>
  );
}
