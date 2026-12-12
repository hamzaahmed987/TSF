"use client";

import * as React from "react";
import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  Heart,
  Utensils,
  Package,
  GraduationCap,
  Briefcase,
  ShieldCheck,
} from "lucide-react";
import { PROGRAMMES } from "@/lib/constants";
import { LANDING_IMAGES } from "@/lib/landing-images";
import { ErrorBoundary } from "@/components/ui/error-boundary";
import { SectionRibbon } from "@/components/ui/section-ribbon";
import { Reveal } from "@/components/ui/reveal";
import { SmartImage } from "@/components/ui/smart-image";
import { cn } from "@/lib/utils";

type CategoryFilter = "all" | "food" | "education" | "livelihood";

const FILTER_TABS: Array<{ id: CategoryFilter; label: string }> = [
  { id: "all", label: "All Programmes (4)" },
  { id: "food", label: "Food Security" },
  { id: "education", label: "Education (Taleem)" },
  { id: "livelihood", label: "Skills & Earning (Hunar)" },
];

const PROGRAMME_META: Record<
  string,
  {
    stage: string;
    category: CategoryFilter;
    categoryLabel: string;
    image: string;
    icon: React.ElementType;
    unitDisplay: string;
    proofNote: string;
  }
> = {
  dastarkhwan: {
    stage: "Stage 01",
    category: "food",
    categoryLabel: "Food Security",
    image: LANDING_IMAGES.impactMeals,
    icon: Utensils,
    unitDisplay: "Rs 200 / hot meal",
    proofNote: "Daily meal batches photographed & timestamped",
  },
  ration: {
    stage: "Stage 02",
    category: "food",
    categoryLabel: "Food Security",
    image: LANDING_IMAGES.impactRation,
    icon: Package,
    unitDisplay: "Rs 9,000 / family / month",
    proofNote: "Door-to-door survey & signed delivery log",
  },
  taleem: {
    stage: "Stage 03",
    category: "education",
    categoryLabel: "Direct Education",
    image: LANDING_IMAGES.impactTaleem,
    icon: GraduationCap,
    unitDisplay: "Paid directly to institution",
    proofNote: "Official bank fee challan published online",
  },
  hunar: {
    stage: "Stage 04",
    category: "livelihood",
    categoryLabel: "Skills & Livelihood",
    image: LANDING_IMAGES.impactHunar,
    icon: Briefcase,
    unitDisplay: "Rs 5,000 / course share",
    proofNote: "Toolkit handover + graduate income tracking",
  },
};

function ProgrammesGridListingContent() {
  const [activeFilter, setActiveFilter] = React.useState<CategoryFilter>("all");

  const visibleProgrammes = PROGRAMMES.filter((p) => {
    if (activeFilter === "all") return true;
    return PROGRAMME_META[p.id]?.category === activeFilter;
  });

  return (
    <section
      className="bg-white py-12 lg:py-16"
      aria-labelledby="programmes-listing-heading"
    >
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
        <SectionRibbon
          id="programmes-listing-heading"
          prefix="Our"
          emphasis="Core Programmes"
          subtitle="Four structured pillars designed to lift Karachi families from immediate survival to dignified, self-sustaining income."
        />

        {/* Interactive Filter Tabs */}
        <div
          className="flex flex-wrap items-center justify-center gap-2 mb-10 lg:mb-12"
          role="tablist"
          aria-label="Filter programmes by category"
        >
          {FILTER_TABS.map((tab) => {
            const isActive = activeFilter === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveFilter(tab.id)}
                className={cn(
                  "px-5 py-2.5 rounded-full font-display text-xs sm:text-sm font-semibold border transition-all duration-200 cursor-pointer",
                  isActive
                    ? "bg-navy-900 text-white border-navy-900 shadow-md"
                    : "bg-surface text-navy-800 border-gray-200 hover:border-sky-400 hover:bg-sky-50"
                )}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Alternating Split Showcase Cards */}
        <div className="space-y-8 lg:space-y-10">
          {visibleProgrammes.map((programme, idx) => {
            const meta = PROGRAMME_META[programme.id] ?? PROGRAMME_META.dastarkhwan;
            const Icon = meta.icon;
            const imageOnRight = idx % 2 === 1;

            return (
              <Reveal key={programme.id} variant="fade-up" delay={idx * 70}>
                <article className="group bg-white rounded-2xl border border-gray-200 shadow-sm hover:shadow-xl hover:border-sky-300 transition-all duration-300 overflow-hidden">
                  <div className="flex flex-col lg:flex-row items-stretch">
                    {/* Photo Column */}
                    <div
                      className={cn(
                        "relative w-full lg:w-[44%] min-h-[260px] sm:min-h-[300px] lg:min-h-[380px] overflow-hidden bg-navy-900",
                        imageOnRight ? "lg:order-2" : "lg:order-1"
                      )}
                    >
                      <SmartImage
                        src={meta.image}
                        fallbackSrc="/images/hero/DASTARKHWAAN.jpg"
                        alt={programme.name}
                        className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                      />
                      <div
                        aria-hidden="true"
                        className="absolute inset-0 bg-gradient-to-t from-navy-950/80 via-navy-900/20 to-navy-950/30"
                      />

                      {/* Top Stage Pill */}
                      <div className="absolute top-4 left-4 flex items-center gap-2">
                        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded bg-navy-900/90 text-white font-display text-[11px] font-bold uppercase tracking-wider backdrop-blur-xs">
                          <Icon className="w-3.5 h-3.5 text-sky-300" aria-hidden="true" />
                          {meta.stage}
                        </span>
                        <span className="px-2.5 py-1 rounded bg-white/95 text-navy-900 font-display text-[11px] font-bold shadow-xs">
                          {meta.categoryLabel}
                        </span>
                      </div>

                      {/* Bottom Unit Cost Overlay Pill */}
                      <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between gap-2 bg-white/95 backdrop-blur-sm rounded-xl px-4 py-3 shadow-lg border border-white/40">
                        <div>
                          <span className="block text-[10px] font-display font-bold uppercase tracking-wider text-sky-700">
                            Typical Contribution
                          </span>
                          <span className="font-mono text-sm sm:text-base font-bold text-navy-900">
                            {meta.unitDisplay}
                          </span>
                        </div>
                        <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-sky-50 border border-sky-200 text-[11px] font-semibold text-navy-800 shrink-0">
                          <ShieldCheck className="w-3.5 h-3.5 text-sky-600" aria-hidden="true" />
                          Tracked Proof
                        </span>
                      </div>
                    </div>

                    {/* Content Column */}
                    <div
                      className={cn(
                        "w-full lg:w-[56%] p-6 sm:p-8 lg:p-10 flex flex-col justify-between",
                        imageOnRight ? "lg:order-1" : "lg:order-2"
                      )}
                    >
                      <div>
                        <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                          <span className="font-display text-xs font-bold uppercase tracking-[0.14em] text-sky-600">
                            {programme.shortName} Programme
                          </span>
                          <span className="text-xs font-medium text-gray-500">
                            {meta.proofNote}
                          </span>
                        </div>

                        <h3 className="font-display text-2xl sm:text-[26px] font-bold text-navy-900 leading-tight mb-3 group-hover:text-sky-700 transition-colors">
                          {programme.name}
                        </h3>

                        <p className="text-sm sm:text-[15px] text-gray-600 leading-relaxed mb-5">
                          {programme.description}
                        </p>

                        {/* 4-Step How It Works Checklist */}
                        <ul className="grid sm:grid-cols-2 gap-x-5 gap-y-2.5 mb-6">
                          {programme.howItWorks.map((stepText) => (
                            <li
                              key={stepText}
                              className="flex items-start gap-2 text-xs sm:text-[13px] text-gray-700 leading-snug"
                            >
                              <CheckCircle2
                                className="w-4 h-4 text-sky-500 shrink-0 mt-0.5"
                                aria-hidden="true"
                              />
                              <span>{stepText}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div>
                        {/* Verified Monthly Stats Bar */}
                        <div className="grid grid-cols-3 gap-2 p-3 sm:p-3.5 rounded-xl bg-surface border border-gray-200/80 mb-6">
                          {programme.impactStats.map((stat) => (
                            <div key={stat.label} className="text-center px-1 min-w-0">
                              <span className="block font-mono text-sm sm:text-xl font-bold text-navy-900 leading-none truncate">
                                {stat.value}
                              </span>
                              <span className="block mt-1 text-[10px] sm:text-[11px] font-medium text-gray-600 leading-tight">
                                {stat.label}
                              </span>
                            </div>
                          ))}
                        </div>

                        {/* Actions */}
                        <div className="flex flex-wrap items-center gap-3">
                          <Link
                            href={`/programmes/${programme.id}`}
                            className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg bg-navy-900 hover:bg-navy-800 text-white font-display font-semibold text-sm shadow-sm transition-all duration-200 group/btn"
                          >
                            View Programme Details
                            <ArrowRight
                              className="w-4 h-4 transition-transform group-hover/btn:translate-x-1"
                              aria-hidden="true"
                            />
                          </Link>
                          <Link
                            href={`/donate?cause=${programme.id}`}
                            className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg border border-navy-200 text-navy-900 hover:bg-sky-50 hover:border-sky-400 font-display font-semibold text-sm transition-all"
                          >
                            <Heart className="w-4 h-4 text-sky-600" aria-hidden="true" />
                            Donate to {programme.shortName}
                          </Link>
                        </div>
                      </div>
                    </div>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export function ProgrammesGrid() {
  return (
    <ErrorBoundary fallback={null}>
      <ProgrammesGridListingContent />
    </ErrorBoundary>
  );
}
