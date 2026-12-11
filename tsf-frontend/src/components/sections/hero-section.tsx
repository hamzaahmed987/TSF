"use client";

import * as React from "react";
import Link from "next/link";
import { Heart, ShieldCheck, MapPin } from "lucide-react";
import { SmartImage } from "@/components/ui/smart-image";
import { Hero } from "@/components/sections/hero";
import { LANDING_IMAGES, HERO_FULL_IMAGE_MODE } from "@/lib/landing-images";
import { cn } from "@/lib/utils";

interface SectionHeroProps {
  /** Optional custom CTA text + href */
  ctaPrimary?: { label: string; href: string; variant?: "sky" | "navy" | "outline" };
  /** Optional secondary CTA */
  ctaSecondary?: { label: string; href: string; variant?: "sky" | "navy" | "outline" };
  /** Floating trust badges array */
  trustBadges?: {
    label: string;
    href?: string;
    position?: "top-left" | "top-right" | "bottom-left" | "bottom-right";
  }[];
  /** Optional parallax depth 0-1 */
  parallaxDepth?: number;
  /** Optional hero image override (src for SmartImage) */
  heroImageSrc?: string;
  /** Optional alt text for hero image */
  heroAlt?: string;
}

/**
 * Enhanced Classic Trust Hero — SectionHero
 *
 * Features:
 * - Scrim depth with radial gradient
 * - Floating live counter badge
 * - Trust verification badges (positionable)
 * - Dual CTA with hover/tap micro-interactions
 * - Parallax on mouse move (desktop only)
 * - HERO_FULL_IMAGE_MODE toggle support
 */
export function SectionHero({
  ctaPrimary = { label: "Donate Now", href: "#quick-donate", variant: "sky" },
  ctaSecondary = { label: "Track Donation", href: "/track", variant: "outline" },
  trustBadges,
  parallaxDepth = 0.08,
  heroImageSrc,
  heroAlt = "Tarannum Saeed Foundation community kitchen serving meals in Karachi",
}: SectionHeroProps) {
  const [mouseX, setMouseX] = React.useState(0);
  const [mouseY, setMouseY] = React.useState(0);

  React.useEffect(() => {
    if (parallaxDepth <= 0) return;
    const handleMove = (e: MouseEvent) => {
      setMouseX(e.clientX);
      setMouseY(e.clientY);
    };
    window.addEventListener("mousemove", handleMove);
    return () => window.removeEventListener("mousemove", handleMove);
  }, [parallaxDepth]);

  // Delegate cleanly to our full-artwork Hero when HERO_FULL_IMAGE_MODE is active
  if (HERO_FULL_IMAGE_MODE) {
    return <Hero />;
  }

  // Determine hero image
  const heroImage = heroImageSrc || LANDING_IMAGES.heroBanner;

  // Trust badge elements with proper absolute positioning
  const trustBadgeElements = React.useMemo(
    () =>
      trustBadges?.map((badge, idx) => {
        const pos = badge.position || "bottom-left";
        const positionStyle: React.CSSProperties = {
          top: pos.startsWith("top-") ? 24 : undefined,
          bottom: pos.startsWith("bottom-") ? 24 : undefined,
          left: pos.endsWith("-left") ? 24 : undefined,
          right: pos.endsWith("-right") ? 24 : undefined,
        };
        return (
          <span
            key={idx}
            className="inline-flex items-center gap-1.5 rounded-full bg-white/10 border border-white/15 px-2.5 py-1 font-display text-[10px] font-semibold uppercase tracking-wider text-sky-200/80"
            style={positionStyle}
            aria-label={badge.label}
          >
            {badge.label}
          </span>
        );
      }) || [],
    [trustBadges]
  );

  return (
    <section
      className={cn("relative overflow-hidden bg-navy-900 pt-14 pb-44 sm:pt-16 sm:pb-48 lg:pt-20 lg:pb-52")}
      aria-labelledby="hero-title"
    >
      {/* Optional full-bleed custom campaign banner mode */}
      {HERO_FULL_IMAGE_MODE && heroImageSrc && (
        <section
          className="relative overflow-hidden bg-navy-900 min-h-[440px] sm:min-h-[500px] lg:min-h-[560px]"
          aria-label="Tarannum Saeed Foundation Campaign Banner"
        >
          <SmartImage
            src={heroImage}
            fallbackSrc="/images/hero/DASTARKHWAAN.jpg"
            alt={heroAlt}
            loading="eager"
            className="w-full h-full min-h-[440px] sm:min-h-[500px] lg:min-h-[560px] object-cover object-center"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-navy-950/60 to-transparent"
          />
        </section>
      )}

      {/* Documentary photography + cinematic scrim */}
      <div className="absolute inset-0 z-0" aria-hidden="true">
        <SmartImage
          src={heroImage}
          fallbackSrc="/images/hero/DASTARKHWAAN.jpg"
          alt={heroAlt}
          loading="eager"
          className={cn(
            "w-full h-full object-cover object-center scale-[1.02] transition-all duration-500 ease-out",
            parallaxDepth > 0 && typeof window !== "undefined" && `transform translate3d(${(mouseX - window.innerWidth / 2) * parallaxDepth}px, ${(mouseY - window.innerHeight / 2) * parallaxDepth}px, 0)`
          )}
        />
        {/* Rich cinematic Classic Trust Navy scrim with radial depth */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(180deg, rgba(6, 26, 46, 0.84) 0%, rgba(10, 37, 64, 0.82) 55%, rgba(58, 120, 168, 0.92) 100%)",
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

      {/* Floating trust badges (absolute positioned) */}
      <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
        {trustBadgeElements}
      </div>

      {/* Centered High-Clarity Focal Stack */}
      <div className="relative z-10 max-w-[920px] mx-auto px-4 text-center">
        <div className="space-y-5 animate-slide-up">
          {/* Trust Pill with live pulse */}
          <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-sky-300/30 text-sky-200 font-display text-[11px] sm:text-xs font-semibold uppercase tracking-[0.15em]">
            <span className="relative flex h-2 w-2" aria-hidden="true">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-sky-300 opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-sky-300" />
            </span>
            Karachi's Dignity-to-Earning Trust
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
              href={ctaPrimary.href}
              className={cn(
                "inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-[6px] bg-sky-500 hover:bg-sky-400 text-white font-display font-bold text-sm sm:text-base tracking-wide shadow-lg shadow-sky-500/30 transition-all duration-300 hover:-translate-y-0.5 group",
                ctaPrimary.variant === "navy" &&
                  "bg-navy-900 hover:bg-navy-700 shadow-navy shadow-navy-lg"
              )}
            >
              <Heart className="w-4 h-4 text-sky-300 fill-sky-300 shrink-0" aria-hidden="true" />
              {ctaPrimary.label}
              <svg
                className="w-4 h-4 transition-transform group-hover:translate-x-1"
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                <path fill="currentColor" d="M5 12h14M12 5l7 7-7 7" />
              </svg>
            </a>

            <Link
              href={ctaSecondary.href}
              className={cn(
                "inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-[6px] bg-white/10 hover:bg-white/20 text-white border border-white/30 backdrop-blur-sm font-display font-semibold text-sm sm:text-base transition-all duration-300 hover:-translate-y-0.5",
                ctaSecondary.variant === "navy" && "bg-navy-900 hover:bg-navy-700 text-white border-navy-900"
              )}
            >
              <ShieldCheck className="w-4 h-4 text-sky-300" aria-hidden="true" />
              {ctaSecondary.label}
            </Link>
          </div>

          {/* Calm Single-Row Verified Channels Bar */}
          <div className="pt-6 flex flex-wrap items-center justify-center gap-2">
            <span className="inline-flex items-center gap-1.5 text-[11px] font-display font-semibold uppercase tracking-wider text-sky-200/80 mr-1">
              <MapPin className="w-3.5 h-3.5 text-sky-300" aria-hidden="true" />
              Verified Channels:
            </span>
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white/10 border border-white/15 text-white font-display text-[10px] font-semibold uppercase tracking-wider">
              Meezan Bank (Zakat)
            </span>
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white/10 border border-white/15 text-white font-display text-[10px] font-semibold uppercase tracking-wider">
              HBL (General)
            </span>
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white/10 border border-white/15 text-white font-display text-[10px] font-semibold uppercase tracking-wider">
              Raast Instant
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}