"use client";

import * as React from "react";
import Link from "next/link";
import { CalendarCheck2, ArrowRight } from "lucide-react";
import { PROGRAMMES } from "@/lib/constants";
import { ErrorBoundary } from "@/components/ui/error-boundary";
import { SectionRibbon } from "@/components/ui/section-ribbon";
import { Reveal } from "@/components/ui/reveal";
import { CountUp } from "@/components/ui/count-up";

function ProgrammeImpactContent({ programmeId }: { programmeId: string }) {
  const programme = PROGRAMMES.find((p) => p.id === programmeId);

  if (!programme) return null;

  return (
    <section
      className="bg-surface py-16 lg:py-20 border-y border-gray-200/70"
      aria-labelledby="programme-impact-heading"
    >
      <div className="max-w-[1140px] mx-auto px-4">
        <SectionRibbon
          id="programme-impact-heading"
          prefix="Verified"
          emphasis="Programme Impact"
          subtitle="Real, dated numbers from our Karachi field logs — never inflated, updated monthly."
        />

        {/* Balanced 3-Column Stat Cards (exact count of impactStats = 3, zero awkward empty slot) */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-[920px] mx-auto">
          {programme.impactStats.map((stat, idx) => {
            const numericVal = parseInt(stat.value.replace(/[^0-9]/g, ""), 10);
            const isNumeric = !Number.isNaN(numericVal);

            return (
              <Reveal key={stat.label} variant="fade-up" delay={idx * 90}>
                <div className="bg-white rounded-xl border border-gray-200 hover:border-sky-400 hover:shadow-lg transition-all duration-300 hover:-translate-y-1 p-7 text-center">
                  <div className="w-16 h-16 rounded-2xl bg-navy-900 text-sky-300 flex items-center justify-center mx-auto mb-4 shadow-sm">
                    {isNumeric ? (
                      <CountUp
                        target={numericVal}
                        className="font-mono text-2xl sm:text-3xl font-bold"
                      />
                    ) : (
                      <span className="font-mono text-2xl font-bold">
                        {stat.value}
                      </span>
                    )}
                  </div>
                  <p className="font-display text-base font-bold text-navy-900">
                    {stat.label}
                  </p>
                  <p className="mt-1 text-xs font-medium text-gray-500">
                    {programme.shortName} &bull; Dec 2026
                  </p>
                </div>
              </Reveal>
            );
          })}
        </div>

        {/* Dated Transparency Pill */}
        <Reveal variant="fade-up" delay={180} className="mt-9 text-center">
          <div className="inline-flex flex-wrap items-center justify-center gap-3 px-5 py-2.5 rounded-full bg-white border border-navy-100 shadow-2xs text-xs sm:text-sm">
            <span className="inline-flex items-center gap-1.5 font-semibold text-navy-900">
              <CalendarCheck2 className="w-4 h-4 text-sky-600" aria-hidden="true" />
              Verified Field Report &bull; Updated Dec 2026
            </span>
            <span className="hidden sm:inline-block h-3.5 w-px bg-gray-300" aria-hidden="true" />
            <Link
              href="/impact"
              className="inline-flex items-center gap-1 font-display font-semibold text-sky-600 hover:text-navy-900 transition-colors"
            >
              See Monthly Impact Table
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export function ProgrammeImpact({ programmeId }: { programmeId: string }) {
  return (
    <ErrorBoundary fallback={null}>
      <ProgrammeImpactContent programmeId={programmeId} />
    </ErrorBoundary>
  );
}
