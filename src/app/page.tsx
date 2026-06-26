import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import HeroSection from "@/components/sections/HeroSection";
import FeaturesSection from "@/components/sections/FeaturesSection";
import StatisticsSection from "@/components/sections/StatisticsSection";
import PricingSection from "@/components/sections/PricingSection";
import SocialProofSection from "@/components/sections/SocialProofSection";

export default function Home() {
  return (
    <>
      <Navbar />
      <main className="space-y-28 md:space-y-32">
        <HeroSection />
        <SocialProofSection />
        <FeaturesSection />
        <StatisticsSection />
        <PricingSection />
      </main>
      <Footer />
    </>
  );
}
