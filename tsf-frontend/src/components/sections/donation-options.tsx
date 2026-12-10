"use client";

import * as React from "react";
import Link from "next/link";
import { ErrorBoundary } from "@/components/ui/error-boundary";
import { Utensils, Package, Coins, Shield, Users } from "lucide-react";
import { cn } from "@/lib/utils";

interface DonationOption {
  id: string;
  title: string;
  description: string;
  startingPrice: number;
  unit: string;
  icon: React.ReactNode;
  href: string;
  ctaText: string;
  features: string[];
}

const DONATION_OPTIONS: DonationOption[] = [
  {
    id: "dastarkhwan",
    title: "Dastarkhwan — Daily Meals",
    description: "Provide a hot, cooked meal to someone in need today. Served with dignity at our community kitchens in Karachi.",
    startingPrice: 200,
    unit: "meal",
    icon: <Utensils className="w-7 h-7" aria-hidden="true" />,
    href: "/donate?cause=dastarkhwan",
    ctaText: "Donate a Meal",
    features: [
      "Freshly cooked daily",
      "Served in clean dining area",
      "Multiple Karachi locations",
      "Photo proof with every donation",
    ],
  },
  {
    id: "ration",
    title: "Ration — Family Support",
    description: "Sponsor a family's monthly groceries. A complete ration bag feeds a family of 6 for 30 days.",
    startingPrice: 9000,
    unit: "family/month",
    icon: <Package className="w-7 h-7" aria-hidden="true" />,
    href: "/donate?cause=ration",
    ctaText: "Sponsor a Family",
    features: [
      "Flour, rice, pulses, oil, sugar, tea",
      "Verified family selection",
      "Monthly WhatsApp update with photo",
      "Option to sponsor long-term",
    ],
  },
  {
    id: "zakat",
    title: "Zakat — Purify Your Wealth",
    description: "Give your Zakat with confidence. Separate ledger, Shariah-compliant, only for eligible recipients.",
    startingPrice: 0,
    unit: "any amount",
    icon: <Coins className="w-7 h-7" aria-hidden="true" />,
    href: "/donate/zakat",
    ctaText: "Calculate & Give Zakat",
    features: [
      "Separate Zakat bank account",
      "Shariah advisor approved process",
      "Only for Zakat-eligible recipients",
      "Monthly public Zakat ledger",
    ],
  },
];

function DonationOptionsContent() {
  return (
    <section className="relative bg-sky-50 overflow-hidden" aria-labelledby="donation-options-heading">
      {/* Decorative elements */}
      <div className="absolute inset-0" aria-hidden="true">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-navy-600/20 rounded-full blur-3xl" />
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-sky-500/10 rounded-full blur-3xl" />
      </div>

      <div className="relative z-10 container-trust mx-auto px-4 py-12 lg:py-16 xl:py-20">
        {/* Section Header */}
        <div className="text-center mb-10 lg:mb-14 animate-fade-in">
          <span className="badge-trust-inverse mb-4 inline-block px-4 py-2">
            Donate by Package
          </span>
          <h2 id="donation-options-heading" className="heading-2 text-navy-900 font-bold mb-4">
            Choose How You Want to Help
          </h2>
          <p className="body-lg text-navy-600 max-w-2xl mx-auto">
            Every package shows exactly what your donation buys. No vague promises — just clear impact.
          </p>
        </div>

        {/* Options Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {DONATION_OPTIONS.map((option, index) => (
            <article
              key={option.id}
              className="card-trust-interactive p-6 lg:p-8 flex flex-col h-full border border-navy-200/50 bg-white rounded-2xl overflow-hidden transition-all animate-slide-up"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              {/* Icon */}
              <div className="w-14 h-14 rounded-xl bg-sky-500/20 flex items-center justify-center mb-6 border border-sky-500/30">
                {option.icon}
              </div>

              {/* Content */}
              <div className="space-y-4 flex-1">
                <h3 className="heading-3 text-navy-900 font-bold">{option.title}</h3>
                <p className="body-sm text-navy-500 leading-relaxed">{option.description}</p>

                {/* Starting Price */}
                <div className="flex items-baseline gap-2">
                  {option.startingPrice > 0 ? (
                    <>
                      <span className="text-3xl font-bold text-navy-900 font-mono">
                        Rs {option.startingPrice.toLocaleString()}
                      </span>
                      <span className="text-sm font-medium text-navy-500">{`/${option.unit}`}</span>
                    </>
                  ) : (
                    <span className="text-3xl font-bold text-navy-900">Any Amount</span>
                  )}
                </div>

                {/* Features */}
                <ul className="space-y-2" role="list">
                  {option.features.map((feature, i) => (
                    <li key={i} className="flex items-start gap-2 text-sm text-navy-500">
                      <span className="w-1.5 h-1.5 rounded-full flex-shrink-0 mt-2 bg-sky-500" aria-hidden="true" />
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>

              {/* CTA */}
              <Link
                href={option.href}
                className="btn-trust-primary w-full justify-center py-3 text-sm font-bold"
              >
                {option.ctaText}
                <svg className="w-4 h-4 transition-transform group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </Link>
            </article>
          ))}
        </div>

        {/* Trust Indicators */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12 lg:mt-16">
          {[
            {
              icon: <Shield className="w-7 h-7" aria-hidden="true" />,
              label: "Separate Zakat & Sadqa Ledgers",
              desc: "Never mixed, always transparent",
            },
            {
              icon: <Users className="w-7 h-7" aria-hidden="true" />,
              label: "Direct Fee Payment",
              desc: "University challans published",
            },
            {
              icon: <Shield className="w-7 h-7" aria-hidden="true" />,
              label: "Verified Families",
              desc: "Field-verified before support",
            },
          ].map((item, index) => (
            <div key={index} className="text-center p-6 rounded-2xl border border-navy-200/50 bg-white backdrop-blur-sm">
              <div className="w-14 h-14 rounded-xl bg-sky-500/20 flex items-center justify-center mx-auto mb-4 border border-sky-500/30">
                {item.icon}
              </div>
              <h4 className="font-bold text-navy-900 mb-1">{item.label}</h4>
              <p className="text-sm text-navy-500">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function DonationOptions() {
  return (
    <ErrorBoundary
      fallback={
        <section className="py-12 lg:py-16 bg-sky-50" role="region" aria-label="Donation options section">
          <div className="container-trust mx-auto px-4 text-center animate-pulse space-y-6">
            <div className="h-6 w-32 bg-navy-200 rounded mx-auto" />
            <div className="h-8 w-72 bg-navy-200 rounded mx-auto mt-3" />
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {Array.from({ length: 3 }).map((_, i) => (
                <div key={i} className="space-y-4 p-6 h-96 bg-white rounded-2xl border border-navy-200">
                  <div className="h-16 w-16 bg-navy-200 rounded-xl mx-auto" />
                  <div className="h-6 w-3/4 bg-navy-200 rounded" />
                  <div className="h-4 w-full bg-navy-200 rounded" />
                  <div className="h-10 bg-navy-200 rounded-full mt-4" />
                  <div className="h-10 bg-navy-200 rounded-full" />
                </div>
              ))}
            </div>
          </div>
        </section>
      }
    >
      <DonationOptionsContent />
    </ErrorBoundary>
  );
}
