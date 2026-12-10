"use client";

import * as React from "react";
import Link from "next/link";
import { Heart, ArrowRight, ClipboardList, ShieldCheck } from "lucide-react";
import { PROGRAMMES } from "@/lib/constants";
import { ErrorBoundary } from "@/components/ui/error-boundary";
import { Reveal } from "@/components/ui/reveal";

function ProgrammeCTAContent({ programmeId }: { programmeId: string }) {
  const programme = PROGRAMMES.find((p) => p.id === programmeId);

  if (!programme) return null;

  return (
    <section
      className="bg-trust-ribbon py-16 lg:py-20 text-white relative overflow-hidden"
      aria-labelledby="programme-cta-heading"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -right-24 w-80 h-80 rounded-full bg-sky-400/15 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 -left-24 w-72 h-72 rounded-full bg-sky-500/10 blur-3xl"
      />

      <div className="relative z-10 max-w-[920px] mx-auto px-4 text-center">
        <Reveal variant="fade-up">
          <span className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-white/10 border border-sky-300/30 font-display text-xs font-semibold uppercase tracking-[0.14em] text-sky-200 mb-4">
            <ShieldCheck className="w-3.5 h-3.5 text-sky-300" aria-hidden="true" />
            Support {programme.name}
          </span>

          <h2
            id="programme-cta-heading"
            className="font-display text-2xl sm:text-4xl font-bold text-white leading-tight mb-4"
          >
            Stand With a Karachi Family Today
          </h2>

          <p className="text-sm sm:text-base text-sky-100/85 max-w-2xl mx-auto leading-relaxed mb-8">
            Every contribution to {programme.name} receives a unique Donation ID
            within 24 hours so you can track its allocation and see verified
            disbursement proof.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-3.5">
            <Link
              href={`/donate?cause=${programme.id}`}
              className="inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-[6px] bg-sky-500 hover:bg-sky-400 text-white font-display font-bold text-sm sm:text-base shadow-lg transition-all hover:-translate-y-0.5 group"
            >
              <Heart className="w-4 h-4 fill-white/30" aria-hidden="true" />
              Donate to {programme.shortName}
              <ArrowRight
                className="w-4 h-4 transition-transform group-hover:translate-x-1"
                aria-hidden="true"
              />
            </Link>
            <Link
              href="/apply"
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-[6px] bg-white text-navy-900 hover:bg-sky-50 font-display font-semibold text-sm sm:text-base shadow-sm transition-all hover:-translate-y-0.5"
            >
              <ClipboardList className="w-4 h-4 text-sky-600" aria-hidden="true" />
              Apply for Assistance
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export function ProgrammeCTA({ programmeId }: { programmeId: string }) {
  return (
    <ErrorBoundary fallback={null}>
      <ProgrammeCTAContent programmeId={programmeId} />
    </ErrorBoundary>
  );
}
