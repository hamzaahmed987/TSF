"use client";

import * as React from "react";
import { BarChart3, Scale, Download, Save, Mail } from "lucide-react";
import {
  adminApi,
  type AdminNewsletterSubscriber,
  type UserRole,
} from "@/lib/admin-api";
import { api } from "@/lib/api";
import { useToast } from "@/components/ui/toast";

interface AdminLedgerProps {
  currentUserRole: UserRole;
  onMutated: () => void;
}

export function AdminLedger({ currentUserRole, onMutated }: AdminLedgerProps) {
  const toast = useToast();
  const isAdmin = currentUserRole === "admin";

  // Monthly Impact Form
  const [impact, setImpact] = React.useState({
    monthKey: "2026-12",
    monthLabel: "Dec 2026",
    mealsServed: 312,
    rationBags: 18,
    feesPaid: 2,
    hunarEnrolled: 8,
    hunarEarning: 5,
    zakatInPkr: 210000,
    sadqaInPkr: 145000,
    generalInPkr: 165000,
    programmeSpendPkr: 442000,
    operationalSpendPkr: 52000,
  });
  const [savingImpact, setSavingImpact] = React.useState(false);

  // Nisab Form
  const [nisab, setNisab] = React.useState({
    goldPerTolaPkr: 280000,
    silverPerTolaPkr: 3350,
    effectiveDate: new Date().toISOString().slice(0, 10),
    source: "Karachi Sarafa Market",
  });
  const [savingNisab, setSavingNisab] = React.useState(false);

  // Newsletter list
  const [subscribers, setSubscribers] = React.useState<AdminNewsletterSubscriber[]>([]);

  React.useEffect(() => {
    adminApi
      .listNewsletter()
      .then((res) => setSubscribers(res.data))
      .catch(() => {});

    api
      .getNisabValue()
      .then((data) => {
        setNisab((prev) => ({
          ...prev,
          goldPerTolaPkr: data.goldPerTola,
          silverPerTolaPkr: data.silverPerTola,
          effectiveDate: data.date || prev.effectiveDate,
          source: data.source || prev.source,
        }));
      })
      .catch(() => {});
  }, []);

  const handleSaveImpact = async (e: React.FormEvent) => {
    e.preventDefault();
    setSavingImpact(true);
    try {
      await adminApi.upsertMonthlyImpact({ ...impact, isPublished: true });
      toast.success(
        "Monthly Ledger Published",
        `${impact.monthLabel} is now live on /impact and /transparency.`
      );
      onMutated();
    } catch (err) {
      toast.error("Publish Failed", err instanceof Error ? err.message : "Error");
    } finally {
      setSavingImpact(false);
    }
  };

  const handleSaveNisab = async (e: React.FormEvent) => {
    e.preventDefault();
    setSavingNisab(true);
    try {
      await adminApi.upsertNisab(nisab);
      toast.success(
        "Nisab Rates Updated",
        `Live Zakat Calculator updated (Silver Nisab: Rs ${Math.round(
          nisab.silverPerTolaPkr * 52.5
        ).toLocaleString()}).`
      );
    } catch (err) {
      toast.error("Update Failed", err instanceof Error ? err.message : "Error");
    } finally {
      setSavingNisab(false);
    }
  };

  const handleExportNewsletter = () => {
    const csv = [
      "Email/Phone,Channel,Language,Source,Subscribed At",
      ...subscribers.map(
        (s) => `${s.emailOrPhone},${s.channel},${s.language},${s.source},${s.subscribedAt}`
      ),
    ].join("\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `tsf-newsletter-subscribers-${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Publish Monthly Impact (7 cols) */}
        <form
          onSubmit={handleSaveImpact}
          className="lg:col-span-7 bg-white rounded-2xl border border-gray-200/90 p-6 shadow-xs space-y-4"
        >
          <div className="flex items-center justify-between gap-2 pb-3 border-b border-gray-100">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-lg bg-navy-900 text-sky-300 flex items-center justify-center">
                <BarChart3 className="w-4 h-4" />
              </div>
              <div>
                <h2 className="font-display text-base font-bold text-navy-900">
                  Publish Monthly Impact &amp; Ledger
                </h2>
                <p className="text-xs text-gray-500">
                  Updates live tables on /impact &amp; /transparency
                </p>
              </div>
            </div>
            {!isAdmin && (
              <span className="text-[11px] font-display font-bold text-amber-700 bg-amber-50 px-2.5 py-1 rounded-full">
                Admin Only
              </span>
            )}
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 text-xs">
            <div>
              <label className="block font-display font-bold text-gray-600 mb-1">
                Month Key (YYYY-MM)
              </label>
              <input
                type="text"
                value={impact.monthKey}
                onChange={(e) => setImpact((p) => ({ ...p, monthKey: e.target.value }))}
                className="w-full h-9 px-3 rounded-lg border border-gray-300 font-mono text-navy-900"
              />
            </div>
            <div>
              <label className="block font-display font-bold text-gray-600 mb-1">
                Display Label
              </label>
              <input
                type="text"
                value={impact.monthLabel}
                onChange={(e) => setImpact((p) => ({ ...p, monthLabel: e.target.value }))}
                className="w-full h-9 px-3 rounded-lg border border-gray-300 text-navy-900"
              />
            </div>
            <div>
              <label className="block font-display font-bold text-gray-600 mb-1">
                Meals Served
              </label>
              <input
                type="number"
                min={0}
                value={impact.mealsServed}
                onChange={(e) =>
                  setImpact((p) => ({ ...p, mealsServed: Number(e.target.value) || 0 }))
                }
                className="w-full h-9 px-3 rounded-lg border border-gray-300 font-mono text-navy-900"
              />
            </div>
            <div>
              <label className="block font-display font-bold text-gray-600 mb-1">Ration Bags</label>
              <input
                type="number"
                min={0}
                value={impact.rationBags}
                onChange={(e) =>
                  setImpact((p) => ({ ...p, rationBags: Number(e.target.value) || 0 }))
                }
                className="w-full h-9 px-3 rounded-lg border border-gray-300 font-mono text-navy-900"
              />
            </div>
            <div>
              <label className="block font-display font-bold text-gray-600 mb-1">Fees Paid</label>
              <input
                type="number"
                min={0}
                value={impact.feesPaid}
                onChange={(e) =>
                  setImpact((p) => ({ ...p, feesPaid: Number(e.target.value) || 0 }))
                }
                className="w-full h-9 px-3 rounded-lg border border-gray-300 font-mono text-navy-900"
              />
            </div>
            <div>
              <label className="block font-display font-bold text-gray-600 mb-1">
                Hunar Enrolled / Earning
              </label>
              <div className="grid grid-cols-2 gap-1.5">
                <input
                  type="number"
                  min={0}
                  value={impact.hunarEnrolled}
                  onChange={(e) =>
                    setImpact((p) => ({ ...p, hunarEnrolled: Number(e.target.value) || 0 }))
                  }
                  className="w-full h-9 px-2 rounded-lg border border-gray-300 font-mono text-navy-900"
                />
                <input
                  type="number"
                  min={0}
                  value={impact.hunarEarning}
                  onChange={(e) =>
                    setImpact((p) => ({ ...p, hunarEarning: Number(e.target.value) || 0 }))
                  }
                  className="w-full h-9 px-2 rounded-lg border border-gray-300 font-mono text-navy-900"
                />
              </div>
            </div>
            <div>
              <label className="block font-display font-bold text-gray-600 mb-1">Zakat In (PKR)</label>
              <input
                type="number"
                min={0}
                value={impact.zakatInPkr}
                onChange={(e) =>
                  setImpact((p) => ({ ...p, zakatInPkr: Number(e.target.value) || 0 }))
                }
                className="w-full h-9 px-3 rounded-lg border border-gray-300 font-mono text-navy-900"
              />
            </div>
            <div>
              <label className="block font-display font-bold text-gray-600 mb-1">Sadqa In (PKR)</label>
              <input
                type="number"
                min={0}
                value={impact.sadqaInPkr}
                onChange={(e) =>
                  setImpact((p) => ({ ...p, sadqaInPkr: Number(e.target.value) || 0 }))
                }
                className="w-full h-9 px-3 rounded-lg border border-gray-300 font-mono text-navy-900"
              />
            </div>
            <div>
              <label className="block font-display font-bold text-gray-600 mb-1">
                General In (PKR)
              </label>
              <input
                type="number"
                min={0}
                value={impact.generalInPkr}
                onChange={(e) =>
                  setImpact((p) => ({ ...p, generalInPkr: Number(e.target.value) || 0 }))
                }
                className="w-full h-9 px-3 rounded-lg border border-gray-300 font-mono text-navy-900"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={!isAdmin || savingImpact}
            className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-lg bg-navy-900 hover:bg-sky-600 text-white font-display text-xs font-bold disabled:opacity-50 cursor-pointer"
          >
            <Save className="w-3.5 h-3.5" />
            {savingImpact ? "Publishing..." : "Save & Publish Monthly Record"}
          </button>
        </form>

        {/* Update Zakat Nisab Rates (5 cols) */}
        <form
          onSubmit={handleSaveNisab}
          className="lg:col-span-5 bg-white rounded-2xl border border-gray-200/90 p-6 shadow-xs space-y-4"
        >
          <div className="flex items-center gap-2.5 pb-3 border-b border-gray-100">
            <div className="w-9 h-9 rounded-lg bg-sky-500 text-white flex items-center justify-center">
              <Scale className="w-4 h-4" />
            </div>
            <div>
              <h2 className="font-display text-base font-bold text-navy-900">
                Zakat Nisab Rates (PKR / Tola)
              </h2>
              <p className="text-xs text-gray-500">Powers live Zakat Calculator on /donate</p>
            </div>
          </div>

          <div className="space-y-3 text-xs">
            <div>
              <label className="block font-display font-bold text-gray-600 mb-1">
                Gold per Tola (PKR)
              </label>
              <input
                type="number"
                value={nisab.goldPerTolaPkr}
                onChange={(e) =>
                  setNisab((p) => ({ ...p, goldPerTolaPkr: Number(e.target.value) || 0 }))
                }
                className="w-full h-10 px-3 rounded-lg border border-gray-300 font-mono text-sm font-bold text-navy-900"
              />
            </div>
            <div>
              <label className="block font-display font-bold text-gray-600 mb-1">
                Silver per Tola (PKR)
              </label>
              <input
                type="number"
                value={nisab.silverPerTolaPkr}
                onChange={(e) =>
                  setNisab((p) => ({ ...p, silverPerTolaPkr: Number(e.target.value) || 0 }))
                }
                className="w-full h-10 px-3 rounded-lg border border-gray-300 font-mono text-sm font-bold text-navy-900"
              />
            </div>
            <div>
              <label className="block font-display font-bold text-gray-600 mb-1">
                Effective Date
              </label>
              <input
                type="date"
                value={nisab.effectiveDate}
                onChange={(e) => setNisab((p) => ({ ...p, effectiveDate: e.target.value }))}
                className="w-full h-10 px-3 rounded-lg border border-gray-300 font-mono text-navy-900"
              />
            </div>

            <div className="p-3 rounded-xl bg-sky-50 border border-sky-200 font-mono text-[11px] text-navy-900 space-y-1">
              <p>Silver Nisab (52.5 tola): Rs {Math.round(nisab.silverPerTolaPkr * 52.5).toLocaleString()}</p>
              <p>Gold Nisab (7.5 tola): Rs {Math.round(nisab.goldPerTolaPkr * 7.5).toLocaleString()}</p>
            </div>
          </div>

          <button
            type="submit"
            disabled={!isAdmin || savingNisab}
            className="w-full inline-flex items-center justify-center gap-1.5 px-5 py-2.5 rounded-lg bg-sky-500 hover:bg-navy-900 text-white font-display text-xs font-bold disabled:opacity-50 cursor-pointer transition-colors"
          >
            <Save className="w-3.5 h-3.5" />
            {savingNisab ? "Updating..." : "Update Live Nisab Rates"}
          </button>
        </form>
      </div>

      {/* Newsletter Subscribers */}
      <div className="bg-white rounded-2xl border border-gray-200/90 p-6 shadow-xs space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2.5">
            <Mail className="w-5 h-5 text-sky-600" />
            <div>
              <h2 className="font-display text-base font-bold text-navy-900">
                Newsletter &amp; Monthly Report Subscribers ({subscribers.length})
              </h2>
              <p className="text-xs text-gray-500">Opted-in email &amp; WhatsApp readers</p>
            </div>
          </div>
          <button
            type="button"
            onClick={handleExportNewsletter}
            disabled={subscribers.length === 0}
            className="px-3.5 py-2 rounded-lg bg-navy-900 hover:bg-sky-600 text-white font-display text-xs font-bold inline-flex items-center gap-1.5 disabled:opacity-50 cursor-pointer"
          >
            <Download className="w-3.5 h-3.5" />
            Export CSV
          </button>
        </div>

        {subscribers.length === 0 ? (
          <p className="text-xs text-gray-500 py-4">No subscribers yet.</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="border-b border-gray-200 text-gray-500 font-display uppercase text-[11px]">
                  <th className="py-2 pr-3">Email / WhatsApp</th>
                  <th className="py-2 pr-3">Channel</th>
                  <th className="py-2 pr-3">Source</th>
                  <th className="py-2 text-right">Subscribed</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {subscribers.map((s) => (
                  <tr key={s.id}>
                    <td className="py-2.5 pr-3 font-mono font-semibold text-navy-900">
                      {s.emailOrPhone}
                    </td>
                    <td className="py-2.5 pr-3">
                      <span className="px-2 py-0.5 rounded bg-sky-50 text-sky-800 font-display text-[10px] font-bold uppercase">
                        {s.channel}
                      </span>
                    </td>
                    <td className="py-2.5 pr-3 text-gray-600">{s.source}</td>
                    <td className="py-2.5 text-right text-gray-400">
                      {new Date(s.subscribedAt).toLocaleDateString("en-PK")}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
