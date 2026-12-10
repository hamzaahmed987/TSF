"use client";

import * as React from "react";
import Link from "next/link";
import {
  ChevronRight,
  Utensils,
  Package,
  GraduationCap,
  Briefcase,
  TrendingUp,
  SearchCheck,
  ShieldCheck,
  CalendarCheck2,
} from "lucide-react";
import { ErrorBoundary } from "@/components/ui/error-boundary";
import { SmartImage } from "@/components/ui/smart-image";
import { CountUp } from "@/components/ui/count-up";
import { LANDING_IMAGES } from "@/lib/landing-images";

const HERO_KPIS = [
  { label: "Meals Served", value: 312, icon: Utensils, href: "/programmes/dastarkhwan" },
  { label: "Ration Bags", value: 18, icon: Package, href: "/programmes/ration" },
  { label: "Fees Paid", value: 6, icon: GraduationCap, href: "/programmes/taleem" },
  { label: "Hunar Trainees", value: 22, icon: Briefcase, href: "/programmes/hunar" },
  { label: "Graduates Earning", value: 14, icon: TrendingUp, href: "#graduate-tracker" },
] as const;

function ImpactHeroContent() {
  return (
    <div className="relative bg-white">
      {/* Full-Bleed Documentary Impact Hero */}
      <section
        className="relative overflow-hidden bg-navy-900 pt-12 pb-36 sm:pt-16 sm:pb-40 lg:pt-20 lg:pb-44"
        aria-labelledby="impact-hero-heading"
      >
        <div className="absolute inset-0 z-0" aria-hidden="true">
          <SmartImage
            src={LANDING_IMAGES.heroBanner}
            fallbackSrc="/images/hero/DASTARKHWAAN.jpg"
            alt="Tarannum Saeed Foundation verified Karachi field impact"
            loading="eager"
            className="w-full h-full object-cover object-center scale-[1.02]"
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(180deg, rgba(6, 26, 46, 0.89) 0%, rgba(10, 37, 64, 0.86) 55%, rgba(6, 26, 46, 0.95) 100%)",
            }}
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                "radial-gradient(ellipse at 50% 30%, rgba(74, 147, 199, 0.18) 0%, transparent 65%)",
            }}
          />
        </div>

        <div className="relative z-10 max-w-[920px] mx-auto px-4 text-center space-y-5 animate-slide-up">
          {/* Breadcrumb */}
          <nav
            aria-label="Breadcrumb"
            className="inline-flex items-center gap-1.5 text-xs font-display font-medium text-sky-200/85"
          >
            <Link href="/" className="hover:text-white transition-colors">
              Home
            </Link>
            <ChevronRight className="w-3.5 h-3.5 text-sky-400" aria-hidden="true" />
            <span className="text-white font-semibold">Impact Dashboard</span>
          </nav>

          {/* Verified Date Pill */}
          <div>
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-sky-300/30 text-sky-200 font-display text-[11px] sm:text-xs font-semibold uppercase tracking-[0.14em]">
              <CalendarCheck2 className="w-3.5 h-3.5 text-sky-300" aria-hidden="true" />
              Verified Field Dashboard &bull; Updated Dec 2026
            </span>
          </div>

          {/* Display Title */}
          <h1
            id="impact-hero-heading"
            className="font-display text-3xl sm:text-5xl lg:text-[48px] font-extrabold text-white leading-[1.14] tracking-tight"
          >
            Dated, Honest,{" "}
            <span className="text-sky-300">Verifiable Numbers</span>
          </h1>

          {/* Subtitle */}
          <p className="text-sm sm:text-base lg:text-[17px] text-sky-100/90 max-w-2xl mx-auto leading-relaxed">
            Every figure on this dashboard represents a real person, a real
            household, or a real fee challan paid in Karachi — no inflated
            vanity counters, updated weekly from field logs.
          </p>

          {/* Dual CTAs */}
          <div className="flex flex-wrap items-center justify-center gap-3.5 pt-2">
            <Link
              href="/track"
              className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-[6px] bg-sky-500 hover:bg-sky-400 text-white font-display font-bold text-sm sm:text-base shadow-lg shadow-sky-500/25 transition-all duration-300 hover:-translate-y-0.5"
            >
              <SearchCheck className="w-4 h-4" aria-hidden="true" />
              Track a Donation ID
            </Link>
            <Link
              href="/transparency"
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-[6px] bg-white/10 hover:bg-white/20 text-white border border-white/30 backdrop-blur-sm font-display font-semibold text-sm sm:text-base transition-all duration-300 hover:-translate-y-0.5"
            >
              <ShieldCheck className="w-4 h-4 text-sky-300" aria-hidden="true" />
              View Public Zakat Ledger
            </Link>
          </div>
        </div>
      </section>

      {/* Overlapping Floating 5-KPI Verified Summary Bar */}
      <div className="relative z-20 max-w-[1170px] mx-auto px-4 pb-8">
        <div
          className="bg-white rounded-[18px] border border-navy-100/90 p-4 sm:p-5"
          style={{
            marginTop: "-88px",
            boxShadow:
              "0 12px 36px -6px rgba(10, 37, 64, 0.22), 0 4px 12px -2px rgba(10, 37, 64, 0.1)",
          }}
        >
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
            {HERO_KPIS.map((item) => {
              const Icon = item.icon;
              return (
                <Link
                  key={item.label}
                  href={item.href}
                  className="group flex flex-col items-center text-center p-4 rounded-xl bg-surface hover:bg-navy-900 border border-gray-200/80 hover:border-navy-900 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-md"
                >
                  <div className="w-10 h-10 rounded-full bg-navy-900 group-hover:bg-sky-500 text-sky-300 group-hover:text-white flex items-center justify-center mb-2.5 transition-colors">
                    <Icon className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <CountUp
                    target={item.value}
                    className="font-mono text-2xl sm:text-3xl font-bold text-navy-900 group-hover:text-white leading-none transition-colors"
                  />
                  <span className="mt-1.5 font-display text-xs font-semibold text-gray-600 group-hover:text-sky-200 transition-colors">
                    {item.label}
                  </span>
                </Link>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}

export function ImpactHero() {
  return (
    <ErrorBoundary fallback={null}>
      <ImpactHeroContent />
    </ErrorBoundary>
  );
}
