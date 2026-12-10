"use client";

import * as React from "react";
import { Shield, Eye, HandHeart, CheckCircle2 } from "lucide-react";
import { ErrorBoundary } from "@/components/ui/error-boundary";
import { SectionRibbon } from "@/components/ui/section-ribbon";
import { Reveal } from "@/components/ui/reveal";

const CORE_VALUES = [
  {
    title: "Dignity First",
    desc: "We serve neighbors with honor, never turning hardship into spectacle.",
  },
  {
    title: "Radical Transparency",
    desc: "Every rupee is traceable via Donation IDs, photos, and bank challans.",
  },
  {
    title: "Honest Numbers Only",
    desc: "Small, dated, field-verified figures — never inflated vanity counters.",
  },
  {
    title: "Community Guided",
    desc: "Karachi volunteers, educators, and families shape our programmes.",
  },
] as const;

function AboutMissionVisionContent() {
  return (
    <section
      className="bg-surface py-16 lg:py-20 border-y border-gray-200/70"
      aria-labelledby="about-mission-vision-heading"
    >
      <div className="max-w-[1170px] mx-auto px-4">
        <SectionRibbon
          id="about-mission-vision-heading"
          prefix="Mission,"
          emphasis="Vision & Values"
          subtitle="The institutional standards that govern every meal, ration bag, scholarship, and skill cohort at TSF."
        />

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-7">
          {/* Mission Card */}
          <Reveal variant="fade-up" delay={0} className="h-full">
            <div className="h-full bg-white rounded-xl border border-gray-200 hover:border-sky-300 hover:shadow-xl transition-all duration-300 overflow-hidden flex flex-col">
              <div className="h-1.5 bg-navy-900" aria-hidden="true" />
              <div className="p-7 sm:p-8 flex-1 flex flex-col">
                <div className="w-14 h-14 rounded-xl bg-navy-900 text-sky-300 flex items-center justify-center mb-5 shadow-sm">
                  <Shield className="w-7 h-7" aria-hidden="true" />
                </div>
                <span className="font-display text-[11px] font-bold uppercase tracking-[0.14em] text-sky-600 mb-1">
                  Why We Exist
                </span>
                <h3 className="font-display text-xl font-bold text-navy-900 mb-3">
                  Our Mission
                </h3>
                <p className="text-sm sm:text-[15px] text-gray-600 leading-relaxed">
                  To uplift underserved families across Karachi through four
                  connected programmes —{" "}
                  <strong className="text-navy-900">Dastarkhwan</strong> (hot
                  daily meals), <strong className="text-navy-900">Ration</strong>{" "}
                  (monthly household groceries),{" "}
                  <strong className="text-navy-900">Taleem</strong> (college and
                  university fees paid directly to institutions), and{" "}
                  <strong className="text-navy-900">Hunar</strong> (free skill
                  courses leading to steady income).
                </p>
              </div>
            </div>
          </Reveal>

          {/* Vision Card */}
          <Reveal variant="fade-up" delay={90} className="h-full">
            <div className="h-full bg-white rounded-xl border border-gray-200 hover:border-sky-300 hover:shadow-xl transition-all duration-300 overflow-hidden flex flex-col">
              <div className="h-1.5 bg-sky-500" aria-hidden="true" />
              <div className="p-7 sm:p-8 flex-1 flex flex-col">
                <div className="w-14 h-14 rounded-xl bg-sky-500 text-white flex items-center justify-center mb-5 shadow-sm">
                  <Eye className="w-7 h-7" aria-hidden="true" />
                </div>
                <span className="font-display text-[11px] font-bold uppercase tracking-[0.14em] text-sky-600 mb-1">
                  Where We Are Going
                </span>
                <h3 className="font-display text-xl font-bold text-navy-900 mb-3">
                  Our Vision
                </h3>
                <p className="text-sm sm:text-[15px] text-gray-600 leading-relaxed">
                  A Karachi where no neighbor sleeps hungry, no bright student
                  drops out over an unpaid fee challan, every donor can verify
                  their rupee online, and every supported family eventually
                  graduates from receiving aid to earning independently.
                </p>
              </div>
            </div>
          </Reveal>

          {/* Core Values Card */}
          <Reveal variant="fade-up" delay={180} className="h-full">
            <div className="h-full bg-white rounded-xl border border-gray-200 hover:border-sky-300 hover:shadow-xl transition-all duration-300 overflow-hidden flex flex-col">
              <div className="h-1.5 bg-gradient-to-r from-navy-900 to-sky-500" aria-hidden="true" />
              <div className="p-7 sm:p-8 flex-1 flex flex-col">
                <div className="w-14 h-14 rounded-xl bg-sky-100 text-navy-900 flex items-center justify-center mb-5 border border-sky-200">
                  <HandHeart className="w-7 h-7 text-sky-700" aria-hidden="true" />
                </div>
                <span className="font-display text-[11px] font-bold uppercase tracking-[0.14em] text-sky-600 mb-1">
                  How We Operate
                </span>
                <h3 className="font-display text-xl font-bold text-navy-900 mb-4">
                  Our Core Values
                </h3>
                <ul className="space-y-3">
                  {CORE_VALUES.map((val) => (
                    <li key={val.title} className="flex items-start gap-2.5 text-sm">
                      <CheckCircle2
                        className="w-4 h-4 text-sky-500 shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <span className="text-gray-600 leading-snug">
                        <strong className="text-navy-900">{val.title}:</strong>{" "}
                        {val.desc}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

export function AboutMissionVision() {
  return (
    <ErrorBoundary fallback={null}>
      <AboutMissionVisionContent />
    </ErrorBoundary>
  );
}
