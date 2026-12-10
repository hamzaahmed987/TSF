"use client";

import * as React from "react";
import { Scale, HeartHandshake, Wallet, ShieldAlert, CheckCircle2 } from "lucide-react";
import { ErrorBoundary } from "@/components/ui/error-boundary";
import { SectionRibbon } from "@/components/ui/section-ribbon";
import { Reveal } from "@/components/ui/reveal";

const LEDGER_ENTRIES = [
  {
    title: "Zakat Ledger",
    subtitle: "Shariah-Eligible Beneficiaries Only",
    bankTag: "Meezan Bank (Dedicated Account)",
    description:
      "Maintained in a completely ring-fenced Meezan Bank account and ledger. Never mixed with Sadqa or General funds, and disbursed strictly to verified Zakat-eligible recipients.",
    icon: Scale,
  },
  {
    title: "Sadqa Ledger",
    subtitle: "Voluntary Charitable Giving",
    bankTag: "Meezan Bank (Separate Account)",
    description:
      "Tracked separately from Zakat and General operations. Funds daily Dastarkhwan meals, emergency family assistance, and community care across Karachi.",
    icon: HeartHandshake,
  },
  {
    title: "General Fund Ledger",
    subtitle: "All Four TSF Programmes",
    bankTag: "HBL (Institutional Account)",
    description:
      "Supports Dastarkhwan, Ration, Taleem, Hunar skill training, and essential field operations — allocated transparently where urgent need is highest.",
    icon: Wallet,
  },
] as const;

function TransparencyLedgersContent() {
  return (
    <section
      className="bg-surface py-16 lg:py-20 border-y border-gray-200/70"
      aria-labelledby="transparency-ledgers-heading"
    >
      <div className="max-w-[1170px] mx-auto px-4">
        <SectionRibbon
          id="transparency-ledgers-heading"
          prefix="Separate"
          emphasis="Zakat & Sadqa Ledgers"
          subtitle="Three strictly separated bank accounts and accounting ledgers — your Zakat never mixes with operational or general funds."
        />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-7">
          {LEDGER_ENTRIES.map((ledger, idx) => {
            const Icon = ledger.icon;
            return (
              <Reveal key={ledger.title} variant="fade-up" delay={idx * 90} className="h-full">
                <article className="h-full bg-white rounded-xl border border-gray-200 hover:border-sky-300 hover:shadow-xl transition-all duration-300 p-6 sm:p-7 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-5">
                      <div className="w-12 h-12 rounded-xl bg-navy-900 text-sky-300 flex items-center justify-center">
                        <Icon className="w-6 h-6" aria-hidden="true" />
                      </div>
                      <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-sky-50 border border-sky-200 font-display text-[10.5px] font-bold uppercase tracking-wider text-sky-700">
                        <CheckCircle2 className="w-3 h-3" aria-hidden="true" />
                        Active Ledger
                      </span>
                    </div>

                    <span className="block font-display text-[11px] font-bold uppercase tracking-wider text-sky-600 mb-1">
                      {ledger.subtitle}
                    </span>
                    <h3 className="font-display text-xl font-bold text-navy-900 mb-3">
                      {ledger.title}
                    </h3>
                    <p className="text-sm text-gray-600 leading-relaxed mb-5">
                      {ledger.description}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-gray-100 text-xs font-mono font-semibold text-navy-800">
                    {ledger.bankTag}
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>

        {/* Strict Separation Guarantee Banner */}
        <Reveal variant="fade-up" delay={160} className="mt-8">
          <div className="p-6 sm:p-7 rounded-xl bg-white border-l-4 border-navy-900 shadow-xs flex flex-col sm:flex-row items-start gap-4">
            <div className="w-11 h-11 rounded-full bg-navy-900 text-sky-300 flex items-center justify-center shrink-0">
              <ShieldAlert className="w-5 h-5" aria-hidden="true" />
            </div>
            <div>
              <h3 className="font-display text-base font-bold text-navy-900 mb-1">
                Zero-Mixing Guarantee Between Zakat, Sadqa &amp; General Funds
              </h3>
              <p className="text-sm text-gray-600 leading-relaxed">
                Because Zakat carries strict Shariah eligibility criteria, TSF
                operates independent bank accounts and accounting books for
                Zakat, Sadqa, and General funds. Donors always choose their fund
                classification before transferring.
              </p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export function TransparencyLedgers() {
  return (
    <ErrorBoundary fallback={null}>
      <TransparencyLedgersContent />
    </ErrorBoundary>
  );
}
