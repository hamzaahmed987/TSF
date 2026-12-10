"use client";

import * as React from "react";
import { Heart, Utensils, Package, GraduationCap, Briefcase } from "lucide-react";
import { ErrorBoundary } from "@/components/ui/error-boundary";
import { Reveal } from "@/components/ui/reveal";
import { cn } from "@/lib/utils";

interface TimelineItem {
  id: string;
  phase: string;
  date: string;
  title: string;
  description: string;
  icon: React.ElementType;
}

const TIMELINE: TimelineItem[] = [
  {
    id: "founded",
    phase: "Milestone 01",
    date: "Early 2026",
    title: "Tarannum Saeed Foundation Established",
    description:
      "Founded in Karachi by Najam Saeed with a trust structure dedicated to dignity-first relief, separate Zakat ledgers, and public verification.",
    icon: Heart,
  },
  {
    id: "dastarkhwan",
    phase: "Milestone 02",
    date: "Mid 2026",
    title: "First Lyari Dastarkhwan Kitchen Opened",
    description:
      "Launched daily hot meal service with clean seating and photo-logged batches — serving neighbors without shaming queues.",
    icon: Utensils,
  },
  {
    id: "ration",
    phase: "Milestone 03",
    date: "Aug 2026",
    title: "Monthly Verified Ration Network",
    description:
      "Began door-to-door household surveys and discreet monthly doorstep deliveries of 30-day family ration bags across Karachi.",
    icon: Package,
  },
  {
    id: "taleem",
    phase: "Milestone 04",
    date: "Sep 2026",
    title: "Direct Taleem Fee Disbursements",
    description:
      "Started paying college and university semester fees directly to institutions via bank transfer with official challans published online.",
    icon: GraduationCap,
  },
  {
    id: "hunar",
    phase: "Milestone 05",
    date: "Nov 2026",
    title: "Hunar Skill Cohorts & Graduate Income Tracker",
    description:
      "Launched 3-month vocational training cohorts equipped with starter toolkits and market linkage — tracking graduates earning monthly income.",
    icon: Briefcase,
  },
];

function AboutTimelineContent() {
  return (
    <section
      className="relative bg-trust-ribbon py-16 lg:py-24 text-white overflow-hidden"
      aria-labelledby="about-timeline-heading"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 right-10 w-80 h-80 rounded-full bg-sky-400/12 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-32 left-10 w-80 h-80 rounded-full bg-sky-500/10 blur-3xl"
      />

      <div className="relative z-10 max-w-[1040px] mx-auto px-4">
        {/* Header */}
        <Reveal variant="fade-up" className="text-center mb-12 lg:mb-16">
          <span className="inline-flex items-center px-4 py-1.5 rounded-full bg-white/10 border border-sky-300/30 font-display text-xs font-semibold uppercase tracking-[0.15em] text-sky-200 mb-3">
            Our Journey in Karachi
          </span>
          <h2
            id="about-timeline-heading"
            className="font-display text-2xl sm:text-4xl font-bold text-white leading-tight mb-3"
          >
            How TSF Built the Dignity Ladder
          </h2>
          <p className="text-sm sm:text-base text-sky-100/85 max-w-2xl mx-auto">
            From our first community kitchen to four connected programmes — every
            milestone is dated, documented, and transparent.
          </p>
        </Reveal>

        {/* Clean Responsive Vertical Timeline */}
        <div className="relative">
          {/* Vertical Spine (left on mobile, center on desktop) */}
          <div
            aria-hidden="true"
            className="absolute left-5 lg:left-1/2 lg:-translate-x-1/2 top-2 bottom-2 w-[2px] bg-gradient-to-b from-sky-400/60 via-sky-300/40 to-sky-400/20"
          />

          <div className="space-y-8 lg:space-y-10">
            {TIMELINE.map((item, idx) => {
              const Icon = item.icon;
              const isLeft = idx % 2 === 0;

              return (
                <Reveal key={item.id} variant="fade-up" delay={idx * 80}>
                  <div className="relative flex items-start lg:grid lg:grid-cols-2 lg:gap-12 items-center">
                    {/* Center / Left Node */}
                    <div
                      aria-hidden="true"
                      className="absolute left-5 lg:left-1/2 -translate-x-1/2 top-5 lg:top-1/2 lg:-translate-y-1/2 z-20 w-11 h-11 rounded-full bg-sky-500 border-4 border-navy-900 text-white flex items-center justify-center shadow-lg"
                    >
                      <Icon className="w-4 h-4" />
                    </div>

                    {/* Spacer for alternating layout on desktop */}
                    <div className={cn("hidden lg:block", isLeft ? "lg:order-2" : "lg:order-1")} />

                    {/* Milestone Card */}
                    <div
                      className={cn(
                        "w-full pl-14 lg:pl-0",
                        isLeft ? "lg:order-1 lg:pr-6 lg:text-right" : "lg:order-2 lg:pl-6 lg:text-left"
                      )}
                    >
                      <div className="p-6 rounded-xl bg-white/10 backdrop-blur-sm border border-white/15 hover:border-sky-300/45 transition-colors shadow-lg">
                        <div
                          className={cn(
                            "flex items-center gap-2 mb-2",
                            isLeft ? "lg:justify-end" : "justify-start"
                          )}
                        >
                          <span className="font-mono text-xs font-bold text-sky-300 uppercase tracking-wider">
                            {item.phase}
                          </span>
                          <span className="text-white/30">&bull;</span>
                          <span className="px-2.5 py-0.5 rounded-full bg-white/10 text-sky-100 font-mono text-[11px] font-semibold">
                            {item.date}
                          </span>
                        </div>
                        <h3 className="font-display text-lg sm:text-xl font-bold text-white mb-2">
                          {item.title}
                        </h3>
                        <p className="text-sm text-sky-100/85 leading-relaxed">
                          {item.description}
                        </p>
                      </div>
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

export function AboutTimeline() {
  return (
    <ErrorBoundary fallback={null}>
      <AboutTimelineContent />
    </ErrorBoundary>
  );
}
