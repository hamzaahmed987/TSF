"use client";

import * as React from "react";
import {
  Building2,
  Smartphone,
  ShieldCheck,
  GraduationCap,
  Landmark,
  FileCheck2,
  Wallet,
  Scale,
} from "lucide-react";
import { ErrorBoundary } from "@/components/ui/error-boundary";
import { SectionRibbon } from "@/components/ui/section-ribbon";

const PARTNER_ITEMS = [
  { name: "Meezan Bank", role: "Zakat & Sadqa Accounts", icon: Landmark },
  { name: "HBL Pakistan", role: "General Trust Account", icon: Building2 },
  { name: "Raast Instant", role: "Zero-Fee Bank Transfer", icon: Wallet },
  { name: "JazzCash", role: "Mobile Wallet Giving", icon: Smartphone },
  { name: "Easypaisa", role: "Mobile Wallet Giving", icon: Smartphone },
  { name: "NED University", role: "Direct Taleem Fee Pay", icon: GraduationCap },
  { name: "Registered Trust", role: "Verified Trust Deed", icon: ShieldCheck },
  { name: "Shariah Ledger", role: "100% Separate Zakat", icon: Scale },
  { name: "Published Challans", role: "Open Receipt Proof", icon: FileCheck2 },
] as const;

function PartnersMarqueeContent() {
  const repeated = [...PARTNER_ITEMS, ...PARTNER_ITEMS];

  return (
    <section
      className="bg-white py-14 lg:py-16 overflow-hidden"
      aria-labelledby="partners-heading"
    >
      <div className="max-w-[1140px] mx-auto px-4">
        <SectionRibbon
          id="partners-heading"
          prefix="Our"
          emphasis="Channels & Trust Partners"
          subtitle="Donate through Pakistan's trusted banking and mobile channels with full verification."
        />

        {/* Infinite Smooth CSS Marquee with Soft Edge Fades */}
        <div className="relative overflow-hidden py-3">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 left-0 w-14 sm:w-24 bg-gradient-to-r from-white to-transparent z-10"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 right-0 w-14 sm:w-24 bg-gradient-to-l from-white to-transparent z-10"
          />

          <div className="marquee-track flex items-center gap-5">
            {repeated.map((partner, idx) => {
              const Icon = partner.icon;
              return (
                <div
                  key={`${partner.name}-${idx}`}
                  className="shrink-0 min-w-[235px] sm:min-w-[250px] px-5 py-4 rounded-xl bg-surface border border-gray-200/90 hover:border-sky-400 hover:bg-sky-50/60 hover:shadow-md transition-all duration-300 flex items-center gap-3.5 group"
                >
                  <div className="w-11 h-11 rounded-lg bg-white border border-navy-100 flex items-center justify-center text-navy-900 group-hover:bg-navy-900 group-hover:text-sky-300 transition-colors shrink-0 shadow-2xs">
                    <Icon className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <div className="min-w-0">
                    <p className="font-display font-bold text-sm text-navy-900 truncate">
                      {partner.name}
                    </p>
                    <p className="text-[11px] font-medium text-gray-500 truncate">
                      {partner.role}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

export function PartnersMarquee() {
  return (
    <ErrorBoundary fallback={null}>
      <PartnersMarqueeContent />
    </ErrorBoundary>
  );
}
