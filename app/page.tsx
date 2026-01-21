import HeroSection from "@/components/HeroSection";
import NavigationBar from "@/components/NavigationBar";
import PersonaBuilder from "@/components/PersonaBuilder";
import EngagementInsights from "@/components/EngagementInsights";
import SocialProof from "@/components/SocialProof";
import LaunchPlaybooks from "@/components/LaunchPlaybooks";
import FaqSection from "@/components/FaqSection";
import SiteFooter from "@/components/SiteFooter";

export default function Home() {
  return (
    <main id="top" className="mx-auto flex min-h-screen max-w-6xl flex-col gap-12 p-6 pb-16 md:p-10">
      <NavigationBar />
      <HeroSection />
      <PersonaBuilder />
      <div id="intel">
        <EngagementInsights />
      </div>
      <SocialProof />
      <div id="playbooks">
        <LaunchPlaybooks />
      </div>
      <div id="faq">
        <FaqSection />
      </div>
      <SiteFooter />
    </main>
  );
}
