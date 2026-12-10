"use client";

import * as React from "react";
import { SponsorHero } from "@/components/sections/sponsor/sponsor-hero";
import {
  SponsorPackages,
  type QuickSelectionPayload,
} from "@/components/sections/sponsor/sponsor-packages";
import { SponsorRationBreakdown } from "@/components/sections/sponsor/sponsor-ration-breakdown";
import { SponsorFaqCta } from "@/components/sections/sponsor/sponsor-faq-cta";

export function SponsorPageClient() {
  const [quickSelection, setQuickSelection] =
    React.useState<QuickSelectionPayload | null>(null);

  const handleQuickSelect = (families: number, months: number, fundType: string) => {
    setQuickSelection({
      families,
      months,
      fundType,
      nonce: Date.now(),
    });
  };

  return (
    <div className="flex flex-col">
      {/* 1. Full-Bleed Sponsor Hero + Overlapping Quick-Sponsor Bar */}
      <SponsorHero onQuickSelect={handleQuickSelect} />

      {/* 2. Saylani-Inspired "Be a Sponsor" Package Cards + Sticky Live Cart */}
      <SponsorPackages quickSelection={quickSelection} />

      {/* 3. Inside Every Rs 9,000 Ration Bag + 4-Step Verification Timeline */}
      <SponsorRationBreakdown />

      {/* 4. Sponsorship FAQ Accordion + Direct Desk CTA */}
      <SponsorFaqCta />
    </div>
  );
}
