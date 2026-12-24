import HudNavbar from "@/components/HudNavbar";
import TeamArchiveSection from "@/components/TeamArchiveSection";
import CentenaryFooter from "@/components/CentenaryFooter";

export default function TeamPage() {
  return (
    <div className="min-h-screen bg-[#0A0A0A] text-[#F2EFE9]">
      <HudNavbar />
      <main>
        <TeamArchiveSection standalone />
      </main>
      <CentenaryFooter />
    </div>
  );
}
