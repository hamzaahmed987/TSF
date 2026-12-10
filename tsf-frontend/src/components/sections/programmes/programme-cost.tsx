"use client";

import * as React from "react";
import Link from "next/link";
import { CheckCircle2, Heart, ArrowRight, ShieldCheck } from "lucide-react";
import { PROGRAMMES } from "@/lib/constants";
import { ErrorBoundary } from "@/components/ui/error-boundary";
import { SectionRibbon } from "@/components/ui/section-ribbon";
import { Reveal } from "@/components/ui/reveal";
import { cn } from "@/lib/utils";

interface CostBreakdownConfig {
  items: Array<{ item: string; cost: number; description: string }>;
  totalNumeric: number;
  totalLabel: string;
  unitSingular: string;
  unitPlural: string;
  presets: Array<{ label: string; amount: number; impactText: string }>;
}

const COST_DATA: Record<string, CostBreakdownConfig> = {
  dastarkhwan: {
    items: [
      {
        item: "Fresh Ingredients (flour, rice, lentils, oil)",
        cost: 120,
        description: "Locally sourced daily from Karachi wholesale markets",
      },
      {
        item: "Cooking Fuel & Kitchen Utilities",
        cost: 40,
        description: "Gas, clean water, and kitchen operations",
      },
      {
        item: "Kitchen Staff Honorarium",
        cost: 30,
        description: "Trained cooks and serving staff daily wages",
      },
      {
        item: "Hygiene & Serving Supplies",
        cost: 10,
        description: "Sanitation, dining upkeep, and takeaway containers",
      },
    ],
    totalNumeric: 200,
    totalLabel: "Rs 200 / meal",
    unitSingular: "meal",
    unitPlural: "meals",
    presets: [
      { label: "5 Meals", amount: 1000, impactText: "Feeds 5 daily-wage workers today" },
      { label: "10 Meals", amount: 2000, impactText: "Feeds 10 neighbors with a hot meal" },
      { label: "25 Meals", amount: 5000, impactText: "Sponsors half a daily Lyari sitting" },
      { label: "50 Meals", amount: 10000, impactText: "Sponsors a complete daily kitchen sitting" },
    ],
  },
  ration: {
    items: [
      { item: "Wheat Flour (20 kg)", cost: 2200, description: "Quality chakki wheat flour" },
      { item: "Basmati Rice (10 kg)", cost: 1800, description: "Staple grain for 30 days" },
      { item: "Cooking Oil (5 Liters)", cost: 1800, description: "Sealed family pack" },
      { item: "Mixed Lentils / Dal (5 kg)", cost: 1500, description: "Protein staples" },
      { item: "Tea Leaves (1 kg)", cost: 800, description: "Household tea supply" },
      { item: "Sugar (2 kg)", cost: 300, description: "Refined kitchen sugar" },
      { item: "Packaging & Doorstep Delivery", cost: 600, description: "Sealed sack & discreet home drop-off" },
    ],
    totalNumeric: 9000,
    totalLabel: "Rs 9,000 / family / month",
    unitSingular: "family",
    unitPlural: "families",
    presets: [
      { label: "Half Bag", amount: 4500, impactText: "Covers 15 days of family groceries" },
      { label: "1 Family", amount: 9000, impactText: "Feeds a verified family of 6 for 30 days" },
      { label: "2 Families", amount: 18000, impactText: "Supports 2 Karachi households this month" },
      { label: "5 Families", amount: 45000, impactText: "Sustains 30 family members for a full month" },
    ],
  },
  taleem: {
    items: [
      {
        item: "Semester Tuition Fee",
        cost: 0,
        description: "Exact university or college challan wired directly to institution",
      },
      {
        item: "Board / University Exam Fee",
        cost: 0,
        description: "Direct examination registration deposit",
      },
      {
        item: "Books & Academic Supplies",
        cost: 0,
        description: "Verified textbook and lab stationery support",
      },
    ],
    totalNumeric: 0,
    totalLabel: "Paid Direct to Institution",
    unitSingular: "semester",
    unitPlural: "semesters",
    presets: [
      { label: "Exam Fee", amount: 5000, impactText: "Covers university semester examination fees" },
      { label: "Partial Tuition", amount: 15000, impactText: "Funds half a public university semester" },
      { label: "Full Semester", amount: 35000, impactText: "Pays a full college/university fee challan" },
      { label: "Full Year", amount: 70000, impactText: "Sponsors a deserving student for 2 semesters" },
    ],
  },
  hunar: {
    items: [
      { item: "Certified Instructor Honorarium", cost: 15000, description: "3 months of hands-on vocational teaching" },
      { item: "Graduate Startup Toolkit", cost: 12000, description: "Sewing machine, IT kit, or trade tools" },
      { item: "Training Practice Materials", cost: 8000, description: "Fabric, hardware, and workshop supplies" },
      { item: "Training Venue & Utilities", cost: 5000, description: "Classroom space and electricity" },
      { item: "Certification & Market Linkage", cost: 3000, description: "Certificate + 3-month buyer/job placement" },
    ],
    totalNumeric: 43000,
    totalLabel: "Rs 43,000 / full graduate",
    unitSingular: "student",
    unitPlural: "students",
    presets: [
      { label: "Course Share", amount: 5000, impactText: "Funds workshop training materials for a trainee" },
      { label: "Startup Toolkit", amount: 12000, impactText: "Buys a graduate's sewing machine or craft kit" },
      { label: "Half Course", amount: 21500, impactText: "Co-sponsors a trainee from class to income" },
      { label: "Full Graduate", amount: 43000, impactText: "Sponsors complete 3-month course + toolkit" },
    ],
  },
};

function ProgrammeCostContent({ programmeId }: { programmeId: string }) {
  const programme = PROGRAMMES.find((p) => p.id === programmeId);
  const data = COST_DATA[programmeId];

  const [selectedPresetIdx, setSelectedPresetIdx] = React.useState(1);

  if (!programme || !data) return null;

  const activePreset = data.presets[selectedPresetIdx] ?? data.presets[0];

  return (
    <section
      className="bg-white py-16 lg:py-20"
      aria-labelledby="programme-cost-heading"
    >
      <div className="max-w-[1170px] mx-auto px-4">
        <SectionRibbon
          id="programme-cost-heading"
          prefix="Cost"
          emphasis="Breakdown"
          subtitle="Full rupee-by-rupee transparency — see exactly what your donation pays for before you give."
        />

        <div className="grid lg:grid-cols-12 gap-8 items-start">
          {/* Left: Itemized Breakdown List (7 cols) */}
          <Reveal variant="fade-left" className="lg:col-span-7 space-y-3.5">
            {data.items.map((item, idx) => {
              const sharePct =
                data.totalNumeric > 0
                  ? Math.round((item.cost / data.totalNumeric) * 100)
                  : null;

              return (
                <div
                  key={item.item}
                  className="p-4 sm:p-5 rounded-xl bg-surface border border-gray-200/90 hover:border-sky-300 transition-colors"
                >
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex items-start gap-3.5 min-w-0">
                      <span className="w-8 h-8 rounded-full bg-navy-900 text-sky-300 font-mono text-xs font-bold flex items-center justify-center shrink-0 mt-0.5">
                        0{idx + 1}
                      </span>
                      <div className="min-w-0">
                        <h3 className="font-display text-sm sm:text-base font-bold text-navy-900">
                          {item.item}
                        </h3>
                        <p className="text-xs sm:text-[13px] text-gray-600 mt-0.5">
                          {item.description}
                        </p>
                      </div>
                    </div>

                    <div className="text-right shrink-0">
                      <span className="font-mono text-sm sm:text-base font-bold text-navy-900 block">
                        {item.cost > 0 ? `Rs ${item.cost.toLocaleString()}` : "Direct"}
                      </span>
                      {sharePct !== null && (
                        <span className="font-mono text-[11px] font-semibold text-sky-700">
                          {sharePct}%
                        </span>
                      )}
                    </div>
                  </div>

                  {sharePct !== null && (
                    <div className="mt-3 w-full h-1.5 rounded-full bg-gray-200 overflow-hidden">
                      <div
                        className="h-full rounded-full bg-gradient-to-r from-navy-900 to-sky-500"
                        style={{ width: `${sharePct}%` }}
                      />
                    </div>
                  )}
                </div>
              );
            })}
          </Reveal>

          {/* Right: Interactive Sponsorship Calculator Card (5 cols) */}
          <Reveal variant="fade-right" delay={100} className="lg:col-span-5">
            <div className="rounded-2xl bg-trust-ribbon text-white p-6 sm:p-8 shadow-navy-lg border border-navy-700">
              <div className="flex items-center justify-between gap-2 pb-4 mb-5 border-b border-white/15">
                <div>
                  <span className="font-display text-[11px] font-semibold uppercase tracking-[0.14em] text-sky-300 block">
                    Interactive Impact Sponsor
                  </span>
                  <h3 className="font-display text-xl font-bold text-white">
                    {data.totalLabel}
                  </h3>
                </div>
                <ShieldCheck className="w-7 h-7 text-sky-300 shrink-0" aria-hidden="true" />
              </div>

              {/* Preset Impact Selector Buttons */}
              <p className="font-display text-xs font-semibold uppercase tracking-wider text-sky-200 mb-2.5">
                Choose Your Sponsorship Level
              </p>
              <div className="grid grid-cols-2 gap-2.5 mb-5">
                {data.presets.map((preset, idx) => {
                  const active = idx === selectedPresetIdx;
                  return (
                    <button
                      key={preset.label}
                      type="button"
                      onClick={() => setSelectedPresetIdx(idx)}
                      className={cn(
                        "p-3 rounded-lg border text-left transition-all cursor-pointer",
                        active
                          ? "bg-white text-navy-900 border-white shadow-md"
                          : "bg-white/10 text-white border-white/20 hover:bg-white/15"
                      )}
                    >
                      <span
                        className={cn(
                          "block font-display text-xs font-bold",
                          active ? "text-sky-700" : "text-sky-200"
                        )}
                      >
                        {preset.label}
                      </span>
                      <span className="block font-mono text-sm sm:text-base font-bold mt-0.5">
                        Rs {preset.amount.toLocaleString()}
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* Selected Impact Preview */}
              <div className="p-4 rounded-xl bg-navy-950/60 border border-white/15 mb-6">
                <span className="block text-[11px] font-display font-semibold uppercase tracking-wider text-sky-300">
                  Your Selected Impact
                </span>
                <p className="font-mono text-2xl font-bold text-white mt-0.5">
                  PKR {activePreset.amount.toLocaleString()}
                </p>
                <p className="text-xs sm:text-[13px] text-sky-100/90 mt-1">
                  {activePreset.impactText}
                </p>
              </div>

              {/* Guarantees */}
              <ul className="space-y-2.5 text-xs sm:text-[13px] text-sky-100/90 mb-6">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-sky-300 shrink-0" aria-hidden="true" />
                  100% allocated to {programme.name}
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-sky-300 shrink-0" aria-hidden="true" />
                  Unique TSF Donation ID sent via WhatsApp/SMS
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-sky-300 shrink-0" aria-hidden="true" />
                  Photo or official bank challan proof published
                </li>
              </ul>

              <Link
                href={`/donate?cause=${programme.id}&amount=${activePreset.amount}`}
                className="w-full inline-flex items-center justify-center gap-2 py-3.5 px-6 rounded-[6px] bg-sky-500 hover:bg-sky-400 text-white font-display font-bold text-sm sm:text-base shadow-lg transition-all hover:-translate-y-0.5"
              >
                <Heart className="w-4 h-4 fill-white/30" aria-hidden="true" />
                Sponsor Rs {activePreset.amount.toLocaleString()} Now
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

export function ProgrammeCost({ programmeId }: { programmeId: string }) {
  return (
    <ErrorBoundary fallback={null}>
      <ProgrammeCostContent programmeId={programmeId} />
    </ErrorBoundary>
  );
}
