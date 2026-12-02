import { Header } from "@/components/sections/Header";
import { HeroCarousel } from "@/components/sections/HeroCarousel";
import { HeroIntroSection } from "@/components/sections/HeroIntroSection";
import { CatalogSection } from "@/components/sections/CatalogSection";
import { AboutSection } from "@/components/sections/AboutSection";
import { WhyChooseUsSection } from "@/components/sections/WhyChooseUsSection";
import { DeliveryHubsSection } from "@/components/sections/DeliveryHubsSection";
import { FaqSection } from "@/components/sections/FaqSection";
import { ReviewsSection } from "@/components/sections/ReviewsSection";
import { Footer } from "@/components/sections/Footer";

export default function HomePage() {
  return (
    <>
      <Header />
      <main id="main-content" className="flex-1 bg-white">
        <HeroCarousel />
        <HeroIntroSection />
        <CatalogSection />
        <AboutSection />
        <WhyChooseUsSection />
        <DeliveryHubsSection />
        <FaqSection />
        <ReviewsSection />
      </main>
      <Footer />
    </>
  );
}
