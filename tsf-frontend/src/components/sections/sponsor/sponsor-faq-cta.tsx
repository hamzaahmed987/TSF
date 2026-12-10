"use client";

import * as React from "react";
import Link from "next/link";
import { ChevronDown, ShieldCheck, ArrowRight, Phone } from "lucide-react";
import { CONTACT } from "@/lib/constants";
import { ErrorBoundary } from "@/components/ui/error-boundary";
import { SectionRibbon } from "@/components/ui/section-ribbon";
import { Reveal } from "@/components/ui/reveal";
import { cn } from "@/lib/utils";

const SPONSOR_FAQS = [
  {
    q: "Can I sponsor a family using my Zakat?",
    a: "Yes. All families enrolled in TSF's Monthly Ration and Widow Kafaalat programme are door-to-door verified for Zakat eligibility. Your Zakat is deposited into our separate Meezan Bank Zakat account and never mixed with operational funds.",
  },
  {
    q: "How will I know my sponsored family actually received the ration?",
    a: "You receive a unique Donation ID plus a monthly WhatsApp update containing a timestamped photo of the packed ration delivery and recipient confirmation — while protecting the family's dignity and private identity.",
  },
  {
    q: "Am I locked into a contract if I choose Monthly Sponsorship?",
    a: "Never. You remain 100% in control. You can pause, increase, or switch your sponsorship at any time simply by messaging our WhatsApp helpline.",
  },
  {
    q: "How does TSF help a sponsored family eventually become self-reliant?",
    a: "Unlike permanent handouts, TSF connects eligible adult family members to our free 3-month Hunar skill courses (tailoring, IT, mobile repair) with a starter toolkit so they earn monthly income and graduate out of needing aid.",
  },
  {
    q: "Can overseas Pakistanis sponsor a Karachi family?",
    a: "Yes. You can wire funds directly via our Meezan Bank or HBL IBANs (listed on our Transparency page and inside the checkout cart), and share the slip on WhatsApp for monthly photo updates anywhere in the world.",
  },
] as const;

function SponsorFaqCtaContent() {
  const [openIdx, setOpenIdx] = React.useState<number | null>(0);

  return (
    <section
      className="bg-surface py-16 lg:py-20 border-t border-gray-200/70"
      aria-labelledby="sponsor-faq-heading"
    >
      <div className="max-w-[960px] mx-auto px-4">
        <SectionRibbon
          id="sponsor-faq-heading"
          prefix="Sponsorship"
          emphasis="Questions Answered"
          subtitle="Clear answers about recurring family sponsorship, Zakat compliance, and monthly WhatsApp proof."
        />

        <Reveal variant="fade-up">
          <div className="space-y-3 mb-14">
            {SPONSOR_FAQS.map((item, idx) => {
              const isOpen = openIdx === idx;
              return (
                <div
                  key={item.q}
                  className="rounded-xl bg-white border border-gray-200 overflow-hidden shadow-2xs"
                >
                  <button
                    type="button"
                    onClick={() => setOpenIdx(isOpen ? null : idx)}
                    aria-expanded={isOpen}
                    className="w-full px-6 py-4 text-left flex items-center justify-between gap-4 hover:bg-sky-50/50 transition-colors cursor-pointer"
                  >
                    <span className="font-display text-sm sm:text-base font-bold text-navy-900">
                      {item.q}
                    </span>
                    <ChevronDown
                      className={cn(
                        "w-5 h-5 text-sky-600 shrink-0 transition-transform duration-200",
                        isOpen && "rotate-180"
                      )}
                      aria-hidden="true"
                    />
                  </button>
                  {isOpen && (
                    <div className="px-6 pb-5 pt-1 text-sm text-gray-600 leading-relaxed border-t border-gray-100 animate-fade-in">
                      {item.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </Reveal>

        {/* Clean Institutional Closing Band */}
        <Reveal variant="fade-up" delay={100}>
          <div className="rounded-2xl bg-trust-ribbon px-6 py-10 sm:px-10 text-center text-white shadow-navy-lg">
            <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-white/10 border border-sky-300/30 font-display text-xs font-semibold uppercase tracking-wider text-sky-200 mb-3">
              <ShieldCheck className="w-3.5 h-3.5 text-sky-300" aria-hidden="true" />
              Need Custom Corporate or Multi-Family Sponsorship?
            </span>
            <h3 className="font-display text-2xl sm:text-3xl font-bold text-white mb-3">
              Speak Directly With Our Karachi Sponsorship Desk
            </h3>
            <p className="text-sm text-sky-100/85 max-w-xl mx-auto mb-6">
              Want to adopt 5+ families on behalf of your company or in memory of
              a loved one (Sadqa-e-Jariya)? We prepare dedicated monthly photo
              impact reports.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-3">
              <a
                href={`tel:${CONTACT.phoneRaw}`}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-[5px] bg-sky-500 hover:bg-sky-400 text-white font-display font-bold text-sm transition-colors"
              >
                <Phone className="w-4 h-4" aria-hidden="true" />
                Call {CONTACT.phone}
              </a>
              <Link
                href="/transparency"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-[5px] bg-white text-navy-900 hover:bg-sky-50 font-display font-semibold text-sm transition-colors"
              >
                Verify Bank Accounts
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export function SponsorFaqCta() {
  return (
    <ErrorBoundary fallback={null}>
      <SponsorFaqCtaContent />
    </ErrorBoundary>
  );
}
