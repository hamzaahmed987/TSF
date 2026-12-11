"use client";

import * as React from "react";
import Link from "next/link";
import {
  Banknote,
  Clock,
  HeartHandshake,
  ShieldAlert,
  Mail,
  Users,
  Scale,
  ArrowUpRight,
  ExternalLink,
  CheckCircle2,
} from "lucide-react";
import type { AdminOverviewResponse } from "@/lib/admin-api";
import { cn } from "@/lib/utils";

interface AdminOverviewProps {
  overview: AdminOverviewResponse | null;
  onNavigateTab: (tab: string) => void;
}

const STATUS_BADGE: Record<string, string> = {
  pending: "bg-amber-100 text-amber-800 border-amber-200",
  processing: "bg-sky-100 text-sky-800 border-sky-200",
  completed: "bg-emerald-100 text-emerald-800 border-emerald-200",
  failed: "bg-red-100 text-red-800 border-red-200",
  refunded: "bg-gray-100 text-gray-700 border-gray-200",
};

export function AdminOverview({ overview, onNavigateTab }: AdminOverviewProps) {
  if (!overview) {
    return (
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5">
        {Array.from({ length: 6 }).map((_, i) => (
          <div key={i} className="h-32 rounded-2xl bg-white border border-gray-200 animate-pulse" />
        ))}
      </div>
    );
  }

  const { kpis, ledgers, recentDonations } = overview;
  const totalLedgerPkr =
    ledgers.zakat.totalPkr + ledgers.sadqa.totalPkr + ledgers.general.totalPkr;

  const pct = (val: number) =>
    totalLedgerPkr > 0 ? Math.round((val / totalLedgerPkr) * 100) : 0;

  const statCards = [
    {
      label: "Total Pledged Donations",
      value: `Rs ${kpis.totalPledgedPkr.toLocaleString()}`,
      sub: `Verified: Rs ${kpis.verifiedDonationsPkr.toLocaleString()} (${kpis.totalDonationsCount} records)`,
      icon: Banknote,
      accent: "bg-navy-900 text-sky-300",
      tab: "donations",
    },
    {
      label: "Pending Verification",
      value: String(kpis.pendingDonationsCount),
      sub: "Bank slips & pledges awaiting review",
      icon: Clock,
      accent:
        kpis.pendingDonationsCount > 0
          ? "bg-amber-500 text-white"
          : "bg-emerald-600 text-white",
      tab: "donations",
    },
    {
      label: "Family Sponsorships",
      value: String(kpis.sponsorshipsCount),
      sub: `Active/Pledged: Rs ${kpis.activeSponsorshipsPkr.toLocaleString()}`,
      icon: HeartHandshake,
      accent: "bg-sky-500 text-white",
      tab: "sponsorships",
    },
    {
      label: "Accountability Concerns",
      value: String(kpis.openConcernsCount),
      sub: "Open or under Board review",
      icon: ShieldAlert,
      accent:
        kpis.openConcernsCount > 0
          ? "bg-red-600 text-white"
          : "bg-navy-800 text-sky-300",
      tab: "inbox",
    },
    {
      label: "Unread Contact Messages",
      value: String(kpis.newContactsCount),
      sub: `${kpis.newsletterCount} active newsletter subscribers`,
      icon: Mail,
      accent: "bg-sky-600 text-white",
      tab: "inbox",
    },
    {
      label: "Applications & Team",
      value: `${kpis.pendingApplicationsCount} pending`,
      sub: `${kpis.pendingVolunteersCount} volunteers • ${kpis.teamCount} admin/staff`,
      icon: Users,
      accent: "bg-navy-900 text-white",
      tab: "people",
    },
  ];

  return (
    <div className="space-y-6">
      {/* 6 KPI Stat Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5">
        {statCards.map((card) => {
          const Icon = card.icon;
          return (
            <button
              key={card.label}
              type="button"
              onClick={() => onNavigateTab(card.tab)}
              className="group text-left bg-white rounded-2xl border border-gray-200/90 p-5 shadow-xs hover:shadow-md hover:border-sky-300 transition-all cursor-pointer"
            >
              <div className="flex items-start justify-between gap-3">
                <div className="space-y-1 min-w-0">
                  <p className="font-display text-xs font-semibold uppercase tracking-wider text-gray-500">
                    {card.label}
                  </p>
                  <p className="font-mono text-2xl font-extrabold text-navy-900 truncate">
                    {card.value}
                  </p>
                </div>
                <div
                  className={cn(
                    "w-11 h-11 rounded-xl flex items-center justify-center shrink-0 shadow-xs",
                    card.accent
                  )}
                >
                  <Icon className="w-5 h-5" />
                </div>
              </div>
              <div className="mt-3 pt-3 border-t border-gray-100 flex items-center justify-between gap-2 text-xs text-gray-600">
                <span className="truncate">{card.sub}</span>
                <ArrowUpRight className="w-3.5 h-3.5 text-sky-600 shrink-0 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </div>
            </button>
          );
        })}
      </div>

      {/* Separate Ledger Health + Recent Donations */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Separate Ledgers Card (5 cols) */}
        <div className="lg:col-span-5 bg-white rounded-2xl border border-gray-200/90 p-6 shadow-xs space-y-5">
          <div className="flex items-center justify-between gap-2">
            <div>
              <h2 className="font-display text-base font-bold text-navy-900">
                Separate Fund Ledgers
              </h2>
              <p className="text-xs text-gray-500">
                Ring-fenced Zakat, Sadqa &amp; General inflows
              </p>
            </div>
            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-700 font-display text-[11px] font-bold">
              <Scale className="w-3 h-3" />
              0% Zakat Admin Cut
            </span>
          </div>

          <div className="space-y-4">
            {[
              {
                name: "Zakat Ledger (Meezan Zakat)",
                total: ledgers.zakat.totalPkr,
                count: ledgers.zakat.count,
                bar: "bg-navy-900",
                badge: "bg-navy-100 text-navy-900",
              },
              {
                name: "Sadqa Ledger (Meezan Sadqa)",
                total: ledgers.sadqa.totalPkr,
                count: ledgers.sadqa.count,
                bar: "bg-sky-500",
                badge: "bg-sky-100 text-sky-800",
              },
              {
                name: "General Ledger (HBL General)",
                total: ledgers.general.totalPkr,
                count: ledgers.general.count,
                bar: "bg-sky-300",
                badge: "bg-gray-100 text-gray-800",
              },
            ].map((ledger) => {
              const share = pct(ledger.total);
              return (
                <div key={ledger.name} className="space-y-1.5">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-display font-semibold text-navy-900">
                      {ledger.name}
                    </span>
                    <span className="font-mono font-bold text-navy-900">
                      Rs {ledger.total.toLocaleString()}{" "}
                      <span className="text-gray-400 font-normal">({ledger.count})</span>
                    </span>
                  </div>
                  <div className="h-2.5 rounded-full bg-gray-100 overflow-hidden">
                    <div
                      className={cn("h-full rounded-full transition-all duration-500", ledger.bar)}
                      style={{ width: `${Math.max(share, ledger.total > 0 ? 4 : 0)}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>

          <div className="p-3.5 rounded-xl bg-sky-50 border border-sky-200/80 text-xs text-navy-900 flex items-start gap-2.5">
            <CheckCircle2 className="w-4 h-4 text-sky-600 shrink-0 mt-0.5" />
            <span>
              All 16 Supabase tables are protected with Row-Level Security. Only
              authenticated Admin &amp; Staff sessions can read full records here.
            </span>
          </div>
        </div>

        {/* Recent Donations Feed (7 cols) */}
        <div className="lg:col-span-7 bg-white rounded-2xl border border-gray-200/90 p-6 shadow-xs flex flex-col">
          <div className="flex items-center justify-between gap-2 mb-4">
            <div>
              <h2 className="font-display text-base font-bold text-navy-900">
                Latest Incoming Donations
              </h2>
              <p className="text-xs text-gray-500">
                Real-time feed directly from Supabase
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigateTab("donations")}
              className="text-xs font-display font-bold text-sky-600 hover:text-navy-900 cursor-pointer"
            >
              View All →
            </button>
          </div>

          {recentDonations.length === 0 ? (
            <div className="flex-1 flex flex-col items-center justify-center py-10 text-center text-gray-500">
              <Banknote className="w-8 h-8 text-gray-300 mb-2" />
              <p className="font-display text-sm font-semibold text-navy-900">
                No donations recorded yet
              </p>
              <p className="text-xs mt-1">
                Submit a pledge on <Link href="/donate" className="text-sky-600 underline">/donate</Link> and it will appear here immediately.
              </p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead>
                  <tr className="border-b border-gray-100 text-gray-500 font-display uppercase tracking-wider text-[11px]">
                    <th className="py-2.5 pr-3">Tracking ID</th>
                    <th className="py-2.5 pr-3">Donor</th>
                    <th className="py-2.5 pr-3">Ledger / Cause</th>
                    <th className="py-2.5 pr-3 text-right">Amount</th>
                    <th className="py-2.5 text-right">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {recentDonations.map((d) => (
                    <tr key={d.donationId} className="hover:bg-surface/70">
                      <td className="py-3 pr-3 font-mono font-bold text-navy-900 whitespace-nowrap">
                        <Link
                          href={`/track?id=${encodeURIComponent(d.donationId)}`}
                          target="_blank"
                          className="inline-flex items-center gap-1 hover:text-sky-600"
                        >
                          {d.donationId}
                          <ExternalLink className="w-3 h-3 text-gray-400" />
                        </Link>
                      </td>
                      <td className="py-3 pr-3 font-medium text-navy-900">{d.donorName}</td>
                      <td className="py-3 pr-3 capitalize text-gray-600">
                        <span className="font-semibold text-navy-800">{d.fundType}</span> &bull;{" "}
                        {d.cause}
                      </td>
                      <td className="py-3 pr-3 text-right font-mono font-bold text-navy-900 whitespace-nowrap">
                        Rs {d.amountPkr.toLocaleString()}
                      </td>
                      <td className="py-3 text-right">
                        <span
                          className={cn(
                            "inline-flex px-2 py-0.5 rounded-full border font-display text-[10px] font-bold uppercase",
                            STATUS_BADGE[d.status] ?? "bg-gray-100 text-gray-700"
                          )}
                        >
                          {d.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
