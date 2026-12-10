"use client";

import * as React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PROGRAMMES } from "@/lib/constants";
import { LANDING_IMAGES } from "@/lib/landing-images";
import { ErrorBoundary } from "@/components/ui/error-boundary";
import { SectionRibbon } from "@/components/ui/section-ribbon";
import { Reveal } from "@/components/ui/reveal";
import { SmartImage } from "@/components/ui/smart-image";

const RELATED_IMAGES: Record<string, string> = {
  dastarkhwan: LANDING_IMAGES.impactMeals,
  ration: LANDING_IMAGES.impactRation,
  taleem: LANDING_IMAGES.impactTaleem,
  hunar: LANDING_IMAGES.impactHunar,
};

function RelatedProgrammesContent({ programmeId }: { programmeId: string }) {
  const related = PROGRAMMES.filter((p) => p.id !== programmeId);

  if (related.length === 0) return null;

  return (
    <section
      className="bg-white py-16 lg:py-20"
      aria-labelledby="related-programmes-heading"
    >
      <div className="max-w-[1170px] mx-auto px-4">
        <SectionRibbon
          id="related-programmes-heading"
          prefix="Explore"
          emphasis="Other Programmes"
          subtitle="All four TSF programmes work together to move families from urgent hunger to independent earning."
        />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-7">
          {related.map((programme, idx) => (
            <Reveal key={programme.id} variant="fade-up" delay={idx * 80} className="h-full">
              <article className="group h-full flex flex-col bg-white rounded-xl border border-gray-200 shadow-sm hover:shadow-xl hover:border-sky-300 hover:-translate-y-1.5 transition-all duration-300 overflow-hidden">
                <div className="relative aspect-[16/10] overflow-hidden bg-navy-900">
                  <SmartImage
                    src={RELATED_IMAGES[programme.id] ?? "/images/hero/DASTARKHWAAN.jpg"}
                    fallbackSrc="/images/hero/DASTARKHWAAN.jpg"
                    alt={programme.name}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-navy-950/65 via-transparent to-transparent"
                  />
                  <span className="absolute top-3 left-3 px-2.5 py-1 rounded bg-navy-900/90 text-white font-display text-[10px] font-bold uppercase tracking-wider">
                    {programme.shortName}
                  </span>
                </div>

                <div className="p-6 flex flex-col flex-1">
                  <h3 className="font-display text-lg font-bold text-navy-900 mb-2 group-hover:text-sky-700 transition-colors">
                    {programme.name}
                  </h3>
                  <p className="text-sm text-gray-600 leading-relaxed line-clamp-3 mb-4">
                    {programme.description}
                  </p>

                  <div className="mt-auto space-y-4">
                    <div className="px-3.5 py-2 rounded-lg bg-sky-50 border border-sky-200 text-xs font-mono font-bold text-navy-900">
                      {programme.costPerUnit > 0
                        ? `From Rs ${programme.costPerUnit.toLocaleString()} / ${programme.unitLabel}`
                        : "Paid Direct to Institution"}
                    </div>

                    <Link
                      href={`/programmes/${programme.id}`}
                      className="w-full inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-[5px] bg-navy-900 hover:bg-sky-600 text-white font-display font-semibold text-sm transition-colors"
                    >
                      Explore {programme.shortName}
                      <ArrowRight
                        className="w-4 h-4 transition-transform group-hover:translate-x-0.5"
                        aria-hidden="true"
                      />
                    </Link>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export function RelatedProgrammes({ programmeId }: { programmeId: string }) {
  return (
    <ErrorBoundary fallback={null}>
      <RelatedProgrammesContent programmeId={programmeId} />
    </ErrorBoundary>
  );
}
