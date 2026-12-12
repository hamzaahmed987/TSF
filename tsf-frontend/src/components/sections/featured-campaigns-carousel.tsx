"use client";

import * as React from "react";
import Link from "next/link";
import { ChevronRight, Clock, Users } from "lucide-react";
import { CAMPAIGNS, type Campaign } from "@/lib/constants";
import { ErrorBoundary } from "@/components/ui/error-boundary";
import { SectionRibbon } from "@/components/ui/section-ribbon";
import { Reveal } from "@/components/ui/reveal";
import { SmartImage } from "@/components/ui/smart-image";
import { LANDING_IMAGES } from "@/lib/landing-images";

const CAMPAIGN_IMAGES: Record<string, string> = {
  "first-kitchen": LANDING_IMAGES.campaignFirstKitchen,
  "ramadan-ration": LANDING_IMAGES.campaignRamadanRation,
  "taleem-scholarships": LANDING_IMAGES.campaignTaleem,
  "hunar-tailoring": LANDING_IMAGES.campaignHunar,
};

function FeaturedCampaignsCarouselContent() {
  const getProgress = (campaign: Campaign) =>
    Math.min(100, Math.round((campaign.raised / campaign.goal) * 100));

  return (
    <section
      className="bg-white py-12 lg:py-20"
      aria-labelledby="campaigns-heading"
    >
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
        <SectionRibbon
          id="campaigns-heading"
          prefix="Active"
          emphasis="Campaigns"
          subtitle="Fund a verified Karachi initiative directly — every campaign tracks raised funds, supporters, and publishes disbursement proof."
        />

        {/* Horizontal swipe cards on mobile; 2-col / 4-col grid on sm+ */}
        <div className="flex overflow-x-auto snap-x snap-mandatory scroll-px-4 gap-4 pb-2 -mx-4 px-4 sm:mx-0 sm:px-0 sm:pb-0 sm:overflow-visible sm:grid sm:grid-cols-2 lg:grid-cols-4 sm:gap-5 lg:gap-6 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {CAMPAIGNS.map((campaign, idx) => {
            const pct = getProgress(campaign);
            return (
              <Reveal key={campaign.id} variant="fade-up" delay={idx * 70} className="h-full shrink-0 w-[82vw] max-w-[320px] sm:w-auto sm:max-w-none snap-start">
                <article className="group h-full flex flex-col bg-white rounded-xl border border-gray-200 shadow-sm hover:shadow-lg hover:border-sky-300 hover:-translate-y-1 transition-all duration-300 overflow-hidden">
                  {/* Campaign Photo Header */}
                  <div className="relative aspect-[16/10] overflow-hidden bg-navy-900">
                    <SmartImage
                      src={
                        CAMPAIGN_IMAGES[campaign.id] ?? "/images/hero/DASTARKHWAAN.jpg"
                      }
                      fallbackSrc="/images/hero/DASTARKHWAAN.jpg"
                      alt={campaign.title}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-gradient-to-t from-navy-950/65 via-transparent to-navy-950/20"
                    />

                    {/* Category Pill */}
                    <span className="absolute top-3 left-3 px-2.5 py-1 rounded-md bg-navy-900/90 text-white font-display text-[10px] font-bold uppercase tracking-wider backdrop-blur-xs">
                      {campaign.category}
                    </span>

                    {/* Days Left Pill */}
                    <span className="absolute top-3 right-3 inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-white/95 text-navy-900 font-display text-[10px] font-bold shadow-xs">
                      <Clock className="w-3 h-3 text-sky-600" aria-hidden="true" />
                      {campaign.daysLeft}d left
                    </span>
                  </div>

                  {/* Body */}
                  <div className="p-5 flex-1 flex flex-col">
                    <h3 className="font-display text-base font-bold text-navy-900 leading-snug line-clamp-2 group-hover:text-sky-700 transition-colors">
                      {campaign.title}
                    </h3>
                    <p className="mt-2 mb-5 text-xs sm:text-[13px] text-gray-600 leading-relaxed line-clamp-3">
                      {campaign.description}
                    </p>

                    {/* Funding Progress */}
                    <div className="mt-auto pt-4 border-t border-gray-100 space-y-2.5">
                      <div className="flex items-baseline justify-between gap-2 text-xs">
                        <div>
                          <span className="text-gray-500 block text-[11px]">Raised</span>
                          <span className="font-mono font-bold text-navy-900">
                            Rs {campaign.raised.toLocaleString()}
                          </span>
                        </div>
                        <div className="text-right">
                          <span className="text-gray-500 block text-[11px]">Goal</span>
                          <span className="font-mono font-semibold text-gray-600">
                            Rs {campaign.goal.toLocaleString()}
                          </span>
                        </div>
                      </div>

                      <div className="w-full h-1.5 rounded-full bg-sky-100 overflow-hidden">
                        <div
                          className="h-full rounded-full bg-gradient-to-r from-navy-900 to-sky-500 transition-all duration-700"
                          style={{ width: `${pct}%` }}
                        />
                      </div>

                      <div className="flex items-center justify-between text-[11px] font-medium text-gray-500">
                        <span className="font-mono font-bold text-sky-700">
                          {pct}% funded
                        </span>
                        <span className="inline-flex items-center gap-1">
                          <Users className="w-3 h-3 text-sky-600" aria-hidden="true" />
                          {campaign.supporters.toLocaleString()} donors
                        </span>
                      </div>
                    </div>

                    {/* CTA */}
                    <Link
                      href={`/donate?cause=${campaign.category.toLowerCase()}`}
                      className="mt-5 w-full inline-flex items-center justify-center gap-1.5 py-2.5 px-4 rounded-lg bg-navy-900 hover:bg-sky-600 text-white font-display font-semibold text-xs sm:text-sm transition-colors duration-200"
                    >
                      Donate Now
                      <ChevronRight
                        className="w-4 h-4 transition-transform group-hover:translate-x-0.5"
                        aria-hidden="true"
                      />
                    </Link>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>

        {/* View All Programmes Link */}
        <Reveal variant="fade-up" delay={140} className="mt-10 text-center">
          <Link href="/programmes" className="btn-trust-outline px-7 py-2.5 text-sm">
            Explore All Four TSF Programmes
            <ChevronRight className="w-4 h-4" aria-hidden="true" />
          </Link>
        </Reveal>
      </div>
    </section>
  );
}

export function FeaturedCampaignsCarousel() {
  return (
    <ErrorBoundary fallback={null}>
      <FeaturedCampaignsCarouselContent />
    </ErrorBoundary>
  );
}