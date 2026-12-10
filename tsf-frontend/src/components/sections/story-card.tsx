"use client";

import { useLanguage } from "@/components/layout/language-provider";
import { ErrorBoundary } from "@/components/ui/error-boundary";

function StoryCardContent() {
  const { t } = useLanguage();

  return (
    <section className="py-16" aria-labelledby="story-heading">
      <div className="max-w-[80rem] mx-auto px-4">
        <div className="bg-white rounded-2xl border border-border shadow-sm p-8 md:p-12">
          <div className="grid lg:grid-cols-2 gap-12 items-start">
            <div className="relative">
              <div className="w-full h-64 rounded-xl overflow-hidden border border-border">
                {/* Placeholder for real image */}
                <div className="w-full h-full bg-gradient-to-br from-teal-100 to-amber-50 flex items-center justify-center" aria-hidden="true">
                  <div className="text-center">
                    <div className="h-16 w-16 rounded-full bg-teal-600 mx-auto mb-4 flex items-center justify-center">
                      <span className="text-white text-2xl font-bold" role="img" aria-label="Student">🎓</span>
                    </div>
                    <h3 className="text-xl font-semibold text-charcoal-800 mb-2">
                      {t("home.storyImageAlt") ?? "Beneficiary story"}
                    </h3>
                    <p className="text-muted-foreground">
                      {t("home.storyImagePlaceholder") ?? "Replace with real photo"}
                    </p>
                  </div>
                </div>
                {/* Real image would go here:
                <img
                  src={FEATURED_STORY.image}
                  alt={FEATURED_STORY.name}
                  className="w-full h-full object-cover"
                  loading="lazy"
                />
                */}
              </div>
              {true && (
                <div className="absolute -right-3 -bottom-3 bg-teal-600 text-white text-xs font-bold px-3 py-1 rounded">
                  {t("home.consentGiven") ?? "Consent given"}
                </div>
              )}
            </div>
            <div className="space-y-6">
              <div className="flex items-center gap-2">
                <span className="text-xs font-bold text-teal-600 uppercase tracking-wider">
                  {t("home.featuredStory") ?? "Featured Story"}
                </span>
              </div>
              <h2 id="story-heading" className="text-3xl font-bold text-charcoal-800">Ayesha</h2>
              <p className="text-sm text-muted-foreground">
                Lyari, Karachi · Taleem
              </p>
              <div className="space-y-4">
                <div>
                  <p className="text-xs font-bold text-muted-foreground uppercase tracking-wider">{t("home.before")}</p>
                  <p className="text-charcoal-600">Could not pay college fees</p>
                </div>
                <div>
                  <p className="text-xs font-bold text-muted-foreground uppercase tracking-wider">{t("home.after")}</p>
                  <p className="text-charcoal-600">Now in 2nd year, Computer Science</p>
                </div>
              </div>
              <p className="text-charcoal-600 leading-relaxed">
                {t("home.storyDescription") ?? "Your donation pays fees directly to the college — no cash to the student. Full challan and receipt are published on the Track page."}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function StoryCard() {
  return (
    <ErrorBoundary
      fallback={
        <section className="py-16" aria-labelledby="story-heading">
          <div className="max-w-[80rem] mx-auto px-4 animate-pulse">
            <div className="bg-white rounded-2xl border border-border p-8 md:p-12">
              <div className="grid lg:grid-cols-2 gap-12">
                <div className="h-64 bg-muted rounded-xl" />
                <div className="space-y-4">
                  <div className="h-4 w-24 bg-muted rounded" />
                  <div className="h-8 w-3/4 bg-muted rounded" />
                  <div className="h-4 w-1/2 bg-muted rounded" />
                  <div className="space-y-3">
                    <div>
                      <div className="h-3 w-1/4 bg-muted rounded mb-1" />
                      <div className="h-4 w-full bg-muted rounded" />
                    </div>
                    <div>
                      <div className="h-3 w-1/4 bg-muted rounded mb-1" />
                      <div className="h-4 w-full bg-muted rounded" />
                    </div>
                  </div>
                  <div className="h-4 w-full bg-muted rounded" />
                </div>
              </div>
            </div>
          </div>
        </section>
      }
    >
      <StoryCardContent />
    </ErrorBoundary>
  );
}