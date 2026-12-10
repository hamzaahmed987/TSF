"use client";

import * as React from "react";
import { ClipboardCheck, Calendar, CheckCircle2, FileSearch, Landmark, SearchCheck } from "lucide-react";
import { ErrorBoundary } from "@/components/ui/error-boundary";
import { SectionRibbon } from "@/components/ui/section-ribbon";
import { Reveal } from "@/components/ui/reveal";

const AUDIT_SCOPE = [
  {
    title: "Programme Disbursements",
    description:
      "Every meal batch, ration invoice, university fee challan, and Hunar toolkit purchase reconciled against receipts.",
    icon: FileSearch,
  },
  {
    title: "Bank Account Reconciliation",
    description:
      "All three institutional accounts (HBL General, Meezan Zakat, Meezan Sadqa) reconciled line-by-line with monthly statements.",
    icon: Landmark,
  },
  {
    title: "Donation ID Traceability",
    description:
      "End-to-end sample testing of donor receipts from incoming transfer to final beneficiary allocation proof.",
    icon: SearchCheck,
  },
] as const;

function TransparencyAuditContent() {
  const radius = 38;
  const circumference = 2 * Math.PI * radius;
  const progressPct = 50;
  const dashOffset = circumference * (1 - progressPct / 100);

  return (
    <section
      className="bg-white py-16 lg:py-20"
      aria-labelledby="transparency-audit-heading"
    >
      <div className="max-w-[1140px] mx-auto px-4">
        <SectionRibbon
          id="transparency-audit-heading"
          prefix="Independent"
          emphasis="External Audit"
          subtitle="We believe accountability requires independent verification. Our inaugural audit is currently underway."
        />

        {/* Audit Status Feature Card */}
        <Reveal variant="fade-up">
          <div className="p-7 sm:p-9 rounded-2xl bg-surface border border-gray-200 shadow-sm mb-8">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-8">
              <div className="flex-1 space-y-4">
                <div className="flex items-center gap-3.5">
                  <div className="w-12 h-12 rounded-xl bg-navy-900 text-sky-300 flex items-center justify-center shrink-0">
                    <ClipboardCheck className="w-6 h-6" aria-hidden="true" />
                  </div>
                  <div>
                    <span className="block font-display text-[11px] font-bold uppercase tracking-wider text-sky-700">
                      Current Audit Phase
                    </span>
                    <h3 className="font-display text-xl font-bold text-navy-900">
                      Inaugural External Audit — In Process
                    </h3>
                  </div>
                </div>

                <p className="text-sm sm:text-base text-gray-600 leading-relaxed max-w-2xl">
                  An independent chartered accounting review covering TSF&apos;s
                  founding operations, separate Zakat/Sadqa ledgers, and
                  programme disbursements is underway. The signed PDF report
                  will be published openly here upon completion.
                </p>

                <div className="inline-flex items-center gap-2.5 px-4 py-2.5 rounded-lg bg-white border border-gray-200 text-xs sm:text-sm">
                  <Calendar className="w-4 h-4 text-sky-600 shrink-0" aria-hidden="true" />
                  <span className="font-display font-semibold text-gray-600">
                    Expected Publication:
                  </span>
                  <span className="font-mono font-bold text-navy-900">Q1 2027</span>
                </div>
              </div>

              {/* Clean Fixed SVG Progress Ring */}
              <div className="shrink-0 flex justify-center">
                <div className="relative w-36 h-36">
                  <svg
                    className="w-full h-full -rotate-90"
                    viewBox="0 0 100 100"
                    role="img"
                    aria-label="Audit 50% complete"
                  >
                    <circle
                      cx="50"
                      cy="50"
                      r={radius}
                      stroke="#DDE9F2"
                      strokeWidth={9}
                      fill="none"
                    />
                    <circle
                      cx="50"
                      cy="50"
                      r={radius}
                      stroke="#4A93C7"
                      strokeWidth={9}
                      fill="none"
                      strokeDasharray={circumference}
                      strokeDashoffset={dashOffset}
                      strokeLinecap="round"
                    />
                  </svg>
                  <div className="absolute inset-0 flex flex-col items-center justify-center">
                    <span className="font-mono text-2xl font-bold text-navy-900">
                      50%
                    </span>
                    <span className="font-display text-[11px] font-semibold text-gray-500">
                      In Review
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Reveal>

        {/* What Gets Audited — 3 Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {AUDIT_SCOPE.map((item, idx) => {
            const Icon = item.icon;
            return (
              <Reveal key={item.title} variant="fade-up" delay={idx * 80} className="h-full">
                <div className="h-full p-6 rounded-xl bg-white border border-gray-200 hover:border-sky-300 hover:shadow-md transition-all">
                  <div className="flex items-center gap-2.5 mb-3">
                    <div className="w-9 h-9 rounded-lg bg-sky-50 border border-sky-200 text-sky-600 flex items-center justify-center shrink-0">
                      <Icon className="w-4 h-4" aria-hidden="true" />
                    </div>
                    <h4 className="font-display text-base font-bold text-navy-900">
                      {item.title}
                    </h4>
                  </div>
                  <p className="text-sm text-gray-600 leading-relaxed mb-3">
                    {item.description}
                  </p>
                  <span className="inline-flex items-center gap-1 text-xs font-semibold text-sky-700">
                    <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
                    Included in Audit Scope
                  </span>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export function TransparencyAudit() {
  return (
    <ErrorBoundary fallback={null}>
      <TransparencyAuditContent />
    </ErrorBoundary>
  );
}
