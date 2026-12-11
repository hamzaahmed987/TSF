"use client";

import * as React from "react";
import { HeartHandshake, Save } from "lucide-react";
import { adminApi, type AdminSponsorship } from "@/lib/admin-api";
import { useToast } from "@/components/ui/toast";
import { cn } from "@/lib/utils";

interface AdminSponsorshipsProps {
  onMutated: () => void;
}

const STATUS_STYLE: Record<string, string> = {
  PLEDGED: "bg-amber-100 text-amber-800 border-amber-200",
  ACTIVE: "bg-emerald-100 text-emerald-800 border-emerald-200",
  PAUSED: "bg-sky-100 text-sky-800 border-sky-200",
  COMPLETED: "bg-navy-100 text-navy-900 border-navy-200",
  CANCELLED: "bg-red-100 text-red-700 border-red-200",
};

export function AdminSponsorships({ onMutated }: AdminSponsorshipsProps) {
  const toast = useToast();
  const [rows, setRows] = React.useState<AdminSponsorship[]>([]);
  const [loading, setLoading] = React.useState(true);
  const [edits, setEdits] = React.useState<
    Record<string, { status: string; familyCode: string }>
  >({});

  const load = React.useCallback(async () => {
    setLoading(true);
    try {
      const res = await adminApi.listSponsorships();
      setRows(res.data);
      const map: Record<string, { status: string; familyCode: string }> = {};
      for (const s of res.data) {
        map[s.sponsorshipId] = {
          status: s.status.toLowerCase(),
          familyCode: s.assignedFamilyCode ?? "",
        };
      }
      setEdits(map);
    } catch (err) {
      toast.error("Failed to load sponsorships", err instanceof Error ? err.message : "Error");
    } finally {
      setLoading(false);
    }
  }, [toast]);

  React.useEffect(() => {
    load();
  }, [load]);

  const handleSave = async (sponsorshipId: string) => {
    const draft = edits[sponsorshipId];
    if (!draft) return;
    try {
      await adminApi.updateSponsorship(sponsorshipId, {
        status: draft.status as "pledged" | "active" | "paused" | "completed" | "cancelled",
        assignedFamilyCode: draft.familyCode.trim().toUpperCase(),
      });
      toast.success("Sponsorship Updated", `${sponsorshipId} saved.`);
      load();
      onMutated();
    } catch (err) {
      toast.error("Update Failed", err instanceof Error ? err.message : "Error");
    }
  };

  if (loading) {
    return (
      <div className="bg-white rounded-2xl border border-gray-200 p-10 text-center text-sm text-gray-500">
        Loading family sponsorships...
      </div>
    );
  }

  if (rows.length === 0) {
    return (
      <div className="bg-white rounded-2xl border border-gray-200 p-12 text-center text-gray-500">
        <HeartHandshake className="w-9 h-9 text-gray-300 mx-auto mb-2" />
        <p className="font-display font-bold text-navy-900">No sponsorships yet</p>
        <p className="text-xs mt-1">Pledges submitted on /sponsor-family will appear here.</p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {rows.map((s) => {
        const draft = edits[s.sponsorshipId] ?? {
          status: s.status.toLowerCase(),
          familyCode: s.assignedFamilyCode ?? "",
        };
        return (
          <div
            key={s.id}
            className="bg-white rounded-2xl border border-gray-200/90 p-5 shadow-xs space-y-4"
          >
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-mono text-sm font-extrabold text-navy-900">
                    {s.sponsorshipId}
                  </span>
                  <span
                    className={cn(
                      "px-2.5 py-0.5 rounded-full border font-display text-[10px] font-bold uppercase",
                      STATUS_STYLE[s.status] ?? "bg-gray-100 text-gray-700"
                    )}
                  >
                    {s.status}
                  </span>
                  <span className="px-2 py-0.5 rounded bg-sky-50 border border-sky-200 font-display text-[10px] font-bold uppercase text-sky-800">
                    {s.fundType} &bull; {s.frequency === "MONTHLY" ? "Monthly" : "One-Time"}
                  </span>
                </div>
                <p className="text-xs text-gray-600 mt-1">
                  <strong>{s.donorName}</strong> &bull;{" "}
                  <span className="font-mono">{s.donorPhone}</span>
                  {s.donorEmail ? ` • ${s.donorEmail}` : ""}
                </p>
              </div>
              <div className="text-right">
                <p className="font-mono text-xl font-extrabold text-navy-900">
                  Rs {s.totalAmountPkr.toLocaleString()}
                </p>
                <p className="text-[11px] text-gray-400">
                  {new Date(s.createdAt).toLocaleDateString("en-PK", {
                    year: "numeric",
                    month: "short",
                    day: "numeric",
                  })}
                </p>
              </div>
            </div>

            <div className="flex flex-wrap gap-2">
              {s.items.map((item) => (
                <span
                  key={item.id}
                  className="px-3 py-1 rounded-lg bg-surface border border-gray-200 text-xs text-navy-900"
                >
                  <strong>{item.quantity}×</strong> {item.packageLabel}{" "}
                  <span className="font-mono text-gray-500">
                    (Rs {item.subtotalPkr.toLocaleString()})
                  </span>
                </span>
              ))}
            </div>

            <div className="pt-3 border-t border-gray-100 flex flex-wrap items-end gap-3">
              <div className="min-w-[200px] flex-1">
                <label className="block text-[11px] font-display font-bold uppercase text-gray-500 mb-1">
                  Anonymized Family Code (e.g. TSF-FAM-042)
                </label>
                <input
                  type="text"
                  value={draft.familyCode}
                  onChange={(e) =>
                    setEdits((prev) => ({
                      ...prev,
                      [s.sponsorshipId]: { ...draft, familyCode: e.target.value },
                    }))
                  }
                  placeholder="TSF-FAM-001"
                  className="w-full h-9 px-3 rounded-lg border border-gray-300 font-mono text-xs text-navy-900 uppercase"
                />
              </div>

              <div className="w-40">
                <label className="block text-[11px] font-display font-bold uppercase text-gray-500 mb-1">
                  Status
                </label>
                <select
                  value={draft.status}
                  onChange={(e) =>
                    setEdits((prev) => ({
                      ...prev,
                      [s.sponsorshipId]: { ...draft, status: e.target.value },
                    }))
                  }
                  className="w-full h-9 px-2.5 rounded-lg border border-gray-300 text-xs font-semibold bg-white text-navy-900"
                >
                  <option value="pledged">Pledged</option>
                  <option value="active">Active</option>
                  <option value="paused">Paused</option>
                  <option value="completed">Completed</option>
                  <option value="cancelled">Cancelled</option>
                </select>
              </div>

              <button
                type="button"
                onClick={() => handleSave(s.sponsorshipId)}
                className="h-9 px-4 rounded-lg bg-navy-900 hover:bg-sky-600 text-white font-display text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer"
              >
                <Save className="w-3.5 h-3.5" />
                Save
              </button>
            </div>
          </div>
        );
      })}
    </div>
  );
}
