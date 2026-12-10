"use client";

import Link from "next/link";
import { useLanguage } from "@/components/layout/language-provider";
import { ArrowRight } from "lucide-react";
import { PROGRAMMES, APP_CONFIG } from "@/lib/constants";
import { ErrorBoundary } from "@/components/ui/error-boundary";

function JourneyCardsContent() {
  const { t } = useLanguage();

  return (
    <section className="py-16" aria-labelledby="journey-heading">
      <div className="max-w-[80rem] mx-auto px-4">
        <div className="text-center mb-12">
          <h2 id="journey-heading" className="text-3xl font-bold text-charcoal-800 mb-4">
            {t("home.journeyTitle") ?? "One Family's Journey"}
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            {t("home.journeyDescription") ?? "No other trust tells this journey on one page. We support the same family from hunger to earning."}
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {PROGRAMMES.map((step, i) => {
            const isLast = i === PROGRAMMES.length - 1;
            return (
              <div key={step.id} className="relative group">
                {/* Arrow between cards (not on last) */}
                {!isLast && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2 w-8 h-8 text-teal-600/30 hidden md:block" aria-hidden="true">
                    <ArrowRight className="w-8 h-8" />
                  </div>
                )}
                <Link
                  href={step.href}
                  className="block"
                  aria-label={`${t(`home.journey.${step.id}.title`)}: ${t(`home.journey.${step.id}.description`)}`}
                >
                  <div className="p-8 rounded-2xl border border-border bg-white shadow-sm hover:shadow-md transition-all duration-300 group-hover:border-teal-600">
                    <div className="w-12 h-12 rounded-xl bg-teal-50 flex items-center justify-center mb-6 group-hover:bg-teal-600 group-hover:text-white transition-colors duration-300">
                      <span className="text-2xl" role="img" aria-hidden="true">{step.icon}</span>
                    </div>
                    <h3 className="text-xl font-bold text-charcoal-800 mb-2">
                      {t(`home.journey.${step.id}.title`) ?? step.shortName}
                    </h3>
                    <p className="text-sm text-muted-foreground">
                      {t(`home.journey.${step.id}.description`) ?? step.description}
                    </p>
                  </div>
                </Link>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export function JourneyCards() {
  return (
    <ErrorBoundary
      fallback={
        <section className="py-16" aria-labelledby="journey-heading">
          <div className="max-w-[80rem] mx-auto px-4">
            <div className="text-center mb-12 animate-pulse">
              <div className="h-8 w-48 bg-muted rounded mx-auto mb-4" />
              <div className="h-4 w-64 bg-muted rounded mx-auto" />
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {Array.from({ length: 4 }).map((_, i) => (
                <div key={i} className="p-8 rounded-2xl border border-border bg-white animate-pulse">
                  <div className="h-12 w-12 rounded-xl bg-muted mx-auto mb-6" />
                  <div className="h-6 w-3/4 bg-muted rounded mx-auto mb-2" />
                  <div className="h-4 w-full bg-muted rounded" />
                </div>
              ))}
            </div>
          </div>
        </section>
      }
    >
      <JourneyCardsContent />
    </ErrorBoundary>
  );
}