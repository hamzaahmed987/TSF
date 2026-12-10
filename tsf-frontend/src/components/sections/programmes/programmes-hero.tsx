"use client";

import * as React from "react";
import Link from "next/link";
import {
  ArrowRight,
  Utensils,
  Package,
  GraduationCap,
  Briefcase,
  ChevronRight,
  Heart,
  ClipboardList,
} from "lucide-react";
import { ErrorBoundary } from "@/components/ui/error-boundary";
import { SmartImage } from "@/components/ui/smart-image";
import { LANDING_IMAGES } from "@/lib/landing-images";

const PATHWAY_STAGES = [
  {
    id: "dastarkhwan",
    stage: "Stage 01",
    name: "Dastarkhwan",
    tagline: "Hot daily meals with dignity",
    cost: "Rs 200 / meal",
    icon: Utensils,
    href: "/programmes/dastarkhwan",
  },
  {
    id: "ration",
    stage: "Stage 02",
    name: "Monthly Ration",
    tagline: "30-day verified family groceries",
    cost: "Rs 9,000 / month",
    icon: Package,
    href: "/programmes/ration",
  },
  {
    id: "taleem",
    stage: "Stage 03",
    name: "Taleem Fees",
    tagline: "Paid directly to institutions",
    cost: "Direct challan",
    icon: GraduationCap,
    href: "/programmes/taleem",
  },
  {
    id: "hunar",
    stage: "Stage 04",
    name: "Hunar Skills",
    tagline: "3-month course + toolkit to earn",
    cost: "Rs 5,000 / course",
    icon: Briefcase,
    href: "/programmes/hunar",
  },
] as const;

function ProgrammesHeroContent() {
  return (
    <div className="relative bg-white">
      {/* Full-Bleed Documentary Page Hero */}
      <section
        className="relative overflow-hidden bg-navy-900 pt-12 pb-36 sm:pt-16 sm:pb-40 lg:pt-20 lg:pb-44"
        aria-labelledby="programmes-hero-heading"
      >
        <div className="absolute inset-0 z-0" aria-hidden="true">
          <SmartImage
            src={LANDING_IMAGES.heroBanner}
            fallbackSrc="/images/hero/DASTARKHWAAN.jpg"
            alt="Tarannum Saeed Foundation welfare programmes across Karachi"
            loading="eager"
            className="w-full h-full object-cover object-center scale-[1.02]"
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(180deg, rgba(6, 26, 46, 0.88) 0%, rgba(10, 37, 64, 0.85) 55%, rgba(6, 26, 46, 0.94) 100%)",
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
            <span className="text-white font-semibold">Our Programmes</span>
          </nav>

          {/* Kicker Pill */}
          <div>
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-sky-300/30 text-sky-200 font-display text-[11px] sm:text-xs font-semibold uppercase tracking-[0.15em]">
              Four Connected Pillars &bull; One Dignity Pathway
            </span>
          </div>

          {/* Display Title */}
          <h1
            id="programmes-hero-heading"
            className="font-display text-3xl sm:text-5xl lg:text-[48px] font-extrabold text-white leading-[1.14] tracking-tight"
          >
            From Urgent Hunger to{" "}
            <span className="text-sky-300">Independent Earning</span>
          </h1>

          {/* Subtitle */}
          <p className="text-sm sm:text-base lg:text-[17px] text-sky-100/90 max-w-2xl mx-auto leading-relaxed">
            Every TSF programme connects to the next — feeding a family today,
            stabilizing their kitchen monthly, paying university fees directly,
            and teaching skills that create lasting income in Karachi.
          </p>

          {/* Dual CTAs */}
          <div className="flex flex-wrap items-center justify-center gap-3.5 pt-2">
            <Link
              href="/donate"
              className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-[6px] bg-sky-500 hover:bg-sky-400 text-white font-display font-bold text-sm sm:text-base shadow-lg shadow-sky-500/25 transition-all duration-300 hover:-translate-y-0.5 group"
            >
              <Heart className="w-4 h-4 fill-white/30" aria-hidden="true" />
              Donate to a Programme
              <ArrowRight
                className="w-4 h-4 transition-transform group-hover:translate-x-1"
                aria-hidden="true"
              />
            </Link>
            <Link
              href="/apply"
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-[6px] bg-white/10 hover:bg-white/20 text-white border border-white/30 backdrop-blur-sm font-display font-semibold text-sm sm:text-base transition-all duration-300 hover:-translate-y-0.5"
            >
              <ClipboardList className="w-4 h-4 text-sky-300" aria-hidden="true" />
              Apply for Help
            </Link>
          </div>
        </div>
      </section>

      {/* Overlapping Floating 4-Stage Pathway Strip (JDC Signature Negative-Margin Bridge) */}
      <div className="relative z-20 max-w-[1170px] mx-auto px-4 pb-8">
        <div
          className="bg-white rounded-[18px] border border-navy-100/90 p-4 sm:p-5"
          style={{
            marginTop: "-88px",
            boxShadow:
              "0 12px 36px -6px rgba(10, 37, 64, 0.22), 0 4px 12px -2px rgba(10, 37, 64, 0.1)",
          }}
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {PATHWAY_STAGES.map((item) => {
              const Icon = item.icon;
              return (
                <Link
                  key={item.id}
                  href={item.href}
                  className="group flex items-center gap-3.5 p-3.5 rounded-xl bg-surface hover:bg-navy-900 border border-gray-200/80 hover:border-navy-900 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-md"
                >
                  <div className="w-11 h-11 rounded-full bg-navy-900 group-hover:bg-sky-500 text-white flex items-center justify-center shrink-0 shadow-xs transition-colors">
                    <Icon className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-display text-[10px] font-bold uppercase tracking-widest text-sky-600 group-hover:text-sky-300 transition-colors">
                        {item.stage}
                      </span>
                      <span className="font-mono text-[11px] font-bold text-navy-700 group-hover:text-sky-200 transition-colors">
                        {item.cost}
                      </span>
                    </div>
                    <p className="font-display font-bold text-sm text-navy-900 group-hover:text-white truncate transition-colors">
                      {item.name}
                    </p>
                    <p className="text-[11.5px] text-gray-500 group-hover:text-sky-100/80 truncate transition-colors">
                      {item.tagline}
                    </p>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}

export function ProgrammesHero() {
  return (
    <ErrorBoundary fallback={null}>
      <ProgrammesHeroContent />
    </ErrorBoundary>
  );
}
