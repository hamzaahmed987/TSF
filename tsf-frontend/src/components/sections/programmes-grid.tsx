"use client";

import React from "react";
import Link from "next/link";
import { PROGRAMMES } from "@/lib/constants";
import { ErrorBoundary } from "@/components/ui/error-boundary";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

const PROGRAMME_ICONS: Record<string, string> = {
  dastarkhwan: "🍲",
  ration: "🛍️",
  taleem: "🎓",
  hunar: "💼",
};

function ProgrammesGridContent() {
  return (
    <section className="relative bg-white overflow-hidden" aria-labelledby="programmes-heading">
      {/* Decorative elements */}
      <div className="absolute inset-0" aria-hidden="true">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-navy-100/30 rounded-full blur-3xl animate-pulse-slow" />
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-sky-500/10 rounded-full blur-3xl animate-pulse-slow" style={{ animationDelay: "3s" }} />
      </div>

      <div className="relative z-10 container-trust mx-auto px-4 py-12 lg:py-16 xl:py-20">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-10 lg:mb-12 animate-fade-in">
          <div className="text-center lg:text-left">
            <span className="badge-trust-inverse mb-3 inline-block px-4 py-2">
              Our Programmes
            </span>
            <h2 id="programmes-heading" className="heading-2 text-navy-900 font-black tracking-tight">
              Four Steps from Hunger to Earning
            </h2>
            <p className="body-lg text-navy-600 mt-2 max-w-xl lg:max-w-none mx-auto lg:mx-0">
              We don't just give aid — we build a pathway. Each programme feeds into the next,
              moving families from survival to dignity to earning.
            </p>
          </div>
          <Link
            href="/programmes"
            className="btn-trust-outline group inline-flex items-center gap-2 lg:self-auto px-8 py-3 font-black"
          >
            Explore All Programmes
            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
          </Link>
        </div>

        {/* Programmes Grid - 4 Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {PROGRAMMES.map((programme, index) => {
            const emoji = PROGRAMME_ICONS[programme.id] ?? "❤️";

            return (
              <article
                key={programme.id}
                className={cn(
                  "card-trust-interactive p-6 lg:p-8 flex flex-col h-full border border-navy-200/50 bg-white rounded-2xl overflow-hidden transition-all",
                  "animate-slide-up",
                  { style: { animationDelay: `${index * 150}ms` } }
                )}
              >
                {/* Icon */}
                <div className="w-14 h-14 rounded-xl bg-sky-500/20 flex items-center justify-center mx-auto mb-6 border border-sky-400/30">
                  <span className="text-xl lg:text-2xl" role="img" aria-label={programme.name}>
                    {emoji}
                  </span>
                </div>

                {/* Content */}
                <div className="space-y-4 flex-1 text-center lg:text-left">
                  <h3 className="heading-3 text-navy-900 font-bold">
                    {programme.name}
                  </h3>
                  <p className="body-sm text-navy-500 leading-relaxed">
                    {programme.description}
                  </p>

                  {/* Cost/Unit */}
                  {programme.costPerUnit > 0 && (
                    <div className="flex items-center justify-center lg:justify-start gap-2 px-3 py-2 rounded-lg bg-sky-50 border border-sky-200">
                      <span className="text-sm font-bold text-sky-700">
                        From Rs {programme.costPerUnit.toLocaleString()}/{programme.unitLabel}
                      </span>
                    </div>
                  )}

                  {/* Actions */}
                  <div className="flex flex-col gap-3 pt-6 border-t border-navy-100/50">
                    <Link
                      href={programme.href}
                      className="btn-trust-primary w-full justify-center group py-3 text-sm font-black"
                    >
                      Learn More
                      <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                    </Link>
                    <Link
                      href="/donate"
                      className="btn-trust-outline w-full justify-center py-3 text-sm font-black"
                    >
                      Donate to {programme.shortName}
                    </Link>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export function ProgrammesGrid() {
  return (
    <ErrorBoundary
      fallback={
        <section className="py-12 lg:py-16 bg-white" role="region" aria-label="Programmes section">
          <div className="container-trust mx-auto px-4 text-center animate-pulse space-y-6">
            <div className="h-6 w-32 bg-navy-200 rounded mx-auto" />
            <div className="h-8 w-64 bg-navy-200 rounded mx-auto mt-3" />
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {Array.from({ length: 4 }).map((_, i) => (
                <div key={i} className="space-y-4 p-6 h-96 bg-navy-50 rounded-2xl border border-navy-200">
                  <div className="h-16 w-16 bg-navy-200 rounded-xl mx-auto" />
                  <div className="h-6 w-3/4 bg-navy-200 rounded mx-auto" />
                  <div className="h-4 w-full bg-navy-200 rounded mx-auto" />
                  <div className="h-10 bg-navy-200 rounded-full mt-4" />
                  <div className="h-10 bg-navy-200 rounded-full" />
                </div>
              ))}
            </div>
          </div>
        </section>
      }
    >
      <ProgrammesGridContent />
    </ErrorBoundary>
  );
}
