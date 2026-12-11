"use client";

import * as React from "react";
import Link from "next/link";
import { ArrowRight, ShieldCheck, Building2 } from "lucide-react";
import { ErrorBoundary } from "@/components/ui/error-boundary";
import { SmartImage } from "@/components/ui/smart-image";
import { LANDING_IMAGES, HERO_FULL_IMAGE_MODE } from "@/lib/landing-images";

const PAYMENT_CHANNELS = [
  "Meezan Bank (Zakat)",
  "HBL (General)",
  "Raast Instant",
  "JazzCash",
  "Easypaisa",
];

function HeroContent() {
  // Pure full-bleed custom campaign banner artwork mode (JDC-style clean banner, zero overlay text)
  if (HERO_FULL_IMAGE_MODE) {
    return (
      <section
        className="relative w-full overflow-hidden"
        style={{
          background:
            "linear-gradient(90deg, #E8F1F8 0%, #FFFFFF 50%, #FFF8DE 100%)",
        }}
        aria-labelledby="hero-title"
      >
        {/* Accessible SEO heading without adding visual overlay text over the artwork */}
        <h1 id="hero-title" className="sr-only">
          Tarannum Saeed Foundation — Feed Today. Educate Tomorrow. Build Skills That Earn for Life.
        </h1>

        <div className="relative w-full max-w-[1920px] mx-auto">
          <SmartImage
            src={LANDING_IMAGES.heroArtwork}
            fallbackSrc="/images/hero/DASTARKHWAAN.jpg"
            alt="Tarannum Saeed Foundation — Feed Today. Educate Tomorrow. Build Skills That Earn for Life."
            loading="eager"
            className="w-full h-auto block select-none"
          />

          {/* Interactive hotspot aligned precisely over the artwork's built-in DONATE NOW pill */}
          <a
            href="#quick-donate"
            aria-label="Donate Now — Scroll to Quick Donate"
            className="absolute left-[42%] right-[42%] top-[69.5%] bottom-[19%] rounded-full cursor-pointer transition-all duration-200 hover:bg-sky-400/15 hover:ring-2 hover:ring-sky-400/70 hover:scale-[1.03] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500"
          />

          {/* Subtle bottom edge feather for seamless transition into the JDC floating Quick-Donate card */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-10 bg-gradient-to-t from-white/75 to-transparent"
          />
        </div>
      </section>
    );
  }

  // Clean, spacious, high-contrast centered editorial hero designed to frame
  // seamlessly above the overlapping Quick-Donate card at 1440×900 desktop.
  return (
    <section
      className="relative overflow-hidden bg-navy-900 pt-14 pb-44 sm:pt-16 sm:pb-48 lg:pt-20 lg:pb-52"
      aria-labelledby="hero-title"
    >
      {/* Full-bleed documentary photography */}
      <div className="absolute inset-0 z-0" aria-hidden="true">
        <SmartImage
          src={LANDING_IMAGES.heroBanner}
          fallbackSrc="/images/hero/DASTARKHWAAN.jpg"
          alt="Tarannum Saeed Foundation community kitchen serving meals in Karachi"
          loading="eager"
          className="w-full h-full object-cover object-center scale-[1.02]"
        />
        {/* Rich cinematic Classic Trust Navy scrim with radial depth */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(180deg, rgba(6, 26, 46, 0.84) 0%, rgba(10, 37, 64, 0.82) 55%, rgba(6, 26, 46, 0.92) 100%)",
          }}
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse at 50% 35%, rgba(74, 147, 199, 0.16) 0%, transparent 65%)",
          }}
        />
      </div>

      {/* Centered High-Clarity Focal Stack */}
      <div className="relative z-10 max-w-[920px] mx-auto px-4 text-center">
        <div className="space-y-5 animate-slide-up">
          {/* Trust Pill */}
          <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-sky-300/30 text-sky-200 font-display text-[11px] sm:text-xs font-semibold uppercase tracking-[0.15em]">
            <span className="relative flex h-2 w-2" aria-hidden="true">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-sky-300 opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-sky-300" />
            </span>
            Karachi&apos;s Dignity-to-Earning Trust
          </div>

          {/* Crisp, Tight 2-Line Display Headline */}
          <h1
            id="hero-title"
            className="font-display text-3xl sm:text-5xl lg:text-[52px] font-extrabold text-white leading-[1.12] tracking-tight"
          >
            Feed Today.{" "}
            <span className="text-sky-300">Educate Tomorrow.</span>
            <span className="block mt-1">Build Skills That Earn for Life.</span>
          </h1>

          {/* Concise Value Proposition */}
          <p className="text-sm sm:text-base lg:text-[17px] text-sky-100/90 max-w-2xl mx-auto leading-relaxed">
            Daily Dastarkhwan meals, monthly rations, direct university fee
            payments, and Hunar skill training across Karachi — with every rupee
            tracked and verified online.
          </p>

          {/* Clean Dual CTAs */}
          <div className="flex flex-wrap items-center justify-center gap-3.5 pt-2">
            <a
              href="#quick-donate"
              className="inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-[6px] bg-sky-500 hover:bg-sky-400 text-white font-display font-bold text-sm sm:text-base tracking-wide shadow-lg shadow-sky-500/30 transition-all duration-300 hover:-translate-y-0.5 group"
            >
              Donate Now
              <ArrowRight
                className="w-4 h-4 transition-transform group-hover:translate-x-1"
                aria-hidden="true"
              />
            </a>
            <Link
              href="/track"
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-[6px] bg-white/10 hover:bg-white/20 text-white border border-white/30 backdrop-blur-sm font-display font-semibold text-sm sm:text-base transition-all duration-300 hover:-translate-y-0.5"
            >
              <ShieldCheck className="w-4 h-4 text-sky-300" aria-hidden="true" />
              Track Your Donation
            </Link>
          </div>

          {/* Calm Single-Row Verified Channels Bar (ample clearance above Quick-Donate badge) */}
          <div className="pt-6 flex flex-wrap items-center justify-center gap-2">
            <span className="inline-flex items-center gap-1.5 text-[11px] font-display font-semibold uppercase tracking-wider text-sky-200/80 mr-1">
              <Building2 className="w-3.5 h-3.5 text-sky-300" aria-hidden="true" />
              Verified Channels:
            </span>
            {PAYMENT_CHANNELS.map((channel) => (
              <span
                key={channel}
                className="px-3 py-1 rounded-full bg-white/8 border border-white/15 text-white/90 text-xs font-medium backdrop-blur-xs whitespace-nowrap"
              >
                {channel}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export function Hero() {
  return (
    <ErrorBoundary
      fallback={
        <section className="py-20 bg-navy-900" aria-label="Hero section">
          <div className="max-w-[920px] mx-auto px-4 animate-pulse space-y-5 text-center">
            <div className="h-6 w-56 bg-navy-700 rounded-full mx-auto" />
            <div className="h-12 w-3/4 bg-navy-700 rounded mx-auto" />
            <div className="h-6 w-1/2 bg-navy-700 rounded mx-auto" />
          </div>
        </section>
      }
    >
      <HeroContent />
    </ErrorBoundary>
  );
}
