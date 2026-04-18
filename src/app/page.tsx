import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import LogosStrip from "@/components/LogosStrip";
import StatementSection from "@/components/StatementSection";
import MarketLeadersSection from "@/components/MarketLeadersSection";
import InvestmentOpportunities from "@/components/InvestmentOpportunities";
import StrategiesSection from "@/components/StrategiesSection";
import TeamSection from "@/components/TeamSection";
import TestimonialsSection from "@/components/TestimonialsSection";
import StrategicApproach from "@/components/StrategicApproach";
import CuratedVentures from "@/components/CuratedVentures";
import FAQSection from "@/components/FAQSection";
import CTABanner from "@/components/CTABanner";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <main className="relative">
        <HeroSection />
        <LogosStrip />
        <StatementSection />
        <MarketLeadersSection />
        <InvestmentOpportunities />
        <StrategiesSection />
        <TeamSection />
        <TestimonialsSection />
        <StrategicApproach />
        <CuratedVentures />
        <FAQSection />
        <CTABanner />
      </main>
      <Footer />
    </>
  );
}
