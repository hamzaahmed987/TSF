"use client";

import * as React from "react";
import { ShieldCheck, EyeOff, ImageOff, Scale } from "lucide-react";
import { ErrorBoundary } from "@/components/ui/error-boundary";
import { SectionRibbon } from "@/components/ui/section-ribbon";
import { Reveal } from "@/components/ui/reveal";

const PROMISES = [
  {
    code: "Pledge 01",
    title: "No Beneficiary CNICs or Private Data Published",
    description:
      "We verify households rigorously behind the scenes, but never expose CNIC numbers, full home addresses, or private identities publicly.",
    icon: ShieldCheck,
  },
  {
    code: "Pledge 02",
    title: "No Children's Photos Without Written Consent",
    description:
      "Dignity protects every child. We never photograph or publish minors without explicit, documented guardian permission.",
    icon: EyeOff,
  },
  {
    code: "Pledge 03",
    title: "No Generic Stock Photos of Poverty",
    description:
      "Every documentary image reflects authentic Karachi fieldwork and TSF programmes — never borrowed poverty imagery.",
    icon: ImageOff,
  },
  {
    code: "Pledge 04",
    title: "No Mixing of Zakat & Sadqa Funds",
    description:
      "Zakat and Sadqa are maintained in strictly separate bank accounts and audited ledgers so Shariah eligibility is never compromised.",
    icon: Scale,
  },
] as const;

function AboutWhatWeWontDoContent() {
  return (
    <section
      className="bg-white py-16 lg:py-20"
      aria-labelledby="about-what-we-wont-do-heading"
    >
      <div className="max-w-[1140px] mx-auto px-4">
        <SectionRibbon
          id="about-what-we-wont-do-heading"
          prefix="What We"
          emphasis="Will Not Do"
          subtitle="Our four non-negotiable ethical boundaries. Hold us publicly accountable to every single one."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-7">
          {PROMISES.map((item, idx) => {
            const Icon = item.icon;
            return (
              <Reveal key={item.code} variant="fade-up" delay={idx * 80} className="h-full">
                <div className="h-full flex items-start gap-5 p-6 sm:p-7 rounded-xl bg-surface border border-gray-200 hover:border-sky-300 hover:bg-white hover:shadow-lg transition-all duration-300">
                  <div className="w-13 h-13 rounded-xl bg-navy-900 text-sky-300 flex items-center justify-center shrink-0 shadow-xs">
                    <Icon className="w-6 h-6" aria-hidden="true" />
                  </div>
                  <div>
                    <span className="inline-block font-mono text-[11px] font-bold uppercase tracking-wider text-sky-700 mb-1">
                      {item.code} &bull; Non-Negotiable
                    </span>
                    <h3 className="font-display text-base sm:text-lg font-bold text-navy-900 leading-snug mb-2">
                      {item.title}
                    </h3>
                    <p className="text-sm text-gray-600 leading-relaxed">
                      {item.description}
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

export function AboutWhatWeWontDo() {
  return (
    <ErrorBoundary fallback={null}>
      <AboutWhatWeWontDoContent />
    </ErrorBoundary>
  );
}
