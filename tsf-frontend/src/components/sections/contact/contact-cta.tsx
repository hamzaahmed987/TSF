"use client";

import * as React from "react";
import Link from "next/link";
import { Heart, ArrowRight, ClipboardList, Users, ShieldCheck } from "lucide-react";
import { ErrorBoundary } from "@/components/ui/error-boundary";
import { Reveal } from "@/components/ui/reveal";

function ContactCTAContent() {
  return (
    <section
      className="bg-white py-16 lg:py-20"
      aria-labelledby="contact-cta-heading"
    >
      <div className="max-w-[1140px] mx-auto px-4">
        <Reveal variant="fade-up">
          <div className="relative overflow-hidden rounded-2xl bg-trust-ribbon px-6 py-12 sm:px-12 lg:py-16 text-center text-white shadow-navy-lg">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-24 -right-24 w-72 h-72 rounded-full bg-sky-400/15 blur-3xl"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-24 -left-24 w-72 h-72 rounded-full bg-sky-500/10 blur-3xl"
            />

            <div className="relative z-10 max-w-2xl mx-auto space-y-5">
              <span className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-white/10 border border-sky-300/30 font-display text-xs font-semibold uppercase tracking-[0.14em] text-sky-200">
                <ShieldCheck className="w-3.5 h-3.5 text-sky-300" aria-hidden="true" />
                Every Connection Creates Real Impact
              </span>

              <h2
                id="contact-cta-heading"
                className="font-display text-2xl sm:text-4xl font-bold text-white leading-tight"
              >
                Ready to Donate, Volunteer, or Apply for Help?
              </h2>

              <p className="text-sm sm:text-base text-sky-100/85 leading-relaxed">
                Take the next step with Tarannum Saeed Foundation — transparent
                giving, hands-on Karachi volunteering, and dignified family
                assistance.
              </p>

              <div className="flex flex-wrap items-center justify-center gap-3.5 pt-2">
                <Link
                  href="/donate"
                  className="inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-[6px] bg-sky-500 hover:bg-sky-400 text-white font-display font-bold text-sm sm:text-base shadow-lg transition-all hover:-translate-y-0.5 group"
                >
                  <Heart className="w-4 h-4 fill-white/30" aria-hidden="true" />
                  Donate Now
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
                  Apply for Help
                </Link>
                <Link
                  href="/volunteer"
                  className="inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-[6px] border border-white/35 text-white hover:bg-white/10 font-display font-semibold text-sm sm:text-base transition-all"
                >
                  <Users className="w-4 h-4 text-sky-300" aria-hidden="true" />
                  Become a Volunteer
                </Link>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export function ContactCTA() {
  return (
    <ErrorBoundary fallback={null}>
      <ContactCTAContent />
    </ErrorBoundary>
  );
}
