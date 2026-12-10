"use client";

import * as React from "react";
import Link from "next/link";
import {
  TrendingUp,
  PieChart,
  CheckCircle2,
  ArrowRight,
  Briefcase,
  ShieldCheck,
} from "lucide-react";
import { MONEY_USAGE_SEGMENTS } from "@/lib/constants";
import { ErrorBoundary } from "@/components/ui/error-boundary";
import { SectionRibbon } from "@/components/ui/section-ribbon";
import { Reveal } from "@/components/ui/reveal";
import { CountUp } from "@/components/ui/count-up";

const HUNAR_TRADES = [
  { trade: "Tailoring & Stitching", graduates: 7, avgIncome: "Rs 15,000–24,000/mo" },
  { trade: "Mobile Repair & Tech", graduates: 4, avgIncome: "Rs 20,000–28,000/mo" },
  { trade: "IT & Freelancing", graduates: 3, avgIncome: "Rs 22,000–35,000/mo" },
] as const;

function ImpactStatsContent() {
  return (
    <section
      id="graduate-tracker"
      className="bg-white py-12 lg:py-16"
      aria-labelledby="impact-stats-heading"
    >
      <div className="max-w-[1170px] mx-auto px-4">
        <SectionRibbon
          id="impact-stats-heading"
          prefix="Outcomes &"
          emphasis="Accountability"
          subtitle="We don't just count enrollment or food plates — we measure graduates earning monthly income and show where every rupee goes."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8">
          {/* Left: Hunar Graduate Income Tracker (7 cols) */}
          <Reveal variant="fade-left" className="lg:col-span-7 h-full">
            <div className="h-full bg-white rounded-2xl border border-gray-200 shadow-sm hover:shadow-lg hover:border-sky-300 transition-all p-6 sm:p-8 flex flex-col justify-between">
              <div>
                <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
                  <div className="flex items-center gap-3">
                    <div className="w-11 h-11 rounded-xl bg-navy-900 text-sky-300 flex items-center justify-center shrink-0">
                      <TrendingUp className="w-5 h-5" aria-hidden="true" />
                    </div>
                    <div>
                      <span className="block font-display text-[11px] font-bold uppercase tracking-[0.14em] text-sky-600">
                        TSF Signature Differentiator
                      </span>
                      <h3 className="font-display text-lg sm:text-xl font-bold text-navy-900">
                        Hunar Graduate Income Tracker
                      </h3>
                    </div>
                  </div>
                  <span className="px-3 py-1 rounded-full bg-sky-50 border border-sky-200 font-mono text-xs font-bold text-navy-900">
                    64% Earning Now
                  </span>
                </div>

                {/* Enrolled vs Earning Visual Bar */}
                <div className="p-4 rounded-xl bg-surface border border-gray-200/80 mb-5">
                  <div className="flex items-baseline justify-between text-xs sm:text-sm mb-2">
                    <span className="font-semibold text-navy-900">
                      <CountUp target={14} className="font-mono font-bold text-sky-700" /> of{" "}
                      <span className="font-mono font-bold">22</span> enrolled trainees already earning
                    </span>
                    <span className="font-mono text-xs text-gray-500">Dec 2026</span>
                  </div>
                  <div className="w-full h-2.5 rounded-full bg-gray-200 overflow-hidden">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-navy-900 to-sky-500"
                      style={{ width: "64%" }}
                    />
                  </div>
                </div>

                {/* Trade Breakdown */}
                <div className="space-y-2.5 mb-6">
                  {HUNAR_TRADES.map((row) => (
                    <div
                      key={row.trade}
                      className="flex flex-wrap items-center justify-between gap-2 px-4 py-3 rounded-xl bg-white border border-gray-200/80"
                    >
                      <div className="flex items-center gap-2.5">
                        <Briefcase className="w-4 h-4 text-sky-600 shrink-0" aria-hidden="true" />
                        <span className="font-display text-sm font-semibold text-navy-900">
                          {row.trade}
                        </span>
                      </div>
                      <div className="flex items-center gap-4 text-xs">
                        <span className="font-mono font-bold text-navy-800">
                          {row.graduates} earning
                        </span>
                        <span className="px-2.5 py-0.5 rounded bg-sky-50 text-sky-700 font-mono font-semibold">
                          {row.avgIncome}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="pt-4 border-t border-gray-100 flex flex-wrap items-center justify-between gap-3 text-xs">
                <span className="inline-flex items-center gap-1.5 text-gray-600 font-medium">
                  <CheckCircle2 className="w-4 h-4 text-sky-600 shrink-0" aria-hidden="true" />
                  Verified via 90-day post-graduation field follow-up
                </span>
                <Link
                  href="/programmes/hunar"
                  className="inline-flex items-center gap-1 font-display font-bold text-navy-900 hover:text-sky-600 transition-colors"
                >
                  Sponsor a Hunar Trainee
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </Reveal>

          {/* Right: 85 / 10 / 5 Rupee Allocation Transparency (5 cols) */}
          <Reveal variant="fade-right" delay={100} className="lg:col-span-5 h-full">
            <div className="h-full bg-trust-ribbon text-white rounded-2xl p-6 sm:p-8 shadow-navy-lg flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-3 mb-5">
                  <div className="w-11 h-11 rounded-xl bg-white/10 border border-white/20 text-sky-300 flex items-center justify-center shrink-0">
                    <PieChart className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <div>
                    <span className="block font-display text-[11px] font-bold uppercase tracking-[0.14em] text-sky-300">
                      Rupee Allocation Policy
                    </span>
                    <h3 className="font-display text-lg sm:text-xl font-bold text-white">
                      Where Every Rupee Goes
                    </h3>
                  </div>
                </div>

                {/* Stacked Bar */}
                <div className="w-full h-3.5 rounded-full overflow-hidden flex bg-navy-950 mb-6 border border-white/15">
                  <div className="h-full bg-sky-400" style={{ width: "85%" }} title="85% Programmes" />
                  <div className="h-full bg-sky-200/80" style={{ width: "10%" }} title="10% Operations" />
                  <div className="h-full bg-white/40" style={{ width: "5%" }} title="5% Admin" />
                </div>

                {/* Segments List */}
                <div className="space-y-3.5 mb-6">
                  {MONEY_USAGE_SEGMENTS.map((seg, idx) => (
                    <div
                      key={seg.name}
                      className="flex items-start justify-between gap-3 p-3.5 rounded-xl bg-white/8 border border-white/12"
                    >
                      <div className="flex items-start gap-2.5">
                        <span
                          className={`w-3 h-3 rounded-full mt-1 shrink-0 ${
                            idx === 0
                              ? "bg-sky-400"
                              : idx === 1
                              ? "bg-sky-200"
                              : "bg-white/50"
                          }`}
                          aria-hidden="true"
                        />
                        <span className="text-xs sm:text-[13px] text-sky-100 leading-snug">
                          {seg.name}
                        </span>
                      </div>
                      <span className="font-mono text-base font-bold text-white shrink-0">
                        {seg.share}%
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="pt-4 border-t border-white/15 space-y-3">
                <p className="text-xs text-sky-200/85 flex items-center gap-1.5">
                  <ShieldCheck className="w-4 h-4 text-sky-300 shrink-0" aria-hidden="true" />
                  100% of Zakat goes solely to Zakat-eligible recipients.
                </p>
                <Link
                  href="/transparency"
                  className="w-full inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-[5px] bg-white text-navy-900 hover:bg-sky-50 font-display font-bold text-xs sm:text-sm transition-colors"
                >
                  Open Full Transparency Portal
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

export function ImpactStats() {
  return (
    <ErrorBoundary fallback={null}>
      <ImpactStatsContent />
    </ErrorBoundary>
  );
}
