"use client";

import * as React from "react";
import {
  CheckCircle2,
  ClipboardCheck,
  Utensils,
  Camera,
  Package,
  Home,
  RefreshCw,
  FileText,
  Landmark,
  FileCheck2,
  TrendingUp,
  UserCheck,
  GraduationCap,
  Wrench,
  Briefcase,
} from "lucide-react";
import { PROGRAMMES } from "@/lib/constants";
import { ErrorBoundary } from "@/components/ui/error-boundary";
import { SectionRibbon } from "@/components/ui/section-ribbon";
import { Reveal } from "@/components/ui/reveal";

interface StepItem {
  step: string;
  title: string;
  description: string;
  icon: React.ElementType;
}

const HOW_IT_WORKS_DATA: Record<string, StepItem[]> = {
  dastarkhwan: [
    {
      step: "01",
      title: "Ingredients Funded",
      description:
        "Your donation funds fresh flour, rice, lentils, oil, and vegetables sourced daily from local Karachi markets.",
      icon: CheckCircle2,
    },
    {
      step: "02",
      title: "Freshly Cooked Daily",
      description:
        "Meals are cooked fresh every morning in TSF community kitchens under strict hygiene standards.",
      icon: Utensils,
    },
    {
      step: "03",
      title: "Served with Dignity",
      description:
        "Guests dine respectfully in clean seating — no questions asked, no conditions, no shaming queues.",
      icon: ClipboardCheck,
    },
    {
      step: "04",
      title: "Photographed & Logged",
      description:
        "Every daily batch is photographed, timestamped, and linked to Donation IDs on our transparency portal.",
      icon: Camera,
    },
  ],
  ration: [
    {
      step: "01",
      title: "Door-to-Door Survey",
      description:
        "Field teams assess household size, income, and utility bills, reviewed by an independent committee.",
      icon: ClipboardCheck,
    },
    {
      step: "02",
      title: "15+ Essential Items Packed",
      description:
        "Each ration bag includes flour, basmati rice, lentils, cooking oil, sugar, and tea for 30 full days.",
      icon: Package,
    },
    {
      step: "03",
      title: "Discreet Doorstep Delivery",
      description:
        "Bags are delivered directly to the family's home every month — preserving neighborhood privacy.",
      icon: Home,
    },
    {
      step: "04",
      title: "6-Month Re-Verification",
      description:
        "Every family is re-verified semi-annually and offered Hunar training to graduate toward self-reliance.",
      icon: RefreshCw,
    },
  ],
  taleem: [
    {
      step: "01",
      title: "Admission & Challan Check",
      description:
        "Students submit their college/university admission letter, official fee challan, and family need form.",
      icon: FileText,
    },
    {
      step: "02",
      title: "Direct Institution Payment",
      description:
        "TSF transfers semester tuition directly to the college or university bank account — zero cash leakage.",
      icon: Landmark,
    },
    {
      step: "03",
      title: "Challan Published Online",
      description:
        "The stamped bank deposit slip and challan receipt are linked to your Donation ID for public verification.",
      icon: FileCheck2,
    },
    {
      step: "04",
      title: "Semester Progress Review",
      description:
        "Academic transcripts are reviewed each semester so dedicated students stay funded through graduation.",
      icon: TrendingUp,
    },
  ],
  hunar: [
    {
      step: "01",
      title: "Aptitude & Commitment",
      description:
        "Applicants are screened for readiness to earn, prioritizing women and youth from low-income Karachi homes.",
      icon: UserCheck,
    },
    {
      step: "02",
      title: "3-Month Hands-On Course",
      description:
        "Certified instructors deliver practical training in tailoring, IT/freelancing, culinary, or salon skills.",
      icon: GraduationCap,
    },
    {
      step: "03",
      title: "Startup Toolkit Provided",
      description:
        "Graduates receive essential work equipment (sewing machine, laptop, or craft kit) to start earning immediately.",
      icon: Wrench,
    },
    {
      step: "04",
      title: "Market Linkage & Tracking",
      description:
        "Three months of job placement or micro-enterprise mentorship tracked in our Graduate Income Tracker.",
      icon: Briefcase,
    },
  ],
};

function ProgrammeHowItWorksContent({ programmeId }: { programmeId: string }) {
  const programme = PROGRAMMES.find((p) => p.id === programmeId);
  const steps = HOW_IT_WORKS_DATA[programmeId];

  if (!programme || !steps) return null;

  return (
    <section
      className="bg-white py-16 lg:py-20"
      aria-labelledby="programme-how-it-works-heading"
    >
      <div className="max-w-[1170px] mx-auto px-4">
        <SectionRibbon
          id="programme-how-it-works-heading"
          prefix="How"
          emphasis={`${programme.shortName} Works`}
          subtitle="A clear, four-step operating process — documented at every stage so donors see real impact."
        />

        {/* Connected 4-Step Cards */}
        <div className="relative">
          {/* Desktop horizontal connector line */}
          <div
            aria-hidden="true"
            className="hidden lg:block absolute top-11 left-[12%] right-[12%] h-[2px] border-t-2 border-dashed border-sky-200 z-0"
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-6 relative z-10">
            {steps.map((item, idx) => {
              const Icon = item.icon;
              return (
                <Reveal key={item.step} variant="fade-up" delay={idx * 80} className="h-full">
                  <div className="relative h-full pt-5">
                    {/* Step Number Pill anchored cleanly on top border */}
                    <span className="absolute top-1 left-1/2 -translate-x-1/2 z-20 px-3 py-0.5 rounded-full bg-navy-900 text-sky-200 font-mono text-xs font-bold border-2 border-white shadow-sm">
                      STEP {item.step}
                    </span>

                    <div className="h-full bg-white rounded-xl border border-gray-200 hover:border-sky-400 hover:shadow-lg transition-all duration-300 hover:-translate-y-1 p-6 pt-8 text-center flex flex-col items-center">
                      <div className="w-14 h-14 rounded-full bg-sky-50 border border-sky-200 text-navy-900 flex items-center justify-center mb-4">
                        <Icon className="w-6 h-6 text-sky-600" aria-hidden="true" />
                      </div>
                      <h3 className="font-display text-base font-bold text-navy-900 mb-2">
                        {item.title}
                      </h3>
                      <p className="text-xs sm:text-[13.5px] text-gray-600 leading-relaxed">
                        {item.description}
                      </p>
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

export function ProgrammeHowItWorks({ programmeId }: { programmeId: string }) {
  return (
    <ErrorBoundary fallback={null}>
      <ProgrammeHowItWorksContent programmeId={programmeId} />
    </ErrorBoundary>
  );
}
