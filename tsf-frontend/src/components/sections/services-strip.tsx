"use client";

import * as React from "react";
import Link from "next/link";
import {
  Utensils,
  Package,
  GraduationCap,
  Briefcase,
  Home,
  Coins,
  SearchCheck,
  FileCheck2,
  ClipboardList,
  TrendingUp,
  Soup,
  HeartHandshake,
} from "lucide-react";
import { ErrorBoundary } from "@/components/ui/error-boundary";
import { Reveal } from "@/components/ui/reveal";

const SERVICE_ITEMS = [
  { label: "Dastarkhwan Meals", icon: Utensils, href: "/programmes/dastarkhwan" },
  { label: "Monthly Ration", icon: Package, href: "/programmes/ration" },
  { label: "Taleem Fees", icon: GraduationCap, href: "/programmes/taleem" },
  { label: "Hunar Courses", icon: Briefcase, href: "/programmes/hunar" },
  { label: "Family Adoption", icon: Home, href: "/sponsor-family" },
  { label: "Zakat Ledger", icon: Coins, href: "/transparency" },
  { label: "Track Donation", icon: SearchCheck, href: "/track" },
  { label: "Direct Fee Proof", icon: FileCheck2, href: "/transparency" },
  { label: "Apply for Help", icon: ClipboardList, href: "/apply" },
  { label: "Income Tracker", icon: TrendingUp, href: "/impact" },
  { label: "Lyari Kitchen", icon: Soup, href: "/programmes/dastarkhwan" },
  { label: "Volunteer Team", icon: HeartHandshake, href: "/volunteer" },
] as const;

function ServicesStripContent() {
  return (
    <section
      className="bg-white py-6 lg:py-10 border-t border-gray-100 overflow-hidden"
      aria-label="TSF Programmes and Services"
    >
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
        <Reveal variant="fade-up" duration={550}>
          {/* Horizontal swipe strip on mobile; balanced 4/6/12 grid on sm+ */}
          <div className="flex overflow-x-auto snap-x snap-mandatory scroll-px-4 gap-3.5 pb-2 -mx-4 px-4 sm:mx-0 sm:px-0 sm:pb-0 sm:overflow-visible sm:grid sm:grid-cols-4 md:grid-cols-6 xl:grid-cols-12 sm:gap-y-6 sm:gap-x-2.5 items-start sm:justify-items-center [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            {SERVICE_ITEMS.map((item) => {
              const Icon = item.icon;
              return (
                <Link
                  key={item.label}
                  href={item.href}
                  className="group flex flex-col items-center text-center shrink-0 w-[78px] sm:w-full sm:max-w-[96px] snap-start focus:outline-none"
                >
                  <div className="w-[54px] h-[54px] sm:w-[62px] sm:h-[62px] rounded-full bg-navy-900 text-white flex items-center justify-center shadow-sm border border-navy-800 ring-4 ring-sky-50/80 group-hover:bg-sky-500 group-hover:border-sky-500 group-hover:ring-sky-100 group-hover:-translate-y-1 group-hover:shadow-md transition-all duration-200">
                    <Icon
                      className="w-5 h-5 sm:w-6 sm:h-6 stroke-[1.85] transition-transform duration-200 group-hover:scale-105"
                      aria-hidden="true"
                    />
                  </div>
                  <span className="mt-2.5 font-display text-[10.5px] sm:text-[11px] font-semibold text-navy-900 group-hover:text-sky-600 leading-[1.25] transition-colors">
                    {item.label}
                  </span>
                </Link>
              );
            })}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export function ServicesStrip() {
  return (
    <ErrorBoundary fallback={null}>
      <ServicesStripContent />
    </ErrorBoundary>
  );
}