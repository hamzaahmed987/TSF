"use client";

import * as React from "react";
import {
  ShieldCheck,
  FileText,
  CheckCircle2,
  Clock,
  Landmark,
  Scale,
} from "lucide-react";
import { ErrorBoundary } from "@/components/ui/error-boundary";
import { SectionRibbon } from "@/components/ui/section-ribbon";
import { Reveal } from "@/components/ui/reveal";

const TRUST_INDICATORS = [
  {
    title: "Trust Registration Deed",
    statusLabel: "Verified",
    statusType: "verified" as const,
    description:
      "Formally registered welfare trust operating under applicable Pakistan trust statutes in Karachi.",
    icon: ShieldCheck,
  },
  {
    title: "FBR NTN (Tax Number)",
    statusLabel: "Verified",
    statusType: "verified" as const,
    description:
      "National Tax Number issued by the Federal Board of Revenue for institutional tax compliance.",
    icon: FileText,
  },
  {
    title: "Verified Bank Accounts",
    statusLabel: "Operational",
    statusType: "verified" as const,
    description:
      "Dedicated institutional accounts in the name of Tarannum Saeed Foundation — never personal accounts.",
    icon: Landmark,
  },
  {
    title: "Separate Zakat Ledger",
    statusLabel: "Active",
    statusType: "verified" as const,
    description:
      "Zakat funds are strictly ring-fenced in a separate Meezan Bank account and ledger for eligible recipients only.",
    icon: Scale,
  },
  {
    title: "Sindh Charity Commission",
    statusLabel: "In Process",
    statusType: "pending" as const,
    description:
      "Provincial charity commission registration filed and under review — expected completion Q1 2027.",
    icon: Clock,
  },
  {
    title: "Independent External Audit",
    statusLabel: "In Process",
    statusType: "pending" as const,
    description:
      "Inaugural full-year financial audit underway. The complete signed report will be published openly here.",
    icon: Clock,
  },
];

function TransparencyIndicatorsContent() {
  return (
    <section
      className="bg-white py-12 lg:py-16"
      aria-labelledby="transparency-indicators-heading"
    >
      <div className="max-w-[1170px] mx-auto px-4">
        <SectionRibbon
          id="transparency-indicators-heading"
          prefix="Registration &"
          emphasis="Compliance Status"
          subtitle="Clear, honest reporting of what is verified today and what is actively in process — never misrepresented."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {TRUST_INDICATORS.map((indicator, idx) => {
            const Icon = indicator.icon;
            const isVerified = indicator.statusType === "verified";

            return (
              <Reveal key={indicator.title} variant="fade-up" delay={idx * 70} className="h-full">
                <div className="h-full p-6 rounded-xl bg-white border border-gray-200 hover:border-sky-300 hover:shadow-lg transition-all duration-300 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-4">
                      <div className="w-12 h-12 rounded-xl bg-sky-50 border border-sky-200 text-navy-900 flex items-center justify-center">
                        <Icon className="w-6 h-6 text-sky-600" aria-hidden="true" />
                      </div>
                      <span
                        className={`inline-flex items-center gap-1 px-3 py-1 rounded-full font-display text-[11px] font-bold uppercase tracking-wider ${
                          isVerified
                            ? "bg-sky-100 text-navy-900 border border-sky-200"
                            : "bg-gray-100 text-gray-600 border border-gray-200"
                        }`}
                      >
                        {isVerified ? (
                          <CheckCircle2 className="w-3.5 h-3.5 text-sky-600" aria-hidden="true" />
                        ) : (
                          <Clock className="w-3.5 h-3.5 text-gray-500" aria-hidden="true" />
                        )}
                        {indicator.statusLabel}
                      </span>
                    </div>

                    <h3 className="font-display text-base sm:text-lg font-bold text-navy-900 mb-2">
                      {indicator.title}
                    </h3>
                    <p className="text-sm text-gray-600 leading-relaxed">
                      {indicator.description}
                    </p>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export function TransparencyIndicators() {
  return (
    <ErrorBoundary fallback={null}>
      <TransparencyIndicatorsContent />
    </ErrorBoundary>
  );
}
