"use client";

import * as React from "react";
import Link from "next/link";
import { ArrowRight, CalendarCheck2 } from "lucide-react";
import { ErrorBoundary } from "@/components/ui/error-boundary";
import { SectionRibbon } from "@/components/ui/section-ribbon";
import { Reveal } from "@/components/ui/reveal";
import { CountUp } from "@/components/ui/count-up";
import { SmartImage } from "@/components/ui/smart-image";
import { LANDING_IMAGES } from "@/lib/landing-images";

const PROJECT_COUNTERS = [
  {
    id: "meals",
    count: 312,
    label: "Dastarkhwan Meals",
    sublabel: "Served this month",
    image: LANDING_IMAGES.impactMeals,
    fallback: "/images/hero/DASTARKHWAAN.jpg",
    href: "/programmes/dastarkhwan",
  },
  {
    id: "ration",
    count: 18,
    label: "Monthly Ration Bags",
    sublabel: "Verified doorsteps",
    image: LANDING_IMAGES.impactRation,
    fallback: "/images/hero/DASTARKHWAAN.jpg",
    href: "/programmes/ration",
  },
  {
    id: "fees",
    count: 6,
    label: "University Fees Paid",
    sublabel: "Direct to institutions",
    image: LANDING_IMAGES.impactTaleem,
    fallback: "/images/hero/DASTARKHWAAN.jpg",
    href: "/programmes/taleem",
  },
  {
    id: "hunar",
    count: 22,
    label: "Hunar Skill Trainees",
    sublabel: "3-month cohorts",
    image: LANDING_IMAGES.impactHunar,
    fallback: "/images/hero/DASTARKHWAAN.jpg",
    href: "/programmes/hunar",
  },
  {
    id: "earning",
    count: 14,
    label: "Graduates Earning",
    sublabel: "Active monthly income",
    image: LANDING_IMAGES.impactGraduatesEarning,
    fallback: "/images/programmes/hunar.jpg",
    href: "/impact",
  },
  {
    id: "members",
    count: 108,
    label: "Family Members Fed",
    sublabel: "Under monthly ration",
    image: LANDING_IMAGES.impactFamilySupport,
    fallback: "/images/programmes/ration.jpg",
    href: "/programmes/ration",
  },
  {
    id: "kitchens",
    count: 2,
    label: "Community Kitchens",
    sublabel: "Operating in Karachi",
    image: LANDING_IMAGES.impactCommunityKitchen,
    fallback: "/images/programmes/DASTARKHWAAN.jpg",
    href: "/programmes/dastarkhwan",
  },
  {
    id: "universities",
    count: 4,
    label: "Partner Institutions",
    sublabel: "Direct fee verification",
    image: LANDING_IMAGES.impactPartnerUniversities,
    fallback: "/images/programmes/taleem.jpg",
    href: "/programmes/taleem",
  },
] as const;

function ProjectsCounterGridContent() {
  return (
    <section
      className="bg-surface py-12 lg:py-20 border-y border-gray-200/70"
      aria-labelledby="projects-counter-heading"
    >
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
        <SectionRibbon
          id="projects-counter-heading"
          prefix="Our"
          emphasis="Projects & Impact"
          subtitle="Honest, verified numbers from our field operations in Karachi — no inflated counters, every figure backed by monthly records."
        />

        {/* 2×4 compact grid on mobile; 4×2 rounded photo counter grid on lg desktop */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 lg:gap-5">
          {PROJECT_COUNTERS.map((item, idx) => (
            <Reveal
              key={item.id}
              variant="fade-up"
              delay={idx * 55}
              className="h-full"
            >
              <Link
                href={item.href}
                className="group relative block aspect-[4/3] sm:aspect-[6/5] rounded-xl overflow-hidden border border-navy-800/20 shadow-sm hover:shadow-lg transition-all duration-300 hover:-translate-y-1 bg-navy-900"
              >
                {/* Background documentary photo */}
                <SmartImage
                  src={item.image}
                  fallbackSrc={item.fallback}
                  alt={item.label}
                  className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />

                {/* Deep Navy Translucent Tint Overlay */}
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-navy-950/90 via-navy-900/72 to-navy-900/55 group-hover:from-navy-950/85 group-hover:via-navy-900/62 group-hover:to-navy-800/45 transition-all duration-300"
                />

                {/* Centered Counter + Label Stack */}
                <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-3 sm:px-5">
                  <CountUp
                    target={item.count}
                    className="font-mono text-2xl sm:text-4xl lg:text-[42px] font-bold text-sky-300 tracking-tight leading-none"
                  />
                  <h3 className="mt-1.5 sm:mt-2.5 font-display text-xs sm:text-[15px] lg:text-base font-bold text-white leading-snug">
                    {item.label}
                  </h3>
                  <p className="mt-0.5 sm:mt-1 text-[10.5px] sm:text-xs font-medium text-sky-100/80 line-clamp-1">
                    {item.sublabel}
                  </p>
                  <span className="hidden sm:inline-flex mt-2.5 items-center gap-1 text-[11px] font-display font-semibold uppercase tracking-wider text-sky-200 opacity-0 translate-y-1.5 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-200">
                    View Details
                    <ArrowRight className="w-3 h-3" aria-hidden="true" />
                  </span>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>

        {/* Dated Transparency Footer Bar */}
        <Reveal variant="fade-up" delay={140} className="mt-10 text-center">
          <div className="inline-flex flex-wrap items-center justify-center gap-3 sm:gap-4 px-5 py-2.5 rounded-full bg-white border border-gray-200 shadow-xs text-xs sm:text-sm">
            <span className="inline-flex items-center gap-2 font-semibold text-navy-900">
              <CalendarCheck2 className="w-4 h-4 text-sky-600" aria-hidden="true" />
              Verified Field Data &bull; Updated Dec 2026
            </span>
            <span className="hidden sm:inline-block h-3.5 w-px bg-gray-300" aria-hidden="true" />
            <Link
              href="/impact"
              className="inline-flex items-center gap-1 font-display font-semibold text-sky-600 hover:text-navy-900 transition-colors"
            >
              View Full Monthly Impact Dashboard
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export function ProjectsCounterGrid() {
  return (
    <ErrorBoundary fallback={null}>
      <ProjectsCounterGridContent />
    </ErrorBoundary>
  );
}