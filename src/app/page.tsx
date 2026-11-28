import { HeroSection } from "@/components/HeroSection";
import { TrustSection } from "@/components/TrustSection";
import { GbpFeatureSection } from "@/components/GbpFeatureSection";
import { BeforeAfterSection } from "@/components/BeforeAfterSection";
import { LocalGrowthCalculator } from "@/components/LocalGrowthCalculator";
import { ServicesGrid } from "@/components/ServicesGrid";
import { ProcessSection } from "@/components/ProcessSection";
import { AuditQuizSection } from "@/components/AuditQuizSection";
import { PricingSection } from "@/components/PricingSection";
import { PortfolioSection } from "@/components/PortfolioSection";
import { TestimonialsSection } from "@/components/TestimonialsSection";
import { FaqSection } from "@/components/FaqSection";
import { ContactSection } from "@/components/ContactSection";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <TrustSection />
      <GbpFeatureSection />
      <BeforeAfterSection />
      <LocalGrowthCalculator />
      <ServicesGrid />
      <ProcessSection />
      <AuditQuizSection />
      <PricingSection />
      <PortfolioSection />
      <TestimonialsSection />
      <FaqSection />
      <ContactSection />
    </>
  );
}
