"use client";

import * as React from "react";
import Link from "next/link";
import {
  ChevronRight,
  Heart,
  ShieldCheck,
  Minus,
  Plus,
  ArrowRight,
  Users,
  CalendarCheck2,
} from "lucide-react";
import { ErrorBoundary } from "@/components/ui/error-boundary";
import { SmartImage } from "@/components/ui/smart-image";
import { LANDING_IMAGES } from "@/lib/landing-images";
import { cn } from "@/lib/utils";

const FAMILY_MONTHLY_RATE = 9000;

const DURATION_OPTIONS = [
  { label: "1 Month", months: 1 },
  { label: "3 Months", months: 3 },
  { label: "6 Months", months: 6 },
  { label: "1 Year", months: 12 },
] as const;

interface SponsorHeroProps {
  onQuickSelect?: (families: number, months: number, fundType: string) => void;
}

function SponsorHeroContent({ onQuickSelect }: SponsorHeroProps) {
  const [families, setFamilies] = React.useState(1);
  const [months, setMonths] = React.useState(1);
  const [fundType, setFundType] = React.useState<"zakat" | "sadqa" | "general">("zakat");

  const totalPkr = families * months * FAMILY_MONTHLY_RATE;

  const handleQuickProceed = () => {
    onQuickSelect?.(families, months, fundType);
    const target = document.getElementById("sponsor-packages");
    target?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="relative bg-white">
      {/* Full-Bleed Documentary Sponsor Hero */}
      <section
        className="relative overflow-hidden bg-navy-900 pt-12 pb-40 sm:pt-16 sm:pb-44 lg:pt-20 lg:pb-48"
        aria-labelledby="sponsor-hero-heading"
      >
        <div className="absolute inset-0 z-0" aria-hidden="true">
          <SmartImage
            src={LANDING_IMAGES.impactRation}
            fallbackSrc="/images/hero/DASTARKHWAAN.jpg"
            alt="Tarannum Saeed Foundation Monthly Family Ration Sponsorship in Karachi"
            loading="eager"
            className="w-full h-full object-cover object-center scale-[1.02]"
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(180deg, rgba(6, 26, 46, 0.9) 0%, rgba(10, 37, 64, 0.87) 55%, rgba(6, 26, 46, 0.95) 100%)",
            }}
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                "radial-gradient(ellipse at 50% 30%, rgba(74, 147, 199, 0.2) 0%, transparent 65%)",
            }}
          />
        </div>

        <div className="relative z-10 max-w-[940px] mx-auto px-4 text-center space-y-5 animate-slide-up">
          {/* Breadcrumb */}
          <nav
            aria-label="Breadcrumb"
            className="inline-flex items-center gap-1.5 text-xs font-display font-medium text-sky-200/85"
          >
            <Link href="/" className="hover:text-white transition-colors">
              Home
            </Link>
            <ChevronRight className="w-3.5 h-3.5 text-sky-400" aria-hidden="true" />
            <span className="text-white font-semibold">Sponsor a Family</span>
          </nav>

          {/* Kicker */}
          <div>
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-sky-300/30 text-sky-200 font-display text-[11px] sm:text-xs font-semibold uppercase tracking-[0.14em]">
              <Heart className="w-3.5 h-3.5 text-sky-300 fill-sky-300/30" aria-hidden="true" />
              Family Kafaalat &amp; Monthly Adoption Programme
            </span>
          </div>

          {/* Headline */}
          <h1
            id="sponsor-hero-heading"
            className="font-display text-3xl sm:text-5xl lg:text-[48px] font-extrabold text-white leading-[1.14] tracking-tight"
          >
            Adopt a Karachi Family.{" "}
            <span className="text-sky-300">Deliver Dignity Every Month.</span>
          </h1>

          {/* Subtitle */}
          <p className="text-sm sm:text-base lg:text-[17px] text-sky-100/90 max-w-2xl mx-auto leading-relaxed">
            For <strong className="text-white font-mono">Rs 9,000 / month</strong>,
            provide a field-verified household of six with complete monthly
            groceries — delivered discreetly to their doorstep with monthly
            WhatsApp photo proof and zero shaming lines.
          </p>

          {/* Trust Micro-Badges */}
          <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 pt-1 text-xs font-medium text-sky-200">
            <span className="inline-flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4 text-sky-300" aria-hidden="true" />
              100% Zakat-Eligible Households
            </span>
            <span className="inline-flex items-center gap-1.5">
              <CalendarCheck2 className="w-4 h-4 text-sky-300" aria-hidden="true" />
              Monthly WhatsApp Proof Photo
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Users className="w-4 h-4 text-sky-300" aria-hidden="true" />
              18 Active Karachi Families Supported
            </span>
          </div>
        </div>
      </section>

      {/* Saylani + JDC Fusion: Overlapping Interactive Quick-Sponsor Bar */}
      <div className="relative z-20 max-w-[1140px] mx-auto px-4 pb-10">
        <div
          className="bg-white rounded-[20px] border border-navy-100/90 p-5 sm:p-7"
          style={{
            marginTop: "-104px",
            boxShadow:
              "0 14px 40px -6px rgba(10, 37, 64, 0.26), 0 4px 12px -2px rgba(10, 37, 64, 0.12)",
          }}
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center">
            {/* 1. Family Count Stepper (3 cols) */}
            <div className="lg:col-span-3">
              <span className="block font-display text-[11px] font-bold uppercase tracking-wider text-gray-500 mb-2">
                Number of Families
              </span>
              <div className="flex items-center justify-between h-12 px-2 rounded-lg bg-surface border border-gray-200">
                <button
                  type="button"
                  onClick={() => setFamilies((f) => Math.max(1, f - 1))}
                  aria-label="Decrease number of families"
                  className="w-8 h-8 rounded-md bg-white border border-gray-200 text-navy-900 hover:bg-navy-900 hover:text-white flex items-center justify-center transition-colors cursor-pointer"
                >
                  <Minus className="w-4 h-4" />
                </button>
                <div className="text-center">
                  <span className="font-mono text-lg font-bold text-navy-900">
                    {families}
                  </span>
                  <span className="ml-1.5 font-display text-xs font-semibold text-gray-600">
                    {families === 1 ? "Family" : "Families"}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => setFamilies((f) => Math.min(20, f + 1))}
                  aria-label="Increase number of families"
                  className="w-8 h-8 rounded-md bg-white border border-gray-200 text-navy-900 hover:bg-navy-900 hover:text-white flex items-center justify-center transition-colors cursor-pointer"
                >
                  <Plus className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* 2. Duration Selector (4 cols) */}
            <div className="lg:col-span-4">
              <span className="block font-display text-[11px] font-bold uppercase tracking-wider text-gray-500 mb-2">
                Sponsorship Duration
              </span>
              <div className="grid grid-cols-4 gap-1.5">
                {DURATION_OPTIONS.map((opt) => {
                  const active = months === opt.months;
                  return (
                    <button
                      key={opt.label}
                      type="button"
                      onClick={() => setMonths(opt.months)}
                      className={cn(
                        "h-12 rounded-lg font-display text-xs font-bold border transition-all cursor-pointer",
                        active
                          ? "bg-navy-900 text-white border-navy-900 shadow-xs"
                          : "bg-surface text-navy-800 border-gray-200 hover:border-sky-400 hover:bg-sky-50"
                      )}
                    >
                      {opt.label}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* 3. Fund Type (2 cols) */}
            <div className="lg:col-span-2">
              <span className="block font-display text-[11px] font-bold uppercase tracking-wider text-gray-500 mb-2">
                Fund Type
              </span>
              <div className="grid grid-cols-3 lg:grid-cols-1 gap-1.5">
                <select
                  aria-label="Select fund classification"
                  value={fundType}
                  onChange={(e) =>
                    setFundType(e.target.value as "zakat" | "sadqa" | "general")
                  }
                  className="col-span-3 h-12 px-3 rounded-lg bg-surface border border-gray-200 font-display text-xs sm:text-sm font-bold text-navy-900 focus:outline-none focus:border-sky-500"
                >
                  <option value="zakat">Zakat (Separate)</option>
                  <option value="sadqa">Sadqa</option>
                  <option value="general">General Fund</option>
                </select>
              </div>
            </div>

            {/* 4. Live Total + Action CTA (3 cols) */}
            <div className="lg:col-span-3 flex flex-col justify-end">
              <div className="flex items-baseline justify-between mb-1.5">
                <span className="font-display text-[11px] font-bold uppercase tracking-wider text-sky-700">
                  Estimated Total
                </span>
                <span className="font-mono text-lg font-extrabold text-navy-900">
                  Rs {totalPkr.toLocaleString()}
                </span>
              </div>
              <button
                type="button"
                onClick={handleQuickProceed}
                className="w-full h-12 inline-flex items-center justify-center gap-2 px-5 rounded-lg bg-sky-500 hover:bg-navy-900 text-white font-display font-bold text-sm shadow-md transition-all duration-300 cursor-pointer group"
              >
                Add to Sponsorship
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export function SponsorHero(props: SponsorHeroProps) {
  return (
    <ErrorBoundary fallback={null}>
      <SponsorHeroContent {...props} />
    </ErrorBoundary>
  );
}
