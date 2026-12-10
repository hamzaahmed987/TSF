"use client";

import * as React from "react";
import { IMPACT_STATS } from "@/lib/constants";
import { ErrorBoundary } from "@/components/ui/error-boundary";
import { cn } from "@/lib/utils";

interface ImpactStat {
  key: string;
  label: string;
  value: string | number;
  period: string;
  icon?: React.ReactNode;
}

const STAT_ICONS: Record<string, React.ReactNode> = {
  meals: <span role="img" aria-label="meal" className="text-3xl">🍲</span>,
  rationBags: <span role="img" aria-label="ration" className="text-3xl">🛍️</span>,
  feesPaid: <span role="img" aria-label="education" className="text-3xl">🎓</span>,
  hunarStudents: <span role="img" aria-label="skills" className="text-3xl">💼</span>,
};

function ImpactStripContent() {
  const stats: ImpactStat[] = IMPACT_STATS.map((s) => ({
    key: s.key,
    label: s.label,
    value: s.value,
    period: s.period,
    icon: STAT_ICONS[s.key],
  }));

  const latestPeriod = stats[0]?.period ?? "Dec 2026";

  return (
    <section className="relative bg-navy-900 overflow-hidden" aria-labelledby="impact-heading">
      {/* Decorative elements */}
      <div className="absolute inset-0" aria-hidden="true">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-sky-500/10 rounded-full blur-3xl animate-pulse-slow" />
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-navy-600/20 rounded-full blur-3xl animate-pulse-slow" style={{ animationDelay: "3s" }} />
      </div>

      <div className="relative z-10 container-trust mx-auto px-4 py-12 lg:py-16 xl:py-20">
        {/* Section Header */}
        <div className="text-center mb-10 lg:mb-14 animate-fade-in">
          <span className="badge-trust-inverse mb-4 inline-block px-4 py-2">
            Our Impact This Month
          </span>
          <h2 id="impact-heading" className="heading-1 text-white font-black tracking-tight mb-4">
            Real numbers, real impact
          </h2>
          <p className="body-lg text-sky-300 max-w-2xl mx-auto">
            Every number represents a real person, a real family,
            a real life changed. Updated weekly from our field operations.
          </p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {stats.map((stat, index) => (
            <div
              key={stat.key}
              className={cn(
                "text-center p-6 rounded-2xl border border-navy-600/40 bg-navy-800/30 backdrop-blur-sm transition-all",
                "animate-slide-up",
                { style: { animationDelay: `${index * 150}ms` } }
              )}
            >
              {/* Icon */}
              <div className="w-14 h-14 rounded-xl bg-sky-500/20 flex items-center justify-center mx-auto mb-4 border border-sky-500/30">
                {stat.icon}
              </div>

              {/* Number */}
              <div className="text-3xl lg:text-4xl font-black text-white mb-1 font-mono">
                {typeof stat.value === "number" ? stat.value.toLocaleString() : stat.value}
              </div>

              {/* Label */}
              <div className="text-sm font-bold text-sky-300/80">
                {stat.label}
              </div>
            </div>
          ))}
        </div>

        {/* Updated Date */}
        <div className="text-center mt-10 lg:mt-12 animate-fade-in" style={{ animationDelay: "800ms" }}>
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-navy-800/50 border border-navy-600/50">
            <span className="w-2 h-2 rounded-full bg-sky-500 animate-pulse" aria-hidden="true" />
            <span className="text-sm font-bold text-sky-300">
              Last updated: {latestPeriod}
            </span>
          </div>
        </div>

        {/* CTA to Impact Page */}
        <div className="text-center mt-10 lg:mt-12 animate-slide-up" style={{ animationDelay: "1000ms" }}>
          <a
            href="/impact"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full border-2 border-sky-500 text-sky-500 font-bold hover:bg-sky-500 hover:text-white transition-colors"
          >
            View Full Impact Dashboard
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </a>
        </div>
      </div>
    </section>
  );
}

export function ImpactStrip() {
  return (
    <ErrorBoundary
      fallback={
        <section className="py-12 lg:py-16 bg-navy-900" role="region" aria-label="Impact section">
          <div className="container-trust mx-auto px-4 text-center animate-pulse space-y-6">
            <div className="h-6 w-48 bg-navy-700 rounded mx-auto" />
            <div className="h-8 w-72 bg-navy-700 rounded mx-auto mt-3" />
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 animate-pulse">
              {Array.from({ length: 4 }).map((_, i) => (
                <div key={i} className="text-center flex flex-col items-center gap-3 p-4">
                  <div className="w-16 h-16 rounded-2xl bg-navy-700 flex items-center justify-center" />
                  <div className="h-10 w-24 bg-navy-700 rounded" />
                  <div className="h-4 w-20 bg-navy-700 rounded mx-auto" />
                </div>
              ))}
            </div>
          </div>
        </section>
      }
    >
      <ImpactStripContent />
    </ErrorBoundary>
  );
}
