import Link from "next/link";
import { ArrowRight, Heart, ShieldCheck, ClipboardList } from "lucide-react";
import { ProgrammesHero } from "@/components/sections/programmes/programmes-hero";
import { ProgrammesGrid } from "@/components/sections/programmes/programmes-grid-listing";
import { ProjectsCounterGrid } from "@/components/sections/projects-counter-grid";

export const metadata = {
  title: "Our Programmes — Tarannum Saeed Foundation",
  description:
    "Explore TSF's four connected Karachi programmes: Dastarkhwan meals, monthly Ration bags, direct Taleem university fees, and Hunar skill training.",
};

export default function Programmes() {
  return (
    <div className="flex flex-col">
      {/* 1. Full-Bleed Programmes Hero + Overlapping 4-Stage Pathway Strip */}
      <ProgrammesHero />

      {/* 2. Filterable Alternating Split Programmes Showcase */}
      <ProgrammesGrid />

      {/* 3. Verified Projects & Impact 4×2 Animated Photo Counter Grid */}
      <ProjectsCounterGrid />

      {/* 4. Clean Institutional Conversion Band */}
      <section
        className="bg-white py-16 lg:py-20 border-t border-gray-100"
        aria-labelledby="programmes-bottom-cta"
      >
        <div className="max-w-[1170px] mx-auto px-4">
          <div className="relative overflow-hidden rounded-2xl bg-trust-ribbon px-6 py-12 sm:px-12 lg:py-16 text-center text-white shadow-navy-lg">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-24 -top-24 w-72 h-72 rounded-full bg-sky-400/15 blur-3xl"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -left-24 -bottom-24 w-72 h-72 rounded-full bg-sky-500/10 blur-3xl"
            />

            <div className="relative z-10 max-w-2xl mx-auto space-y-5">
              <span className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-white/10 border border-sky-300/30 font-display text-xs font-semibold uppercase tracking-[0.14em] text-sky-200">
                <ShieldCheck className="w-3.5 h-3.5 text-sky-300" aria-hidden="true" />
                Separate Zakat &amp; Sadqa Ledgers
              </span>

              <h2
                id="programmes-bottom-cta"
                className="font-display text-2xl sm:text-4xl font-bold text-white leading-tight"
              >
                Ready to Sponsor a Meal, Family, Student, or Skill Course?
              </h2>

              <p className="text-sm sm:text-base text-sky-100/85 leading-relaxed">
                Every contribution generates a unique TSF Donation ID with
                WhatsApp/SMS confirmation and verifiable disbursement proof.
              </p>

              <div className="flex flex-wrap items-center justify-center gap-3.5 pt-2">
                <Link
                  href="/donate"
                  className="inline-flex items-center gap-2 px-7 py-3.5 rounded-[5px] bg-sky-500 hover:bg-sky-400 text-white font-display font-bold text-sm shadow-lg transition-all hover:-translate-y-0.5"
                >
                  <Heart className="w-4 h-4 fill-white/30" aria-hidden="true" />
                  Donate Now
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
                <Link
                  href="/apply"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-[5px] bg-white text-navy-900 hover:bg-sky-50 font-display font-semibold text-sm shadow-sm transition-all hover:-translate-y-0.5"
                >
                  <ClipboardList className="w-4 h-4 text-sky-600" aria-hidden="true" />
                  Apply for Help
                </Link>
                <Link
                  href="/transparency"
                  className="inline-flex items-center gap-2 px-5 py-3.5 rounded-[5px] border border-white/35 text-white hover:bg-white/10 font-display font-semibold text-sm transition-all"
                >
                  View Transparency Ledger
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
