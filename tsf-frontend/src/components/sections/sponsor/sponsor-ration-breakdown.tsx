"use client";

import * as React from "react";
import {
  CheckCircle2,
  ClipboardCheck,
  Package,
  Home,
  Camera,
  ShieldCheck,
  Briefcase,
} from "lucide-react";
import { ErrorBoundary } from "@/components/ui/error-boundary";
import { SectionRibbon } from "@/components/ui/section-ribbon";
import { Reveal } from "@/components/ui/reveal";

const RATION_ITEMS = [
  { item: "Wheat Flour (Chakki Atta)", qty: "20 kg", cost: 2200 },
  { item: "Basmati Rice", qty: "10 kg", cost: 1800 },
  { item: "Cooking Oil (Sealed Pack)", qty: "5 Liters", cost: 1800 },
  { item: "Mixed Lentils (Daal)", qty: "5 kg", cost: 1500 },
  { item: "Black Tea Leaves", qty: "1 kg", cost: 800 },
  { item: "Refined Sugar", qty: "2 kg", cost: 300 },
  { item: "Sealed Sack & Discreet Doorstep Delivery", qty: "Karachi", cost: 600 },
] as const;

const SPONSOR_PROOF_ITEMS = [
  {
    step: "01",
    title: "Assigned Family Code (Privacy Protected)",
    desc: "Receive an anonymized code (e.g. TSF-FAM-018) with household size and area — never exposing private CNICs.",
  },
  {
    step: "02",
    title: "Monthly WhatsApp Delivery Photo",
    desc: "Every month your sponsored ration bag is packed and delivered, you receive timestamped photo confirmation.",
  },
  {
    step: "03",
    title: "Signed Household Receipt Log",
    desc: "Field verification committee logs delivery confirmation and tracks household well-being.",
  },
  {
    step: "04",
    title: "Pathway to Self-Reliance (Hunar)",
    desc: "Whenever an adult member is ready, TSF enrolls them in a free Hunar skill course so the family graduates out of aid.",
  },
] as const;

const VERIFICATION_STEPS = [
  {
    step: "01",
    title: "Door-to-Door Survey",
    desc: "Our Karachi field team verifies family size, monthly income, rent, and utility bills in person.",
    icon: ClipboardCheck,
  },
  {
    step: "02",
    title: "Committee Approval",
    desc: "An independent review committee scores Zakat eligibility and approves households transparently.",
    icon: ShieldCheck,
  },
  {
    step: "03",
    title: "Discreet Doorstep Delivery",
    desc: "Ration sacks are delivered directly to the family home — no queues, no cameras shaming recipients.",
    icon: Home,
  },
  {
    step: "04",
    title: "Monthly Proof & 6-Month Review",
    desc: "Sponsors receive monthly WhatsApp updates; families are re-verified every 6 months and offered Hunar skills.",
    icon: Camera,
  },
] as const;

function SponsorRationBreakdownContent() {
  return (
    <>
      {/* Section A: Inside Every Rs 9,000 Monthly Ration Bag */}
      <section
        className="bg-surface py-16 lg:py-20 border-y border-gray-200/70"
        aria-labelledby="ration-breakdown-heading"
      >
        <div className="max-w-[1170px] mx-auto px-4">
          <SectionRibbon
            id="ration-breakdown-heading"
            prefix="Inside Every"
            emphasis="Rs 9,000 Ration Bag"
            subtitle="Complete item-by-item transparency — see the exact 30-day staples your monthly sponsorship delivers to a Karachi family of six."
          />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            {/* Left: Itemized Grocery Table Card (7 cols) */}
            <Reveal variant="fade-left" className="lg:col-span-7">
              <div className="h-full bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden flex flex-col justify-between">
                <div>
                  <div className="bg-navy-900 px-6 py-4 text-white flex items-center justify-between">
                    <span className="inline-flex items-center gap-2 font-display text-sm font-bold">
                      <Package className="w-4 h-4 text-sky-300" aria-hidden="true" />
                      30-Day Essential Grocery Pack
                    </span>
                    <span className="font-mono text-xs font-bold text-sky-200">
                      Feeds Family of 6
                    </span>
                  </div>

                  <div className="divide-y divide-gray-100">
                    {RATION_ITEMS.map((row) => (
                      <div
                        key={row.item}
                        className="px-6 py-3.5 flex items-center justify-between gap-4 text-sm hover:bg-sky-50/50 transition-colors"
                      >
                        <div className="flex items-center gap-2.5 min-w-0">
                          <CheckCircle2
                            className="w-4 h-4 text-sky-500 shrink-0"
                            aria-hidden="true"
                          />
                          <span className="font-medium text-navy-900 truncate">
                            {row.item}
                          </span>
                        </div>
                        <div className="flex items-center gap-5 shrink-0">
                          <span className="px-2.5 py-0.5 rounded bg-surface border border-gray-200 font-mono text-xs font-semibold text-gray-600">
                            {row.qty}
                          </span>
                          <span className="font-mono text-sm font-bold text-navy-900 w-20 text-right">
                            Rs {row.cost.toLocaleString()}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="px-6 py-4 bg-sky-50 border-t border-sky-200 flex items-center justify-between">
                  <span className="font-display text-sm font-bold text-navy-900">
                    Total Verified Monthly Package
                  </span>
                  <span className="font-mono text-xl font-extrabold text-navy-900">
                    Rs 9,000 / month
                  </span>
                </div>
              </div>
            </Reveal>

            {/* Right: What You Receive as a Sponsor (5 cols) */}
            <Reveal variant="fade-right" delay={100} className="lg:col-span-5">
              <div className="h-full bg-trust-ribbon text-white rounded-2xl p-6 sm:p-8 shadow-navy-lg flex flex-col justify-between">
                <div>
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 border border-sky-300/30 font-display text-[11px] font-bold uppercase tracking-wider text-sky-200 mb-3">
                    <Briefcase className="w-3.5 h-3.5 text-sky-300" aria-hidden="true" />
                    Sponsor Proof Promise
                  </span>
                  <h3 className="font-display text-xl sm:text-2xl font-bold text-white mb-5">
                    What You Receive Every Month
                  </h3>

                  <div className="space-y-4">
                    {SPONSOR_PROOF_ITEMS.map((item) => (
                      <div
                        key={item.step}
                        className="flex items-start gap-3.5 p-3.5 rounded-xl bg-white/8 border border-white/12"
                      >
                        <span className="w-8 h-8 rounded-lg bg-sky-500/25 border border-sky-300/35 font-mono text-xs font-bold text-sky-200 flex items-center justify-center shrink-0">
                          {item.step}
                        </span>
                        <div>
                          <h4 className="font-display text-sm font-bold text-white">
                            {item.title}
                          </h4>
                          <p className="text-xs text-sky-100/80 leading-relaxed mt-0.5">
                            {item.desc}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Section B: 4-Step Family Verification Timeline */}
      <section
        className="bg-white py-16 lg:py-20"
        aria-labelledby="sponsor-verification-heading"
      >
        <div className="max-w-[1170px] mx-auto px-4">
          <SectionRibbon
            id="sponsor-verification-heading"
            prefix="How Family"
            emphasis="Verification Works"
            subtitle="Every sponsored household is vetted respectfully on the ground — protecting both donor trust and family privacy."
          />

          <div className="relative">
            <div
              aria-hidden="true"
              className="hidden lg:block absolute top-11 left-[12%] right-[12%] h-[2px] border-t-2 border-dashed border-sky-200 z-0"
            />
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 relative z-10">
              {VERIFICATION_STEPS.map((item, idx) => {
                const Icon = item.icon;
                return (
                  <Reveal key={item.step} variant="fade-up" delay={idx * 80} className="h-full">
                    <div className="relative h-full pt-5">
                      <span className="absolute top-1 left-1/2 -translate-x-1/2 z-20 px-3 py-0.5 rounded-full bg-navy-900 text-sky-200 font-mono text-xs font-bold border-2 border-white shadow-sm">
                        STEP {item.step}
                      </span>
                      <div className="h-full bg-white rounded-xl border border-gray-200 hover:border-sky-400 hover:shadow-lg transition-all duration-300 p-6 pt-8 text-center flex flex-col items-center">
                        <div className="w-14 h-14 rounded-full bg-sky-50 border border-sky-200 flex items-center justify-center mb-4">
                          <Icon className="w-6 h-6 text-sky-600" aria-hidden="true" />
                        </div>
                        <h3 className="font-display text-base font-bold text-navy-900 mb-2">
                          {item.title}
                        </h3>
                        <p className="text-xs sm:text-[13.5px] text-gray-600 leading-relaxed">
                          {item.desc}
                        </p>
                      </div>
                    </div>
                  </Reveal>
                );
              })}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export function SponsorRationBreakdown() {
  return (
    <ErrorBoundary fallback={null}>
      <SponsorRationBreakdownContent />
    </ErrorBoundary>
  );
}
