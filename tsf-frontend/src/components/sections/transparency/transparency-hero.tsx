"use client";

import * as React from "react";
import Link from "next/link";
import {
  ChevronRight,
  ShieldCheck,
  FileCheck2,
  Landmark,
  Clock,
  SearchCheck,
  Building2,
} from "lucide-react";
import { ErrorBoundary } from "@/components/ui/error-boundary";
import { SmartImage } from "@/components/ui/smart-image";
import { LANDING_IMAGES } from "@/lib/landing-images";

const CREDENTIAL_STRIP = [
  {
    title: "Trust Registration",
    status: "Verified",
    verified: true,
    icon: ShieldCheck,
  },
  {
    title: "FBR NTN Tax ID",
    status: "Verified",
    verified: true,
    icon: FileCheck2,
  },
  {
    title: "Bank Accounts",
    status: "3 Separate Accounts",
    verified: true,
    icon: Landmark,
  },
  {
    title: "External Audit",
    status: "In Process (Q1 2027)",
    verified: false,
    icon: Clock,
  },
] as const;

function TransparencyHeroContent() {
  return (
    <div className="relative bg-white">
      {/* Full-Bleed Documentary Transparency Hero */}
      <section
        className="relative overflow-hidden bg-navy-900 pt-12 pb-36 sm:pt-16 sm:pb-40 lg:pt-20 lg:pb-44"
        aria-labelledby="transparency-hero-heading"
      >
        <div className="absolute inset-0 z-0" aria-hidden="true">
          <SmartImage
            src={LANDING_IMAGES.aboutMissionBg}
            fallbackSrc="/images/hero/DASTARKHWAAN.jpg"
            alt="Tarannum Saeed Foundation public accountability and transparency"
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
            <span className="text-white font-semibold">Transparency</span>
          </nav>

          {/* Kicker */}
          <div>
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-sky-300/30 text-sky-200 font-display text-[11px] sm:text-xs font-semibold uppercase tracking-[0.14em]">
              <ShieldCheck className="w-3.5 h-3.5 text-sky-300" aria-hidden="true" />
              Open Ledgers &bull; Verified Accounts &bull; Public Proof
            </span>
          </div>

          {/* Headline */}
          <h1
            id="transparency-hero-heading"
            className="font-display text-3xl sm:text-5xl lg:text-[48px] font-extrabold text-white leading-[1.14] tracking-tight"
          >
            Every Rupee Is{" "}
            <span className="text-sky-300">Openly Traceable</span>
          </h1>

          {/* Subtitle */}
          <p className="text-sm sm:text-base lg:text-[17px] text-sky-100/90 max-w-2xl mx-auto leading-relaxed">
            Transparency is not a marketing slogan at TSF — it is our core
            operating duty. Inspect our verified bank accounts, separate Zakat
            and Sadqa ledgers, rupee allocation, and audit status below.
          </p>

          {/* Dual CTAs */}
          <div className="flex flex-wrap items-center justify-center gap-3.5 pt-2">
            <a
              href="#bank-accounts"
              className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-[6px] bg-sky-500 hover:bg-sky-400 text-white font-display font-bold text-sm sm:text-base shadow-lg shadow-sky-500/25 transition-all duration-300 hover:-translate-y-0.5"
            >
              <Building2 className="w-4 h-4" aria-hidden="true" />
              View Verified Bank Accounts
            </a>
            <Link
              href="/track"
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-[6px] bg-white/10 hover:bg-white/20 text-white border border-white/30 backdrop-blur-sm font-display font-semibold text-sm sm:text-base transition-all duration-300 hover:-translate-y-0.5"
            >
              <SearchCheck className="w-4 h-4 text-sky-300" aria-hidden="true" />
              Track a Donation ID
            </Link>
          </div>
        </div>
      </section>

      {/* Overlapping Floating 4-Credential Status Strip */}
      <div className="relative z-20 max-w-[1140px] mx-auto px-4 pb-8">
        <div
          className="bg-white rounded-[18px] border border-navy-100/90 p-4 sm:p-5"
          style={{
            marginTop: "-82px",
            boxShadow:
              "0 12px 36px -6px rgba(10, 37, 64, 0.22), 0 4px 12px -2px rgba(10, 37, 64, 0.1)",
          }}
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {CREDENTIAL_STRIP.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="flex items-center gap-3.5 p-3.5 rounded-xl bg-surface border border-gray-200/80"
                >
                  <div className="w-11 h-11 rounded-full bg-navy-900 text-sky-300 flex items-center justify-center shrink-0">
                    <Icon className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <div className="min-w-0">
                    <p className="font-display font-bold text-sm text-navy-900 truncate">
                      {item.title}
                    </p>
                    <p
                      className={`text-xs font-semibold truncate ${
                        item.verified ? "text-sky-700" : "text-gray-500"
                      }`}
                    >
                      {item.status}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}

export function TransparencyHero() {
  return (
    <ErrorBoundary fallback={null}>
      <TransparencyHeroContent />
    </ErrorBoundary>
  );
}
