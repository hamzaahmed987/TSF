"use client";

import { useLanguage } from "@/components/layout/language-provider";
import { MONEY_USAGE_SEGMENTS } from "@/lib/constants";
import { ErrorBoundary } from "@/components/ui/error-boundary";

function MoneyUsageContent() {
  const { t } = useLanguage();

  return (
    <section className="py-16 bg-amber-50" aria-labelledby="money-usage-heading">
      <div className="max-w-[80rem] mx-auto px-4">
        <div className="text-center mb-12">
          <h2 id="money-usage-heading" className="text-3xl font-bold text-charcoal-800 mb-4">
            {t("home.howMoneyUsed")}
          </h2>
          <p className="text-muted-foreground">
            {t("home.moneyUsageNote") ?? 'Published after first audit. Until then: "First audit due [date]."'}
          </p>
        </div>
        <div className="max-w-2xl mx-auto space-y-4">
          {MONEY_USAGE_SEGMENTS.map((seg, i) => (
            <div key={i} className="flex items-center gap-4">
              <div className="w-24 bg-muted rounded-full h-2.5 overflow-hidden">
                <div
                  className={`${seg.color} h-2.5 rounded-full transition-all duration-1000`}
                  style={{ width: `${seg.share}%` }}
                  role="progressbar"
                  aria-valuenow={seg.share}
                  aria-valuemin={0}
                  aria-valuemax={100}
                  aria-label={`${seg.name}: ${seg.share}%`}
                ></div>
              </div>
              <span className="text-sm font-medium text-charcoal-800 min-w-[200px]">
                {seg.name}
              </span>
              <span className="text-sm font-bold text-charcoal-800 tabular-nums">{seg.share}%</span>
            </div>
          ))}
        </div>
        <div className="mt-8 text-xs text-muted-foreground text-center">
          {t("home.moneyUsageDisclaimer") ?? "Numbers are illustrative until first audit is published."}
        </div>
      </div>
    </section>
  );
}

export function MoneyUsage() {
  return (
    <ErrorBoundary
      fallback={
        <section className="py-16 bg-amber-50" aria-labelledby="money-usage-heading">
          <div className="max-w-[80rem] mx-auto px-4 animate-pulse">
            <div className="text-center mb-12">
              <div className="h-8 w-64 bg-muted rounded mx-auto mb-4" />
              <div className="h-4 w-80 bg-muted rounded mx-auto" />
            </div>
            <div className="max-w-2xl mx-auto space-y-4">
              {Array.from({ length: 3 }).map((_, i) => (
                <div key={i} className="flex items-center gap-4">
                  <div className="w-24 bg-muted rounded-full h-2.5">
                    <div className="h-2.5 bg-white/50 rounded-full w-1/2" />
                  </div>
                  <div className="h-4 w-48 bg-muted rounded" />
                  <div className="h-4 w-12 bg-muted rounded" />
                </div>
              ))}
            </div>
            <div className="mt-8 h-3 w-48 bg-muted rounded mx-auto" />
          </div>
        </section>
      }
    >
      <MoneyUsageContent />
    </ErrorBoundary>
  );
}