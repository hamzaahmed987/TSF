import type { Metadata } from "next";
import { ImpactHero } from "@/components/sections/impact/impact-hero";
import { ImpactStats } from "@/components/sections/impact/impact-stats";
import { ImpactStories } from "@/components/sections/impact/impact-stories";
import { ImpactMonthlyTable } from "@/components/sections/impact/impact-monthly-table";
import { ImpactDownload } from "@/components/sections/impact/impact-download";

export const metadata: Metadata = {
  title: "Impact Dashboard — Tarannum Saeed Foundation",
  description:
    "Verified, dated field impact metrics from Tarannum Saeed Foundation in Karachi — including our Hunar Graduate Income Tracker, consent-led beneficiary stories, and downloadable monthly records.",
};

export default function Impact() {
  return (
    <div className="flex flex-col">
      <ImpactHero />
      <ImpactStats />
      <ImpactStories />
      <ImpactMonthlyTable />
      <ImpactDownload />
    </div>
  );
}
