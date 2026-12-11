"use client";

import * as React from "react";
import Link from "next/link";
import {
  Search,
  CheckCircle2,
  SlidersHorizontal,
  Download,
  ExternalLink,
  X,
  Send,
} from "lucide-react";
import { adminApi, type AdminDonation } from "@/lib/admin-api";
import { useToast } from "@/components/ui/toast";
import { cn } from "@/lib/utils";

interface AdminDonationsProps {
  onMutated: () => void;
}

const STATUS_STYLE: Record<string, string> = {
  PENDING: "bg-amber-100 text-amber-800 border-amber-200",
  PROCESSING: "bg-sky-100 text-sky-800 border-sky-200",
  COMPLETED: "bg-emerald-100 text-emerald-800 border-emerald-200",
  FAILED: "bg-red-100 text-red-800 border-red-200",
  REFUNDED: "bg-gray-100 text-gray-700 border-gray-200",
};

const FUND_STYLE: Record<string, string> = {
  ZAKAT: "bg-navy-900 text-white",
  SADQA: "bg-sky-500 text-white",
  GENERAL: "bg-gray-200 text-navy-900",
};

export function AdminDonations({ onMutated }: AdminDonationsProps) {
  const toast = useToast();
  const [donations, setDonations] = React.useState<AdminDonation[]>([]);
  const [loading, setLoading] = React.useState(true);
  const [search, setSearch] = React.useState("");
  const [statusFilter, setStatusFilter] = React.useState("");
  const [fundFilter, setFundFilter] = React.useState("");

  // Edit / Stage Modal state
  const [selected, setSelected] = React.useState<AdminDonation | null>(null);
  const [editStatus, setEditStatus] = React.useState<
    "pending" | "processing" | "completed" | "failed" | "refunded"
  >("completed");
  const [allocatedProgramme, setAllocatedProgramme] = React.useState("");
  const [fieldProofUrl, setFieldProofUrl] = React.useState("");
  const [adminNotes, setAdminNotes] = React.useState("");
  const [addTimeline, setAddTimeline] = React.useState(true);
  const [stage, setStage] = React.useState<
    "received" | "allocated" | "distributed" | "proof" | "thank_you"
  >("allocated");
  const [stageTitle, setStageTitle] = React.useState("Verified & Allocated to Programme Ledger");
  const [stageDesc, setStageDesc] = React.useState(
    "Bank transfer confirmed by TSF finance desk and ring-fenced for field disbursement."
  );
  const [saving, setSaving] = React.useState(false);

  const loadDonations = React.useCallback(async () => {
    setLoading(true);
    try {
      const res = await adminApi.listDonations({
        limit: 50,
        status: statusFilter || undefined,
        fundType: fundFilter || undefined,
        search: search.trim() || undefined,
      });
      setDonations(res.data);
    } catch (err) {
      toast.error("Failed to load donations", err instanceof Error ? err.message : "Error");
    } finally {
      setLoading(false);
    }
  }, [statusFilter, fundFilter, search, toast]);

  React.useEffect(() => {
    const timer = setTimeout(() => {
      loadDonations();
    }, 200);
    return () => clearTimeout(timer);
  }, [loadDonations]);

  const openManageModal = (d: AdminDonation) => {
    setSelected(d);
    setEditStatus(
      (d.status.toLowerCase() as "pending" | "processing" | "completed" | "failed" | "refunded") ||
        "completed"
    );
    setAllocatedProgramme(d.allocatedProgramme ?? d.cause);
    setFieldProofUrl(d.fieldProofUrl ?? "");
    setAdminNotes(d.adminNotes ?? "");
    setAddTimeline(true);
    setStage(d.status === "COMPLETED" ? "distributed" : "allocated");
    setStageTitle(
      d.status === "COMPLETED"
        ? "Disbursed to Verified Karachi Beneficiaries"
        : "Verified & Allocated to Programme Ledger"
    );
    setStageDesc(
      d.status === "COMPLETED"
        ? "Funds have been disbursed on the ground according to TSF verification standards."
        : "Transfer verified by TSF finance team and allocated to the designated programme."
    );
  };

  const handleQuickVerify = async (d: AdminDonation) => {
    try {
      await adminApi.updateDonation(d.donationId, {
        status: "completed",
        allocatedProgramme: d.cause,
        timelineEvent: {
          stage: "allocated",
          title: "Verified & Allocated to Programme Ledger",
          description: `Transfer of Rs ${d.amountPkr.toLocaleString()} verified by TSF admin and allocated to ${d.cause.toLowerCase()}.`,
        },
      });
      toast.success("Donation Verified", `${d.donationId} marked Completed & updated on /track.`);
      loadDonations();
      onMutated();
    } catch (err) {
      toast.error("Verification Failed", err instanceof Error ? err.message : "Error");
    }
  };

  const handleSaveModal = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selected) return;
    setSaving(true);
    try {
      await adminApi.updateDonation(selected.donationId, {
        status: editStatus,
        allocatedProgramme: allocatedProgramme.trim() || undefined,
        fieldProofUrl: fieldProofUrl.trim() || undefined,
        adminNotes: adminNotes.trim() || undefined,
        ...(addTimeline && stageTitle.trim() && stageDesc.trim()
          ? {
              timelineEvent: {
                stage,
                title: stageTitle.trim(),
                description: stageDesc.trim(),
                proofUrl: fieldProofUrl.trim() || undefined,
              },
            }
          : {}),
      });
      toast.success("Donation Updated", `${selected.donationId} saved and synced with /track.`);
      setSelected(null);
      loadDonations();
      onMutated();
    } catch (err) {
      toast.error("Update Failed", err instanceof Error ? err.message : "Error");
    } finally {
      setSaving(false);
    }
  };

  const handleExportCsv = () => {
    const headers = [
      "Donation ID",
      "Date",
      "Donor Name",
      "Phone",
      "Email",
      "Fund Ledger",
      "Cause",
      "Amount PKR",
      "Method",
      "Status",
    ];
    const rows = donations.map((d) => [
      d.donationId,
      d.createdAt.slice(0, 10),
      `"${d.donorName.replace(/"/g, '""')}"`,
      d.donorPhone,
      d.donorEmail || "",
      d.fundType,
      d.cause,
      d.amountPkr,
      d.paymentMethod,
      d.status,
    ]);
    const csv = [headers.join(","), ...rows.map((r) => r.join(","))].join("\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `tsf-donations-${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
    toast.success("Exported", "Donations CSV downloaded.");
  };

  return (
    <div className="space-y-5">
      {/* Filter Toolbar */}
      <div className="bg-white rounded-2xl border border-gray-200/90 p-4 shadow-xs flex flex-wrap items-center gap-3">
        <div className="relative flex-1 min-w-[220px]">
          <Search className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search Donation ID, donor name, phone, or email..."
            className="w-full h-10 pl-10 pr-3 rounded-lg border border-gray-200 text-sm text-navy-900 focus:outline-none focus:border-sky-500"
          />
        </div>

        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          className="h-10 px-3 rounded-lg border border-gray-200 text-xs font-display font-semibold text-navy-900 bg-white focus:outline-none focus:border-sky-500"
        >
          <option value="">All Statuses</option>
          <option value="pending">Pending</option>
          <option value="processing">Processing</option>
          <option value="completed">Completed</option>
          <option value="failed">Failed</option>
          <option value="refunded">Refunded</option>
        </select>

        <select
          value={fundFilter}
          onChange={(e) => setFundFilter(e.target.value)}
          className="h-10 px-3 rounded-lg border border-gray-200 text-xs font-display font-semibold text-navy-900 bg-white focus:outline-none focus:border-sky-500"
        >
          <option value="">All Fund Ledgers</option>
          <option value="zakat">Zakat Ledger</option>
          <option value="sadqa">Sadqa Ledger</option>
          <option value="general">General Ledger</option>
        </select>

        <button
          type="button"
          onClick={handleExportCsv}
          disabled={donations.length === 0}
          className="h-10 px-4 rounded-lg bg-navy-900 hover:bg-sky-600 text-white font-display text-xs font-bold inline-flex items-center gap-1.5 transition-colors disabled:opacity-50 cursor-pointer"
        >
          <Download className="w-3.5 h-3.5" />
          Export CSV
        </button>
      </div>

      {/* Table */}
      <div className="bg-white rounded-2xl border border-gray-200/90 shadow-xs overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs min-w-[920px]">
            <thead>
              <tr className="bg-navy-900 text-white font-display uppercase tracking-wider text-[11px]">
                <th className="px-4 py-3.5">Donation ID</th>
                <th className="px-4 py-3.5">Donor &amp; Contact</th>
                <th className="px-4 py-3.5">Ledger / Cause</th>
                <th className="px-4 py-3.5 text-right">Amount</th>
                <th className="px-4 py-3.5">Status</th>
                <th className="px-4 py-3.5">Stages</th>
                <th className="px-4 py-3.5 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {loading ? (
                <tr>
                  <td colSpan={7} className="px-4 py-10 text-center text-gray-500">
                    Loading live donations from Supabase...
                  </td>
                </tr>
              ) : donations.length === 0 ? (
                <tr>
                  <td colSpan={7} className="px-4 py-10 text-center text-gray-500">
                    No donations match your current filter.
                  </td>
                </tr>
              ) : (
                donations.map((d) => (
                  <tr key={d.id} className="hover:bg-sky-50/40 transition-colors">
                    <td className="px-4 py-3.5 whitespace-nowrap">
                      <Link
                        href={`/track?id=${encodeURIComponent(d.donationId)}`}
                        target="_blank"
                        className="font-mono font-bold text-navy-900 hover:text-sky-600 inline-flex items-center gap-1"
                      >
                        {d.donationId}
                        <ExternalLink className="w-3 h-3 text-gray-400" />
                      </Link>
                      <span className="block text-[10px] text-gray-400 mt-0.5">
                        {new Date(d.createdAt).toLocaleString("en-PK", {
                          month: "short",
                          day: "numeric",
                          hour: "2-digit",
                          minute: "2-digit",
                        })}
                      </span>
                    </td>
                    <td className="px-4 py-3.5">
                      <p className="font-semibold text-navy-900">{d.donorName}</p>
                      <p className="font-mono text-[11px] text-gray-500">{d.donorPhone}</p>
                      {d.donorEmail && <p className="text-[11px] text-gray-400">{d.donorEmail}</p>}
                    </td>
                    <td className="px-4 py-3.5 whitespace-nowrap">
                      <span
                        className={cn(
                          "inline-flex px-2 py-0.5 rounded font-display text-[10px] font-bold uppercase mr-1.5",
                          FUND_STYLE[d.fundType] ?? "bg-gray-100 text-gray-700"
                        )}
                      >
                        {d.fundType}
                      </span>
                      <span className="capitalize font-medium text-navy-800">
                        {d.cause.toLowerCase()}
                      </span>
                      <span className="block text-[10px] text-gray-400 mt-0.5 capitalize">
                        {d.paymentMethod.replace("_", " ").toLowerCase()} &bull;{" "}
                        {d.frequency === "MONTHLY" ? "Monthly" : "One-time"}
                      </span>
                    </td>
                    <td className="px-4 py-3.5 text-right font-mono font-extrabold text-navy-900 whitespace-nowrap">
                      Rs {d.amountPkr.toLocaleString()}
                    </td>
                    <td className="px-4 py-3.5 whitespace-nowrap">
                      <span
                        className={cn(
                          "inline-flex px-2.5 py-0.5 rounded-full border font-display text-[10px] font-bold uppercase",
                          STATUS_STYLE[d.status] ?? "bg-gray-100 text-gray-700"
                        )}
                      >
                        {d.status}
                      </span>
                    </td>
                    <td className="px-4 py-3.5 font-mono text-[11px] text-gray-600">
                      {d.timeline.length} / 5 logged
                    </td>
                    <td className="px-4 py-3.5 text-right whitespace-nowrap space-x-1.5">
                      {d.status !== "COMPLETED" && (
                        <button
                          type="button"
                          onClick={() => handleQuickVerify(d)}
                          className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-md bg-emerald-600 hover:bg-emerald-700 text-white font-display text-[11px] font-bold cursor-pointer"
                        >
                          <CheckCircle2 className="w-3.5 h-3.5" />
                          Verify
                        </button>
                      )}
                      <button
                        type="button"
                        onClick={() => openManageModal(d)}
                        className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-md bg-navy-900 hover:bg-sky-600 text-white font-display text-[11px] font-bold cursor-pointer"
                      >
                        <SlidersHorizontal className="w-3 h-3" />
                        Manage
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Manage & Advance Tracking Stage Modal */}
      {selected && (
        <div className="fixed inset-0 z-50 bg-navy-950/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl border border-gray-200 shadow-2xl w-full max-w-lg max-h-[90vh] overflow-y-auto">
            <div className="bg-navy-900 text-white px-6 py-4 flex items-center justify-between">
              <div>
                <p className="font-display text-[11px] font-bold uppercase tracking-wider text-sky-300">
                  Manage Donation &amp; Public Timeline
                </p>
                <h3 className="font-mono text-lg font-extrabold">{selected.donationId}</h3>
              </div>
              <button
                type="button"
                onClick={() => setSelected(null)}
                className="p-1.5 rounded-lg hover:bg-white/10 text-sky-200 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSaveModal} className="p-6 space-y-4">
              <div className="grid grid-cols-2 gap-3 text-xs p-3 rounded-xl bg-surface border border-gray-200">
                <div>
                  <span className="text-gray-500 block">Donor</span>
                  <span className="font-bold text-navy-900">{selected.donorName}</span>
                </div>
                <div>
                  <span className="text-gray-500 block">Amount &amp; Ledger</span>
                  <span className="font-mono font-bold text-navy-900">
                    Rs {selected.amountPkr.toLocaleString()} ({selected.fundType})
                  </span>
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-3">
                <div>
                  <label className="block label-trust mb-1">Donation Status</label>
                  <select
                    value={editStatus}
                    onChange={(e) =>
                      setEditStatus(
                        e.target.value as
                          | "pending"
                          | "processing"
                          | "completed"
                          | "failed"
                          | "refunded"
                      )
                    }
                    className="w-full h-10 px-3 rounded-lg border border-gray-300 text-sm text-navy-900 bg-white"
                  >
                    <option value="pending">Pending</option>
                    <option value="processing">Processing</option>
                    <option value="completed">Completed (Verified)</option>
                    <option value="failed">Failed</option>
                    <option value="refunded">Refunded</option>
                  </select>
                </div>
                <div>
                  <label className="block label-trust mb-1">Allocated Programme</label>
                  <input
                    type="text"
                    value={allocatedProgramme}
                    onChange={(e) => setAllocatedProgramme(e.target.value)}
                    placeholder="e.g. Lyari Dastarkhwan Batch #14"
                    className="w-full h-10 px-3 rounded-lg border border-gray-300 text-sm text-navy-900"
                  />
                </div>
              </div>

              <div>
                <label className="block label-trust mb-1">
                  Sanitized Proof URL (Optional — visible on /track)
                </label>
                <input
                  type="url"
                  value={fieldProofUrl}
                  onChange={(e) => setFieldProofUrl(e.target.value)}
                  placeholder="https://... (redacted challan or delivery photo)"
                  className="w-full h-10 px-3 rounded-lg border border-gray-300 text-sm text-navy-900"
                />
              </div>

              <div>
                <label className="block label-trust mb-1">Internal Admin Notes (Private)</label>
                <input
                  type="text"
                  value={adminNotes}
                  onChange={(e) => setAdminNotes(e.target.value)}
                  placeholder="Bank slip ref, staff verification note..."
                  className="w-full h-10 px-3 rounded-lg border border-gray-300 text-sm text-navy-900"
                />
              </div>

              <div className="pt-3 border-t border-gray-200 space-y-3">
                <label className="inline-flex items-center gap-2 text-xs font-display font-bold text-navy-900 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={addTimeline}
                    onChange={(e) => setAddTimeline(e.target.checked)}
                    className="rounded border-gray-300"
                  />
                  Push New Public Tracking Milestone to /track
                </label>

                {addTimeline && (
                  <div className="space-y-3 p-3.5 rounded-xl bg-sky-50 border border-sky-200">
                    <div>
                      <label className="block text-[11px] font-display font-bold uppercase text-navy-800 mb-1">
                        Tracking Stage
                      </label>
                      <select
                        value={stage}
                        onChange={(e) =>
                          setStage(
                            e.target.value as
                              | "received"
                              | "allocated"
                              | "distributed"
                              | "proof"
                              | "thank_you"
                          )
                        }
                        className="w-full h-9 px-3 rounded-md border border-sky-200 text-xs font-semibold bg-white text-navy-900"
                      >
                        <option value="allocated">2. Allocated to Programme Ledger</option>
                        <option value="distributed">3. Disbursed to Beneficiaries</option>
                        <option value="proof">4. Sanitized Proof Published</option>
                        <option value="thank_you">5. Impact Report Complete</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-[11px] font-display font-bold uppercase text-navy-800 mb-1">
                        Milestone Title
                      </label>
                      <input
                        type="text"
                        required
                        value={stageTitle}
                        onChange={(e) => setStageTitle(e.target.value)}
                        className="w-full h-9 px-3 rounded-md border border-sky-200 text-xs bg-white text-navy-900"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] font-display font-bold uppercase text-navy-800 mb-1">
                        Public Description (Never include beneficiary CNIC/address!)
                      </label>
                      <textarea
                        rows={2}
                        required
                        value={stageDesc}
                        onChange={(e) => setStageDesc(e.target.value)}
                        className="w-full p-2.5 rounded-md border border-sky-200 text-xs bg-white text-navy-900"
                      />
                    </div>
                  </div>
                )}
              </div>

              <div className="flex items-center justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setSelected(null)}
                  className="px-4 py-2 rounded-lg border border-gray-300 text-xs font-display font-semibold text-navy-800 hover:bg-gray-50 cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={saving}
                  className="inline-flex items-center gap-1.5 px-5 py-2 rounded-lg bg-navy-900 hover:bg-sky-600 text-white text-xs font-display font-bold cursor-pointer disabled:opacity-60"
                >
                  <Send className="w-3.5 h-3.5" />
                  {saving ? "Saving..." : "Save & Sync to /track"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
