"use client";

import * as React from "react";
import { Phone, Mail, MapPin, Quote, Clock } from "lucide-react";
import { CONTACT } from "@/lib/constants";
import { ErrorBoundary } from "@/components/ui/error-boundary";
import { SectionRibbon } from "@/components/ui/section-ribbon";
import { Reveal } from "@/components/ui/reveal";
import { SmartImage } from "@/components/ui/smart-image";
import { LANDING_IMAGES } from "@/lib/landing-images";

function AboutFounderContent() {
  return (
    <section
      className="bg-white py-12 lg:py-16"
      aria-labelledby="about-founder-heading"
    >
      <div className="max-w-[1140px] mx-auto px-4">
        <SectionRibbon
          id="about-founder-heading"
          prefix="Founder's"
          emphasis="Story & Vision"
          subtitle="Why Najam Saeed established Tarannum Saeed Foundation in Karachi."
        />

        <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left: Framed Portrait (5 cols) */}
          <Reveal variant="fade-left" className="lg:col-span-5">
            <div className="relative">
              {/* Subtle Classic Trust decorative offset backdrop */}
              <div
                aria-hidden="true"
                className="hidden sm:block absolute -top-3 -left-3 w-28 h-28 rounded-2xl bg-sky-100 border border-sky-200 -z-0"
              />
              <div
                aria-hidden="true"
                className="hidden sm:block absolute -bottom-3 -right-3 w-36 h-36 rounded-2xl bg-navy-900 -z-0"
              />

              <div className="relative z-10 rounded-2xl overflow-hidden border-2 border-white shadow-2xl aspect-[4/5] bg-navy-900 group">
                <SmartImage
                  src={LANDING_IMAGES.founderSpeaking}
                  fallbackSrc={LANDING_IMAGES.founderPortrait}
                  alt="Najam Saeed speaking on stage — Founder & Settlor, Tarannum Saeed Foundation"
                  loading="eager"
                  className="w-full h-full object-cover object-top scale-[1.24] origin-[52%_14%] transition-transform duration-700 group-hover:scale-[1.29]"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-navy-950/85 via-transparent to-transparent"
                />
                <div className="absolute bottom-4 left-4 right-4 bg-white/95 backdrop-blur-sm px-5 py-3.5 rounded-xl shadow-lg">
                  <p className="font-display text-[11px] font-bold uppercase tracking-[0.14em] text-sky-600">
                    Founder &amp; Settlor
                  </p>
                  <p className="font-display text-base font-bold text-navy-900">
                    Najam Saeed
                  </p>
                  <p className="text-xs text-gray-600">
                    Tarannum Saeed Foundation &bull; Karachi
                  </p>
                </div>
              </div>
            </div>
          </Reveal>

          {/* Right: Editorial Story + Founder's Office Card (7 cols) */}
          <Reveal variant="fade-right" delay={100} className="lg:col-span-7 space-y-5">
            <h3 className="font-display text-2xl sm:text-[28px] font-bold text-navy-900 leading-snug">
              Charity Should Be About{" "}
              <span className="text-sky-600">Hand-Ups, Never Shameful Handouts</span>
            </h3>

            <p className="text-sm sm:text-base text-gray-600 leading-relaxed">
              Tarannum Saeed Foundation was founded by{" "}
              <strong className="text-navy-900">Najam Saeed</strong>, a Karachi
              entrepreneur who saw two recurring gaps in charitable giving:
              beneficiaries were often forced into lines that compromised their
              dignity, and donors rarely saw verifiable proof of where their
              money went.
            </p>

            <p className="text-sm sm:text-base text-gray-600 leading-relaxed">
              He set out to build a trust structured like a ladder out of
              poverty — serving a hot meal today at Dastarkhwan, stabilizing a
              home with monthly Ration, wiring college and university fees
              directly to institutions under Taleem, and teaching market-ready
              skills through Hunar until families stand on their own feet.
            </p>

            {/* Pull Quote */}
            <blockquote className="relative p-5 sm:p-6 rounded-xl bg-sky-50 border-l-4 border-navy-900">
              <Quote className="w-6 h-6 text-sky-500/70 mb-2" aria-hidden="true" />
              <p className="font-display text-base sm:text-lg font-semibold text-navy-900 leading-snug">
                &ldquo;We feed today, we pay the fee tomorrow, we teach the
                skill that pays next month. And we show you every single step.&rdquo;
              </p>
              <footer className="mt-2 text-xs font-display font-bold uppercase tracking-wider text-sky-700">
                — Najam Saeed, Founder &amp; Settlor
              </footer>
            </blockquote>

            {/* Compact Founder's Office Contact Box */}
            <div className="pt-2">
              <div className="p-5 sm:p-6 rounded-xl bg-surface border border-gray-200">
                <h4 className="font-display text-sm font-bold uppercase tracking-wider text-navy-900 mb-4">
                  Founder&apos;s Office &amp; Donor Visits
                </h4>
                <div className="grid sm:grid-cols-2 gap-4 text-sm">
                  <a
                    href={`tel:${CONTACT.phoneRaw}`}
                    className="flex items-start gap-3 group"
                  >
                    <Phone className="w-4 h-4 text-sky-600 shrink-0 mt-1" aria-hidden="true" />
                    <div>
                      <span className="block text-[11px] font-display font-semibold uppercase tracking-wider text-gray-500">
                        Helpline
                      </span>
                      <span className="font-mono text-xs sm:text-sm font-bold text-navy-900 group-hover:text-sky-600 transition-colors">
                        {CONTACT.phone}
                      </span>
                    </div>
                  </a>

                  <a
                    href={`mailto:${CONTACT.email}`}
                    className="flex items-start gap-3 group"
                  >
                    <Mail className="w-4 h-4 text-sky-600 shrink-0 mt-1" aria-hidden="true" />
                    <div className="min-w-0">
                      <span className="block text-[11px] font-display font-semibold uppercase tracking-wider text-gray-500">
                        Email
                      </span>
                      <span className="text-xs sm:text-sm font-semibold text-navy-900 group-hover:text-sky-600 transition-colors break-all">
                        {CONTACT.email}
                      </span>
                    </div>
                  </a>

                  <div className="flex items-start gap-3">
                    <MapPin className="w-4 h-4 text-sky-600 shrink-0 mt-1" aria-hidden="true" />
                    <div>
                      <span className="block text-[11px] font-display font-semibold uppercase tracking-wider text-gray-500">
                        Karachi Office
                      </span>
                      <span className="text-xs sm:text-sm text-gray-700">
                        {CONTACT.address.full}
                      </span>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Clock className="w-4 h-4 text-sky-600 shrink-0 mt-1" aria-hidden="true" />
                    <div>
                      <span className="block text-[11px] font-display font-semibold uppercase tracking-wider text-gray-500">
                        Visiting Hours
                      </span>
                      <span className="text-xs sm:text-sm text-gray-700">
                        {CONTACT.officeHours}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

export function AboutFounder() {
  return (
    <ErrorBoundary fallback={null}>
      <AboutFounderContent />
    </ErrorBoundary>
  );
}
