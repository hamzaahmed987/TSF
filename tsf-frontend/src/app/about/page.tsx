import type { Metadata } from "next";
import { AboutHero } from "@/components/sections/about/about-hero";
import { AboutFounder } from "@/components/sections/about/about-founder";
import { AboutMissionVision } from "@/components/sections/about/about-mission-vision";
import { AboutTeam } from "@/components/sections/about/about-team";
import { AboutTimeline } from "@/components/sections/about/about-timeline";
import { AboutWhatWeWontDo } from "@/components/sections/about/about-what-we-wont-do";
import { AboutCTA } from "@/components/sections/about/about-cta";

export const metadata: Metadata = {
  title: "About Us — Tarannum Saeed Foundation",
  description:
    "Learn about Tarannum Saeed Foundation, founder Najam Saeed, our board of trustees, our milestones in Karachi, and our non-negotiable transparency promises.",
};

export default function About() {
  return (
    <div className="flex flex-col">
      <AboutHero />
      <AboutFounder />
      <AboutMissionVision />
      <AboutTeam />
      <AboutTimeline />
      <AboutWhatWeWontDo />
      <AboutCTA />
    </div>
  );
}
