"use client";

import * as React from "react";
import Link from "next/link";
import { MapPin, FileCheck2, CheckCircle2, ArrowRight } from "lucide-react";
import { STORIES } from "@/lib/constants";
import { LANDING_IMAGES } from "@/lib/landing-images";
import { ErrorBoundary } from "@/components/ui/error-boundary";
import { SectionRibbon } from "@/components/ui/section-ribbon";
import { Reveal } from "@/components/ui/reveal";
import { SmartImage } from "@/components/ui/smart-image";
import { cn } from "@/lib/utils";

const STORY_FILTERS = [
  { value: "all", label: "All Stories" },
  { value: "Dastarkhwan", label: "Dastarkhwan" },
  { value: "Ration", label: "Ration" },
  { value: "Taleem", label: "Taleem" },
  { value: "Hunar", label: "Hunar" },
] as const;

const STORY_IMAGES: Record<string, string> = {
  Dastarkhwan: LANDING_IMAGES.impactMeals,
  Ration: LANDING_IMAGES.impactRation,
  Taleem: LANDING_IMAGES.impactTaleem,
  Hunar: LANDING_IMAGES.impactHunar,
};

function ImpactStoriesContent() {
  const [selectedProgramme, setSelectedProgramme] = React.useState<string>("all");

  const consentedStories = STORIES.filter((s) => s.consent);
  const visibleStories =
    selectedProgramme === "all"
      ? consentedStories
      : consentedStories.filter((s) => s.programme === selectedProgramme);

  return (
    <section
      className="bg-surface py-16 lg:py-20 border-y border-gray-200/70"
      aria-labelledby="impact-stories-heading"
    >
      <div className="max-w-[1170px] mx-auto px-4">
        <SectionRibbon
          id="impact-stories-heading"
          prefix="Stories of"
          emphasis="Real Change"
          subtitle="Consent-verified beneficiary journeys across Karachi — every story tied to an auditable Donation ID."
        />

        {/* Working Interactive Filter Buttons */}
        <div
          className="flex flex-wrap items-center justify-center gap-2 mb-10"
          role="tablist"
          aria-label="Filter stories by programme"
        >
          {STORY_FILTERS.map((filter) => {
            const active = selectedProgramme === filter.value;
            return (
              <button
                key={filter.value}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelectedProgramme(filter.value)}
                className={cn(
                  "px-5 py-2 rounded-full font-display text-xs sm:text-sm font-semibold border transition-all duration-200 cursor-pointer",
                  active
                    ? "bg-navy-900 text-white border-navy-900 shadow-sm"
                    : "bg-white text-navy-800 border-gray-200 hover:border-sky-400 hover:bg-sky-50"
                )}
              >
                {filter.label}
              </button>
            );
          })}
        </div>

        {/* Balanced 2-Column Editorial Story Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-7">
          {visibleStories.map((story, idx) => (
            <Reveal key={story.id} variant="fade-up" delay={idx * 75} className="h-full">
              <article className="group h-full flex flex-col sm:flex-row bg-white rounded-xl border border-gray-200 shadow-sm hover:shadow-xl hover:border-sky-300 transition-all duration-300 overflow-hidden">
                {/* Photo Side */}
                <div className="relative w-full sm:w-[40%] min-h-[210px] sm:min-h-full overflow-hidden bg-navy-900 shrink-0">
                  <SmartImage
                    src={STORY_IMAGES[story.programme] ?? "/images/hero/DASTARKHWAAN.jpg"}
                    fallbackSrc="/images/hero/DASTARKHWAAN.jpg"
                    alt={`${story.name} — ${story.programme} story`}
                    className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-navy-950/70 via-transparent to-navy-950/20"
                  />
                  <span className="absolute top-3 left-3 px-2.5 py-1 rounded bg-navy-900/90 text-white font-display text-[10px] font-bold uppercase tracking-wider">
                    {story.programme}
                  </span>
                  <span className="absolute bottom-3 left-3 inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-white/95 text-navy-900 font-display text-[10px] font-bold shadow-xs">
                    <CheckCircle2 className="w-3 h-3 text-sky-600" aria-hidden="true" />
                    Consent Logged
                  </span>
                </div>

                {/* Story Content */}
                <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-1">
                      <h3 className="font-display text-lg font-bold text-navy-900">
                        {story.name}
                      </h3>
                    </div>

                    <p className="text-xs font-medium text-gray-500 inline-flex items-center gap-1 mb-4">
                      <MapPin className="w-3.5 h-3.5 text-sky-500 shrink-0" aria-hidden="true" />
                      {story.area}
                    </p>

                    {/* Before -> After Dignity Transformation Box */}
                    <div className="space-y-2.5 p-3.5 rounded-xl bg-surface border border-gray-200/80 mb-4 text-xs sm:text-[13px]">
                      <div>
                        <span className="block font-display text-[10px] font-bold uppercase tracking-wider text-gray-500">
                          Before TSF Support
                        </span>
                        <p className="text-gray-700 font-medium">{story.before}</p>
                      </div>
                      <div className="border-t border-gray-200 pt-2">
                        <span className="block font-display text-[10px] font-bold uppercase tracking-wider text-sky-700">
                          Outcome Achieved
                        </span>
                        <p className="text-navy-900 font-semibold">{story.after}</p>
                      </div>
                    </div>
                  </div>

                  {/* Trackable Donation ID Footer */}
                  <div className="pt-3 border-t border-gray-100 flex items-center justify-between gap-2 text-xs">
                    <span className="inline-flex items-center gap-1.5 font-mono text-[11.5px] font-semibold text-navy-800">
                      <FileCheck2 className="w-3.5 h-3.5 text-sky-600 shrink-0" aria-hidden="true" />
                      {story.donationId}
                    </span>
                    <Link
                      href={`/track?id=${story.donationId}`}
                      className="inline-flex items-center gap-1 font-display font-bold text-sky-600 hover:text-navy-900 transition-colors shrink-0"
                    >
                      Verify ID
                      <ArrowRight className="w-3 h-3" aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export function ImpactStories() {
  return (
    <ErrorBoundary fallback={null}>
      <ImpactStoriesContent />
    </ErrorBoundary>
  );
}
