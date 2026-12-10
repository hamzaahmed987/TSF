"use client";

import * as React from "react";
import { CheckCircle2, ShieldCheck } from "lucide-react";
import { MONEY_USAGE_SEGMENTS } from "@/lib/constants";
import { ErrorBoundary } from "@/components/ui/error-boundary";
import { SectionRibbon } from "@/components/ui/section-ribbon";
import { Reveal } from "@/components/ui/reveal";

const SEGMENT_HEX = ["#0A2540", "#4A93C7", "#94A3B8"] as const;

function TransparencyMoneyUsageContent() {
  const radius = 38;
  const circumference = 2 * Math.PI * radius;

  let cumulativePercent = 0;

  return (
    <section
      className="bg-white py-16 lg:py-20"
      aria-labelledby="transparency-money-heading"
    >
      <div className="max-w-[1140px] mx-auto px-4">
        <SectionRibbon
          id="transparency-money-heading"
          prefix="Money"
          emphasis="Allocation Policy"
          subtitle="Clear breakdown of how general donations are allocated — with 85% going directly into verified Karachi fieldwork."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left: Clean Precision SVG Donut (5 cols) */}
          <Reveal variant="fade-left" className="lg:col-span-5">
            <div className="relative w-64 h-64 sm:w-72 sm:h-72 mx-auto">
              <svg
                className="w-full h-full -rotate-90"
                viewBox="0 0 100 100"
                role="img"
                aria-label="85% Programmes, 10% Operations, 5% Admin"
              >
                <circle
                  cx="50"
                  cy="50"
                  r={radius}
                  stroke="#E1EFF8"
                  strokeWidth={11}
                  fill="none"
                />
                {MONEY_USAGE_SEGMENTS.map((segment, idx) => {
                  const dashLength = (segment.share / 100) * circumference;
                  const dashOffset = -(cumulativePercent / 100) * circumference;
                  cumulativePercent += segment.share;

                  return (
                    <circle
                      key={segment.name}
                      cx="50"
                      cy="50"
                      r={radius}
                      stroke={SEGMENT_HEX[idx] ?? "#94A3B8"}
                      strokeWidth={11}
                      fill="none"
                      strokeDasharray={`${dashLength} ${circumference}`}
                      strokeDashoffset={dashOffset}
                    />
                  );
                })}
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-6">
                <span className="font-mono text-4xl font-bold text-navy-900 leading-none">
                  85%
                </span>
                <span className="mt-1.5 font-display text-xs font-bold uppercase tracking-wider text-sky-700">
                  Direct to Programmes
                </span>
              </div>
            </div>
          </Reveal>

          {/* Right: Segment Breakdown Cards (7 cols) */}
          <Reveal variant="fade-right" delay={100} className="lg:col-span-7 space-y-4">
            {MONEY_USAGE_SEGMENTS.map((segment, idx) => {
              const colorHex = SEGMENT_HEX[idx] ?? "#94A3B8";
              return (
                <div
                  key={segment.name}
                  className="p-5 rounded-xl bg-surface border border-gray-200 hover:border-sky-300 transition-colors"
                >
                  <div className="flex items-center justify-between gap-4 mb-2.5">
                    <div className="flex items-center gap-3">
                      <span
                        className="w-3.5 h-3.5 rounded-full shrink-0"
                        style={{ backgroundColor: colorHex }}
                        aria-hidden="true"
                      />
                      <h3 className="font-display text-sm sm:text-base font-bold text-navy-900">
                        {segment.name}
                      </h3>
                    </div>
                    <span className="font-mono text-lg font-bold text-navy-900 shrink-0">
                      {segment.share}%
                    </span>
                  </div>
                  <div className="w-full h-2 rounded-full bg-gray-200 overflow-hidden">
                    <div
                      className="h-full rounded-full"
                      style={{
                        width: `${segment.share}%`,
                        backgroundColor: colorHex,
                      }}
                    />
                  </div>
                </div>
              );
            })}

            {/* Promise Callout */}
            <div className="p-5 rounded-xl bg-sky-50 border border-sky-200 flex items-start gap-3.5 mt-4">
              <ShieldCheck className="w-5 h-5 text-sky-700 shrink-0 mt-0.5" aria-hidden="true" />
              <div className="text-xs sm:text-sm text-navy-900 leading-relaxed">
                <strong className="font-display font-bold block mb-0.5">
                  100% Zakat Policy:
                </strong>
                While general funds follow the 85/10/5 allocation model,{" "}
                <strong>100% of Zakat donations</strong> go solely to
                Shariah-eligible beneficiaries with zero administrative deduction.
              </div>
            </div>
          </Reveal>
        </div>

        {/* Bottom Guarantee Strip */}
        <Reveal variant="fade-up" delay={160} className="mt-10">
          <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-2.5 px-6 py-4 rounded-xl bg-surface border border-gray-200 text-xs sm:text-sm font-medium text-navy-900">
            <span className="inline-flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-sky-600" aria-hidden="true" />
              Unique Donation ID for every receipt
            </span>
            <span className="inline-flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-sky-600" aria-hidden="true" />
              Direct bank transfers for university challans
            </span>
            <span className="inline-flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-sky-600" aria-hidden="true" />
              Illustrative target until first annual audit publishes
            </span>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export function TransparencyMoneyUsage() {
  return (
    <ErrorBoundary fallback={null}>
      <TransparencyMoneyUsageContent />
    </ErrorBoundary>
  );
}
