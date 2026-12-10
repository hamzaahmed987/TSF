"use client";

import * as React from "react";
import Link from "next/link";
import {
  ChevronRight,
  Heart,
  ShieldCheck,
  Award,
  Users,
  Utensils,
  Package,
  GraduationCap,
  Briefcase,
  ArrowRight,
  MapPin,
} from "lucide-react";
import { PROGRAMMES } from "@/lib/constants";
import { LANDING_IMAGES } from "@/lib/landing-images";
import { ErrorBoundary } from "@/components/ui/error-boundary";
import { SmartImage } from "@/components/ui/smart-image";

const PROGRAMME_DETAILS: Record<
  string,
  {
    stage: string;
    icon: React.ElementType;
    image: string;
    longDescription: string;
    costNote: string;
    locationLabel: string;
  }
> = {
  dastarkhwan: {
    stage: "Stage 01 • Food Security",
    icon: Utensils,
    image: LANDING_IMAGES.impactMeals,
    longDescription:
      "Free daily cooked meals served with dignity at TSF community kitchens across Karachi. Every batch is freshly prepared under hygienic conditions, logged with photo and timestamp, and served without lines that shame anyone.",
    costNote: "Rs 200 funds one complete nutritious hot meal",
    locationLabel: "Lyari & Korangi Kitchens, Karachi",
  },
  ration: {
    stage: "Stage 02 • Family Support",
    icon: Package,
    image: LANDING_IMAGES.impactRation,
    longDescription:
      "Monthly ration bags delivered directly to doorsteps of field-verified families — covering flour, basmati rice, lentils, cooking oil, sugar, and tea for 30 days. Families are re-verified every 6 months with complete privacy and dignity.",
    costNote: "Rs 9,000 sponsors a full month of groceries for a family of 6",
    locationLabel: "Verified Households Across Karachi",
  },
  taleem: {
    stage: "Stage 03 • Direct Education",
    icon: GraduationCap,
    image: LANDING_IMAGES.impactTaleem,
    longDescription:
      "College and university semester fees paid directly to educational institutions via bank transfer — never cash to intermediaries. Official bank challans and paid receipts are published transparently so donors can verify every rupee.",
    costNote: "Direct institution bank transfer — official fee challan published",
    locationLabel: "Partner Colleges & Universities, Karachi",
  },
  hunar: {
    stage: "Stage 04 • Skills & Earning",
    icon: Briefcase,
    image: LANDING_IMAGES.impactHunar,
    longDescription:
      "Free 3-month vocational courses in tailoring, IT, beauty, and culinary skills taught by certified trainers. Graduates receive a complete startup toolkit and 3 months of market-linkage support until they earn a steady monthly income.",
    costNote: "Rs 5,000 funds a training share; Rs 43,000 sponsors a full graduate + toolkit",
    locationLabel: "Korangi & Central Training Centers, Karachi",
  },
};

function ProgrammeHeroContent({ programmeId }: { programmeId: string }) {
  const programme = PROGRAMMES.find((p) => p.id === programmeId);
  const meta = PROGRAMME_DETAILS[programmeId];

  if (!programme || !meta) {
    return (
      <section className="bg-navy-900 py-24 text-center text-white">
        <div className="max-w-[720px] mx-auto px-4 space-y-4">
          <h1 className="font-display text-3xl font-bold">Programme Not Found</h1>
          <p className="text-sky-200">
            The programme you are looking for does not exist or may have moved.
          </p>
          <Link
            href="/programmes"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-[5px] bg-sky-500 hover:bg-sky-400 text-white font-display font-semibold text-sm transition-colors"
          >
            Back to All Programmes
          </Link>
        </div>
      </section>
    );
  }

  const Icon = meta.icon;

  return (
    <section
      className="relative overflow-hidden bg-navy-900 pt-12 pb-16 lg:pt-16 lg:pb-20"
      aria-labelledby="programme-detail-hero-heading"
    >
      {/* Subtle Documentary Photo Scrim */}
      <div className="absolute inset-0 z-0" aria-hidden="true">
        <SmartImage
          src={meta.image}
          fallbackSrc="/images/hero/DASTARKHWAAN.jpg"
          alt=""
          loading="eager"
          className="w-full h-full object-cover opacity-20 blur-[2px] scale-105"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(105deg, rgba(6, 26, 46, 0.96) 0%, rgba(10, 37, 64, 0.92) 55%, rgba(27, 58, 95, 0.85) 100%)",
          }}
        />
      </div>

      <div className="relative z-10 max-w-[1170px] mx-auto px-4">
        {/* Breadcrumb */}
        <nav
          aria-label="Breadcrumb"
          className="flex items-center gap-1.5 text-xs font-display font-medium text-sky-200/85 mb-8"
        >
          <Link href="/" className="hover:text-white transition-colors">
            Home
          </Link>
          <ChevronRight className="w-3.5 h-3.5 text-sky-400" aria-hidden="true" />
          <Link href="/programmes" className="hover:text-white transition-colors">
            Programmes
          </Link>
          <ChevronRight className="w-3.5 h-3.5 text-sky-400" aria-hidden="true" />
          <span className="text-white font-semibold">{programme.name}</span>
        </nav>

        <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Content (7 cols) */}
          <div className="lg:col-span-7 space-y-5 animate-slide-up">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 border border-sky-300/30 text-sky-200 font-display text-xs font-semibold uppercase tracking-[0.14em]">
              <Icon className="w-3.5 h-3.5 text-sky-300" aria-hidden="true" />
              {meta.stage}
            </div>

            <h1
              id="programme-detail-hero-heading"
              className="font-display text-3xl sm:text-4xl lg:text-[44px] font-extrabold text-white leading-[1.14] tracking-tight"
            >
              {programme.name}
            </h1>

            <p className="text-sm sm:text-base lg:text-[17px] text-sky-100/90 leading-relaxed max-w-2xl">
              {meta.longDescription}
            </p>

            {/* Unit Cost Highlight Box */}
            <div className="inline-flex flex-wrap items-center gap-4 px-5 py-3.5 rounded-xl bg-white/10 border border-white/15 backdrop-blur-xs">
              <div>
                <span className="block font-display text-[10.5px] font-bold uppercase tracking-wider text-sky-300">
                  Contribution Benchmark
                </span>
                <span className="font-mono text-lg sm:text-xl font-bold text-white">
                  {programme.costPerUnit > 0
                    ? `Rs ${programme.costPerUnit.toLocaleString()} / ${programme.unitLabel}`
                    : "Direct Institution Fee"}
                </span>
              </div>
              <span className="hidden sm:inline-block h-8 w-px bg-white/20" aria-hidden="true" />
              <p className="text-xs text-sky-100/85 max-w-[260px]">{meta.costNote}</p>
            </div>

            {/* CTAs */}
            <div className="flex flex-wrap items-center gap-3.5 pt-2">
              <Link
                href={`/donate?cause=${programme.id}`}
                className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-[6px] bg-sky-500 hover:bg-sky-400 text-white font-display font-bold text-sm sm:text-base shadow-lg shadow-sky-500/25 transition-all hover:-translate-y-0.5 group"
              >
                <Heart className="w-4 h-4 fill-white/30" aria-hidden="true" />
                Donate to {programme.shortName}
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </Link>
              <Link
                href="/track"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-[6px] bg-white/10 hover:bg-white/20 text-white border border-white/30 font-display font-semibold text-sm sm:text-base transition-all"
              >
                <ShieldCheck className="w-4 h-4 text-sky-300" aria-hidden="true" />
                Track Proof
              </Link>
            </div>

            {/* Trust Micro-Bar */}
            <div className="flex flex-wrap items-center gap-5 pt-4 border-t border-white/15 text-xs font-medium text-sky-200">
              <span className="inline-flex items-center gap-1.5">
                <ShieldCheck className="w-3.5 h-3.5 text-sky-300" />
                100% Transparent
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Award className="w-3.5 h-3.5 text-sky-300" />
                Verified Field Proof
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Users className="w-3.5 h-3.5 text-sky-300" />
                Dignity First
              </span>
            </div>
          </div>

          {/* Right Documentary Photo Card (5 cols) */}
          <div className="lg:col-span-5 animate-slide-up" style={{ animationDelay: "140ms" }}>
            <div className="relative rounded-2xl overflow-hidden border-2 border-white/20 shadow-2xl bg-navy-800 aspect-[4/3] group">
              <SmartImage
                src={meta.image}
                fallbackSrc="/images/hero/DASTARKHWAAN.jpg"
                alt={programme.name}
                loading="eager"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-navy-950/85 via-transparent to-transparent"
              />
              <div className="absolute bottom-4 left-4 right-4 bg-white/95 backdrop-blur-sm rounded-xl px-4 py-3 shadow-lg">
                <p className="font-display text-sm font-bold text-navy-900">
                  {programme.name}
                </p>
                <p className="text-xs text-gray-600 inline-flex items-center gap-1 mt-0.5">
                  <MapPin className="w-3.5 h-3.5 text-sky-600 shrink-0" aria-hidden="true" />
                  {meta.locationLabel}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function ProgrammeHero({ programmeId }: { programmeId: string }) {
  return (
    <ErrorBoundary fallback={null}>
      <ProgrammeHeroContent programmeId={programmeId} />
    </ErrorBoundary>
  );
}
