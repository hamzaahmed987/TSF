import { Hero } from "@/components/sections/hero";
import { QuickDonateBox } from "@/components/sections/quick-donate-box";
import { ServicesStrip } from "@/components/sections/services-strip";
import { AboutMissionBand } from "@/components/sections/about-mission-band";
import { ProjectsCounterGrid } from "@/components/sections/projects-counter-grid";
import { FeaturedCampaignsCarousel } from "@/components/sections/featured-campaigns-carousel";
import { PartnersMarquee } from "@/components/sections/partners-marquee";
import { FounderSpotlight } from "@/components/sections/founder-spotlight";
import { NewsSection } from "@/components/sections/news-section";
import { TestimonialsCarousel } from "@/components/sections/testimonials-carousel";

export default function Home() {
  return (
    <div className="flex flex-col">
      {/* 1. Full-Bleed JDC-Style Custom Hero Banner (Gemini_Generated_Image_sxtxwpsxtxwpsxtx.jpeg) */}
      <Hero />

      {/* 2. Overlapping Floating Quick-Donate 3-Step Card + Corner Badge */}
      <QuickDonateBox />

      {/* 3. Horizontal Circular Programmes & Trust Services Strip */}
      <ServicesStrip />

      {/* 4. Full-Viewport Documentary About / Mission Band */}
      <AboutMissionBand />

      {/* 5. Our Projects & Impact — 4×2 Animated Photo Counter Grid */}
      <ProjectsCounterGrid />

      {/* 6. Active Live Appeals & Campaign Progress Cards */}
      <FeaturedCampaignsCarousel />

      {/* 7. Trusted Channels & Partners Smooth Infinite Marquee */}
      <PartnersMarquee />

      {/* 8. Founder Spotlight — Layered Pop-Out Split Card (Najam Saeed) */}
      <FounderSpotlight />

      {/* 9. Media & Field Updates Grid */}
      <NewsSection />

      {/* 10. Verified Community Voices Carousel */}
      <TestimonialsCarousel />
    </div>
  );
}
