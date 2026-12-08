import CurtainReveal from "@/components/CurtainReveal";
import ScrollRuler from "@/components/ScrollRuler";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import InaugurationSection from "@/components/InaugurationSection";
import LegacySection from "@/components/LegacySection";
import EventsShowcase from "@/components/EventsShowcase";
import GalleryPreview from "@/components/GalleryPreview";
import TeamSection from "@/components/TeamSection";
import SponsorsSection from "@/components/SponsorsSection";
import Footer from "@/components/Footer";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-[#F4F3EF] text-[#0A0A0A]">
      <CurtainReveal />
      <ScrollRuler />
      <Navbar />
      <main>
        <Hero />
        <InaugurationSection />
        <LegacySection />
        <EventsShowcase />
        <GalleryPreview />
        <TeamSection />
        <SponsorsSection />
      </main>
      <Footer />
    </div>
  );
}
