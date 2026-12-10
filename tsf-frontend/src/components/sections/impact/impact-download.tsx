"use client";

import * as React from "react";
import Link from "next/link";
import { FileText, ShieldCheck, Clock, ArrowRight, CheckCircle2 } from "lucide-react";
import { ErrorBoundary } from "@/components/ui/error-boundary";
import { Reveal } from "@/components/ui/reveal";

const DOCUMENTS = [
  {
    title: "Trust Registration Deed",
    status: "Verified",
    ready: true,
    description:
      "Official registration details establishing Tarannum Saeed Foundation as a Karachi welfare trust.",
    href: "/transparency",
    cta: "View Verification",
    icon: ShieldCheck,
  },
  {
    title: "NTN Tax Certificate",
    status: "Verified",
    ready: true,
    description:
      "National Tax Number (NTN) documentation for donor tax compliance and institutional verification.",
    href: "/transparency",
    cta: "View Documentation",
    icon: FileText,
  },
  {
    title: "First Annual Audit Report",
    status: "In Process",
    ready: false,
    description:
      "Our inaugural independent external audit is currently underway and will be published in full upon completion.",
    href: "/transparency",
    cta: "Audit Status",
    icon: Clock,
  },
] as const;

function ImpactDownloadContent() {
  return (
    <section
      className="relative bg-trust-ribbon py-16 lg:py-20 text-white overflow-hidden"
      aria-labelledby="impact-download-heading"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -right-24 w-80 h-80 rounded-full bg-sky-400/15 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 -left-24 w-72 h-72 rounded-full bg-sky-500/10 blur-3xl"
      />

      <div className="relative z-10 max-w-[1140px] mx-auto px-4">
        <Reveal variant="fade-up" className="text-center mb-10 lg:mb-12">
          <span className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-white/10 border border-sky-300/30 font-display text-xs font-semibold uppercase tracking-[0.15em] text-sky-200 mb-3">
            <ShieldCheck className="w-3.5 h-3.5 text-sky-300" aria-hidden="true" />
            Transparency Documents
          </span>
          <h2
            id="impact-download-heading"
            className="font-display text-2xl sm:text-4xl font-bold text-white leading-tight mb-3"
          >
            Verify Every Claim Yourself
          </h2>
          <p className="text-sm sm:text-base text-sky-100/85 max-w-2xl mx-auto">
            Access our registration status, tax records, verified bank accounts,
            and separate Zakat ledger openly at any time.
          </p>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {DOCUMENTS.map((doc, idx) => {
            const Icon = doc.icon;
            return (
              <Reveal key={doc.title} variant="fade-up" delay={idx * 80} className="h-full">
                <div className="h-full p-6 sm:p-7 rounded-xl bg-white/8 backdrop-blur-sm border border-white/15 hover:border-sky-300/45 transition-all flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-5">
                      <div className="w-12 h-12 rounded-xl bg-sky-500/20 border border-sky-400/30 text-sky-300 flex items-center justify-center">
                        <Icon className="w-6 h-6" aria-hidden="true" />
                      </div>
                      <span
                        className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full font-display text-[10.5px] font-bold uppercase tracking-wider ${
                          doc.ready
                            ? "bg-sky-500/25 text-sky-200 border border-sky-300/35"
                            : "bg-white/10 text-sky-100/80 border border-white/20"
                        }`}
                      >
                        {doc.ready && <CheckCircle2 className="w-3 h-3 text-sky-300" />}
                        {doc.status}
                      </span>
                    </div>

                    <h3 className="font-display text-lg font-bold text-white mb-2">
                      {doc.title}
                    </h3>
                    <p className="text-sm text-sky-100/80 leading-relaxed mb-6">
                      {doc.description}
                    </p>
                  </div>

                  <Link
                    href={doc.href}
                    className="inline-flex items-center gap-1.5 font-display text-xs font-bold uppercase tracking-wider text-sky-300 hover:text-white transition-colors"
                  >
                    {doc.cta}
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </Link>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export function ImpactDownload() {
  return (
    <ErrorBoundary fallback={null}>
      <ImpactDownloadContent />
    </ErrorBoundary>
  );
}
