"use client";

import * as React from "react";
import Link from "next/link";
import { ArrowRight, ShieldCheck } from "lucide-react";
import { ErrorBoundary } from "@/components/ui/error-boundary";
import { Reveal } from "@/components/ui/reveal";
import { TypewriterText } from "@/components/ui/typewriter-text";
import { SmartImage } from "@/components/ui/smart-image";
import { LANDING_IMAGES } from "@/lib/landing-images";

const DELIVERING_WORDS = [
  "Hot Daily Meals",
  "Monthly Ration Bags",
  "Direct University Fees",
  "Job-Ready Skills",
  "100% Tracked Proof",
];

function AboutMissionBandContent() {
  return (
    <section
      className="relative overflow-hidden py-14 lg:py-24 flex items-center bg-navy-900"
      aria-labelledby="about-mission-heading"
    >
      {/* Full-bleed documentary background photo */}
      <div className="absolute inset-0 z-0" aria-hidden="true">
        <SmartImage
          src={LANDING_IMAGES.aboutMissionBg}
          fallbackSrc="/images/hero/DASTARKHWAAN.jpg"
          alt="Tarannum Saeed Foundation serving communities across Karachi"
          className="w-full h-full object-cover object-top"
        />
        {/* Signature JDC-style diagonal photo overlay translated to TSF Navy-to-Sky */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(100deg, rgba(6, 24, 43, 0.94) 0%, rgba(10, 37, 64, 0.9) 54%, rgba(36, 104, 171, 0.78) 100%)",
          }}
        />
      </div>

      {/* Centered 2-Column Split with Crisp Vertical White Divider */}
      <div className="relative z-10 w-full max-w-[1200px] mx-auto px-4 sm:px-6">
        <div className="grid lg:grid-cols-12 items-center gap-10 lg:gap-0">
          {/* Left Column (right-aligned on desktop with 1px white right border like JDC) */}
          <Reveal
            variant="fade-left"
            className="lg:col-span-5 lg:pr-12 xl:pr-14 lg:border-r lg:border-white/25 flex flex-col items-center text-center lg:items-end lg:text-right"
          >
            {/* Circular Documentary Portrait */}
            <div className="w-28 h-28 sm:w-36 sm:h-36 lg:w-[172px] lg:h-[172px] rounded-full overflow-hidden border-[3px] border-white/90 ring-4 ring-white/15 shadow-xl mb-5 bg-navy-800 shrink-0">
              <SmartImage
                src={LANDING_IMAGES.aboutCircle}
                fallbackSrc="/images/programmes/ration.jpg"
                alt="Tarannum Saeed Foundation ration and community care in Karachi"
                className="w-full h-full object-cover"
              />
            </div>

            <h2
              id="about-mission-heading"
              className="font-display text-2xl sm:text-[35px] font-bold text-white leading-tight mb-3 sm:mb-4"
            >
              Dignity Is Our Main Goal
            </h2>

            <p className="text-sm sm:text-base text-sky-100/90 leading-relaxed max-w-md">
              We believe helping a neighbor should never strip away their
              self-respect. From a warm meal today to a college degree and a
              steady monthly income tomorrow, every step is built on human
              dignity.
            </p>
          </Reveal>

          {/* Right Column */}
          <Reveal
            variant="fade-right"
            delay={120}
            className="lg:col-span-7 lg:pl-12 xl:pl-14 space-y-5 text-center lg:text-left"
          >
            <p className="font-display text-xs sm:text-sm font-semibold uppercase tracking-[0.16em] text-sky-300">
              About Tarannum Saeed Foundation (Trust)
            </p>

            <h3 className="font-display text-2xl sm:text-[30px] font-normal text-white leading-snug">
              Charity Efforts Built for{" "}
              <span className="font-bold text-sky-200">Lasting Self-Reliance</span>
            </h3>

            <p className="text-sm sm:text-base text-white/85 leading-relaxed max-w-2xl mx-auto lg:mx-0">
              Founded in Karachi by Najam Saeed, Tarannum Saeed Foundation is a
              structured dignity-to-earning trust operating four connected
              programmes — <strong className="text-white">Dastarkhwan</strong>,{" "}
              <strong className="text-white">Ration</strong>,{" "}
              <strong className="text-white">Taleem</strong>, and{" "}
              <strong className="text-white">Hunar</strong>. Every donation is
              assigned a trackable Donation ID, university fees are wired
              directly to institutions with published challans, and Zakat funds
              stay in a strictly separate Shariah-compliant ledger.
            </p>

            {/* JDC-Signature Dynamic Typewriter Line */}
            <div className="pt-2">
              <p className="font-display text-lg sm:text-2xl text-white font-medium min-h-[36px]">
                We Are Delivering{" "}
                <TypewriterText
                  phrases={DELIVERING_WORDS}
                  className="font-bold text-sky-300"
                  cursorClassName="bg-sky-300"
                />
              </p>
            </div>

            {/* Secondary Trust Actions */}
            <div className="pt-3 flex flex-wrap items-center justify-center lg:justify-start gap-3.5">
              <Link
                href="/about"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-white text-navy-900 hover:bg-sky-50 font-display font-semibold text-sm shadow-md transition-all duration-200 hover:-translate-y-0.5 group"
              >
                Read Our Story
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </Link>
              <Link
                href="/transparency"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-lg border border-white/30 text-white hover:bg-white/10 font-display font-semibold text-sm transition-all"
              >
                <ShieldCheck className="w-4 h-4 text-sky-300" />
                Public Transparency Ledger
              </Link>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

export function AboutMissionBand() {
  return (
    <ErrorBoundary fallback={null}>
      <AboutMissionBandContent />
    </ErrorBoundary>
  );
}