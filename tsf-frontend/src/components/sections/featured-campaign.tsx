"use client";

import { useLanguage } from "@/components/layout/language-provider";
import { Button } from "@/components/ui/button";
import { FEATURED_CAMPAIGN } from "@/lib/constants";
import { ErrorBoundary } from "@/components/ui/error-boundary";

function FeaturedCampaignContent() {
  const { t } = useLanguage();
  const progress = Math.round((FEATURED_CAMPAIGN.raised / FEATURED_CAMPAIGN.goal) * 100);

  return (
    <section className="py-16 bg-charcoal-800 text-off-white-50" aria-labelledby="campaign-heading">
      <div className="max-w-[80rem] mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <h2 id="campaign-heading" className="text-3xl font-bold mb-4">
              {FEATURED_CAMPAIGN.title}
            </h2>
            <p className="text-muted-foreground/80 mb-8 max-w-md">
              {t("campaigns.description") ?? "Help us build our first community kitchen in Karachi. Every rupee is tracked and every meal is documented."}
            </p>
            <div className="space-y-4">
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground/70">{t("campaigns.raised")}</span>
                <span className="text-white font-semibold tabular-nums">Rs {FEATURED_CAMPAIGN.raised.toLocaleString()}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground/70">{t("campaigns.goal")}</span>
                <span className="text-white font-semibold tabular-nums">Rs {FEATURED_CAMPAIGN.goal.toLocaleString()}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground/70">{t("campaigns.supporters")}</span>
                <span className="text-white font-semibold tabular-nums">{FEATURED_CAMPAIGN.supporters}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground/70">{t("campaigns.daysLeft")}</span>
                <span className="text-white font-semibold tabular-nums">{FEATURED_CAMPAIGN.daysLeft}</span>
              </div>
            </div>
            <div className="w-full bg-white/20 rounded-full h-3 mb-4 overflow-hidden" role="progressbar" aria-valuenow={progress} aria-valuemin={0} aria-valuemax={100} aria-label={t("campaigns.progressLabel", { progress })} >
              <div
                className="bg-amber-500 h-full transition-all duration-500"
                style={{ width: `${progress}%` }}
              ></div>
            </div>
            <div className="flex justify-between text-xs text-muted-foreground/70 mb-8">
              <span>{progress}%</span>
              <span>{t("campaigns.daysLeftLabel", { days: FEATURED_CAMPAIGN.daysLeft })}</span>
            </div>
            <Button
              variant="amber"
              className="w-full py-4 text-lg font-bold"
              onClick={() => { window.location.href = FEATURED_CAMPAIGN.href; }}
            >
              {t("common.donateAmber")}
            </Button>
          </div>
          <div className="relative h-64 lg:h-80 rounded-2xl overflow-hidden border border-border/50 bg-white/10 flex items-center justify-center">
            {/* Campaign image placeholder */}
            <div className="text-center p-8">
              <div className="text-6xl font-bold text-white mb-4" aria-hidden="true">🍲</div>
              <p className="text-muted-foreground/50 text-sm">
                {t("campaigns.imagePlaceholder") ?? "Campaign progress visualization"}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function FeaturedCampaign() {
  return (
    <ErrorBoundary
      fallback={
        <section className="py-16 bg-charcoal-800 text-off-white-50" aria-labelledby="campaign-heading">
          <div className="max-w-[80rem] mx-auto px-4 animate-pulse">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div className="space-y-4">
                <div className="h-10 w-3/4 bg-white/10 rounded" />
                <div className="h-6 w-full bg-white/10 rounded" />
                <div className="h-6 w-full bg-white/10 rounded" />
                <div className="space-y-3">
                  {Array.from({ length: 4 }).map((_, i) => (
                    <div key={i} className="flex justify-between">
                      <div className="h-4 w-1/3 bg-white/10 rounded" />
                      <div className="h-4 w-1/4 bg-white/10 rounded" />
                    </div>
                  ))}
                </div>
                <div className="h-3 w-full bg-white/20 rounded-full" />
                <div className="h-12 w-full bg-white/10 rounded" />
              </div>
              <div className="h-64 lg:h-80 rounded-2xl bg-white/10" />
            </div>
          </div>
        </section>
      }
    >
      <FeaturedCampaignContent />
    </ErrorBoundary>
  );
}