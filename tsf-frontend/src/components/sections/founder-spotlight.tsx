"use client";

import * as React from "react";
import Link from "next/link";
import { ArrowUpRight, Quote } from "lucide-react";
import { SOCIAL_LINKS } from "@/lib/constants";
import { LANDING_IMAGES } from "@/lib/landing-images";
import { ErrorBoundary } from "@/components/ui/error-boundary";
import { Reveal } from "@/components/ui/reveal";
import { SmartImage } from "@/components/ui/smart-image";

const FOUNDER_SOCIALS = [
  {
    key: "facebook",
    label: "Facebook",
    href: SOCIAL_LINKS.facebook,
    svg: (
      <svg className="w-4 h-4 shrink-0" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
        <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
      </svg>
    ),
  },
  {
    key: "twitter",
    label: "X / Twitter",
    href: SOCIAL_LINKS.twitter,
    svg: (
      <svg className="w-4 h-4 shrink-0" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
        <path d="M23 3a10.9 10.9 0 0 1-3.14 1.53 4.48 4.48 0 0 0-7.86 3v1A10.66 10.66 0 0 1 3 4s-4 9 5 13a11.64 11.64 0 0 1-7 2c9 5 20 0 20-11.5a4.5 4.5 0 0 0-.08-.83A7.72 7.72 0 0 0 23 3z" />
      </svg>
    ),
  },
  {
    key: "youtube",
    label: "YouTube",
    href: SOCIAL_LINKS.youtube,
    svg: (
      <svg className="w-4 h-4 shrink-0" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
        <path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33A2.78 2.78 0 0 0 3.4 19c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.25 29 29 0 0 0-.46-5.33z" />
        <polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02" fill="#0A2540" />
      </svg>
    ),
  },
  {
    key: "instagram",
    label: "Instagram",
    href: SOCIAL_LINKS.instagram,
    svg: (
      <svg className="w-4 h-4 shrink-0" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" aria-hidden="true">
        <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
        <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
        <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
      </svg>
    ),
  },
];

function FounderSpotlightContent() {
  return (
    <section
      className="relative pt-12 pb-14 lg:pt-28 lg:pb-24 bg-white overflow-visible"
      aria-labelledby="founder-spotlight-heading"
    >
      {/* Signature JDC Layered Full-Width Deep Navy Band Behind Split Card (Desktop) */}
      <div
        aria-hidden="true"
        className="hidden lg:block absolute inset-x-0 top-1/2 -translate-y-1/2 bg-trust-ribbon shadow-inner"
        style={{ height: "290px" }}
      >
        <div className="absolute inset-0 opacity-20 bg-[radial-gradient(circle_at_25%_50%,#3182CE,transparent_55%)]" />
      </div>

      {/* Front Layer: Overlapping Boxed Split Card */}
      <div className="relative z-10 max-w-[1200px] mx-auto px-4 sm:px-6">
        <Reveal variant="fade-up" duration={650}>
          <div className="relative w-full bg-white border border-gray-200/90 shadow-xl rounded-2xl overflow-visible">
            {/* Bulletproof 50/50 Split Flex Layout */}
            <div className="flex flex-col lg:flex-row w-full lg:min-h-[390px]">
              {/* Left Half: Softly Blurred Karachi Documentary Photo + Quote */}
              <div className="relative w-full lg:w-1/2 min-h-[190px] sm:min-h-[220px] lg:min-h-[390px] overflow-hidden rounded-t-2xl lg:rounded-l-2xl lg:rounded-tr-none bg-navy-900">
                <SmartImage
                  src={LANDING_IMAGES.founderBg}
                  fallbackSrc="/images/hero/DASTARKHWAAN.jpg"
                  alt="Tarannum Saeed Foundation field work in Karachi"
                  className="absolute inset-0 w-full h-full object-cover scale-105 blur-[1.5px] opacity-80"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-r from-navy-950/90 via-navy-900/65 to-navy-900/45"
                />
                {/* Editorial Quote on Left Side (clears center portrait cleanly on lg & xl) */}
                <div className="relative z-10 h-full flex flex-col justify-end p-6 sm:p-9 pb-16 lg:pb-9 lg:pr-40 xl:pr-48">
                  <Quote className="w-7 h-7 text-sky-300/85 mb-2.5 shrink-0" aria-hidden="true" />
                  <p className="font-display text-base sm:text-lg font-medium text-white leading-snug max-w-[290px]">
                    &ldquo;Real charity ends the need for charity — one meal,
                    one fee, and one skill at a time.&rdquo;
                  </p>
                </div>
              </div>

              {/* Mobile Portrait (visible below lg) */}
              <div className="flex lg:hidden justify-center -mt-12 z-20 px-4">
                <div className="w-[124px] h-[134px] sm:w-[136px] sm:h-[144px] rounded-2xl overflow-hidden border-4 border-white shadow-lg bg-white">
                  <SmartImage
                    src={LANDING_IMAGES.founderPortrait}
                    fallbackSrc={LANDING_IMAGES.founderSpeaking}
                    alt="Najam Saeed — Founder & Settlor, Tarannum Saeed Foundation"
                    className="w-full h-full object-cover object-top"
                  />
                </div>
              </div>

              {/* Right Half: Clean White Bio Surface */}
              <div className="w-full lg:w-1/2 p-6 sm:p-8 lg:pl-40 xl:pl-48 lg:pr-10 lg:py-10 flex flex-col justify-center text-center lg:text-left">
                <p className="font-display text-xs font-bold uppercase tracking-[0.16em] text-sky-600 mb-1.5">
                  Founder &amp; Settlor
                </p>
                <h2
                  id="founder-spotlight-heading"
                  className="font-display text-2xl sm:text-[28px] font-bold text-navy-900 mb-3.5"
                >
                  Najam Saeed
                </h2>
                <p className="text-sm sm:text-[15px] text-gray-600 leading-relaxed mb-6">
                  Najam Saeed established the{" "}
                  <strong className="text-navy-900">Tarannum Saeed Foundation</strong>{" "}
                  in Karachi with a single conviction: generosity must be
                  paired with radical accountability. Under his leadership, TSF
                  connects daily Dastarkhwan kitchens, monthly rations, direct
                  university fee disbursements, and Hunar skill cohorts — with
                  every rupee publicly traceable.
                </p>

                {/* Circular Social Icon Row */}
                <div className="flex items-center justify-center lg:justify-start gap-2.5 mb-6">
                  {FOUNDER_SOCIALS.map((social) => (
                    <a
                      key={social.key}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Najam Saeed / TSF on ${social.label}`}
                      className="w-9 h-9 shrink-0 rounded-full bg-navy-900 hover:bg-sky-500 text-white flex items-center justify-center shadow-xs transition-all duration-200 hover:-translate-y-0.5"
                    >
                      {social.svg}
                    </a>
                  ))}
                </div>

                {/* Signature Underlined Uppercase Link */}
                <div>
                  <Link
                    href="/about"
                    className="inline-flex items-center gap-1.5 font-display text-xs font-bold uppercase tracking-[0.14em] text-navy-900 hover:text-sky-600 pb-1 border-b-2 border-sky-500 hover:border-navy-900 transition-colors"
                  >
                    Founder Profile &amp; Vision
                    <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </div>

            {/* Desktop Center-Seam Transparent PNG Pop-Out Cutout (responsive so it never crowds text at 1024px) */}
            <div
              className="hidden lg:flex items-end justify-center absolute left-1/2 -translate-x-1/2 bottom-0 z-20 pointer-events-none w-[360px] h-[480px] xl:w-[450px] xl:h-[600px]"
            >
              <SmartImage
                src={LANDING_IMAGES.founderCutout}
                fallbackSrc={LANDING_IMAGES.founderPortrait}
                alt="Najam Saeed — Founder & Settlor, Tarannum Saeed Foundation"
                className="w-full h-full object-contain object-bottom drop-shadow-[0_16px_22px_rgba(10,37,64,0.24)] select-none"
              />
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export function FounderSpotlight() {
  return (
    <ErrorBoundary fallback={null}>
      <FounderSpotlightContent />
    </ErrorBoundary>
  );
}