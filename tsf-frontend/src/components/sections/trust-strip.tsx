"use client";

import { useLanguage } from "@/components/layout/language-provider";
import { TRUST_INDICATORS } from "@/lib/constants";
import { ErrorBoundary } from "@/components/ui/error-boundary";

function TrustStripContent() {
  const { t } = useLanguage();

  return (
    <section className="py-8 border-t border-border bg-white" aria-labelledby="trust-heading">
      <div className="max-w-[80rem] mx-auto px-4">
        <div className="flex flex-wrap justify-center gap-8 md:gap-16 items-center text-center">
          {TRUST_INDICATORS.map((item, i) => (
            <div key={i} className="flex flex-col items-center gap-2">
              <span className="text-xs font-bold text-teal-600" aria-hidden="true">✓</span>
              <span className="text-sm text-charcoal-600">{t(`home.trust.${item.label.toLowerCase().replace(/[^a-z0-9]+/g, "")}`) ?? item.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function TrustStrip() {
  return (
    <ErrorBoundary
      fallback={
        <section className="py-8 border-t border-border bg-white" aria-labelledby="trust-heading">
          <div className="max-w-[80rem] mx-auto px-4 animate-pulse">
            <div className="flex flex-wrap justify-center gap-8 md:gap-16 items-center text-center">
              {Array.from({ length: 5 }).map((_, i) => (
                <div key={i} className="flex flex-col items-center gap-2">
                  <div className="h-4 w-4 bg-muted rounded" />
                  <div className="h-3 w-32 bg-muted rounded" />
                </div>
              ))}
            </div>
          </div>
        </section>
      }
    >
      <TrustStripContent />
    </ErrorBoundary>
  );
}