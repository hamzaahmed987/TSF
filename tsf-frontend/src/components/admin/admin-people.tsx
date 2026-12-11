"use client";

import * as React from "react";
import { FileText, HandHelping, ShieldCheck } from "lucide-react";
import {
  adminApi,
  type AdminApplication,
  type AdminVolunteer,
} from "@/lib/admin-api";
import { useToast } from "@/components/ui/toast";
import { cn } from "@/lib/utils";

interface AdminPeopleProps {
  onMutated: () => void;
}

export function AdminPeople({ onMutated }: AdminPeopleProps) {
  const toast = useToast();
  const [subTab, setSubTab] = React.useState<"applications" | "volunteers">("applications");
  const [applications, setApplications] = React.useState<AdminApplication[]>([]);
  const [volunteers, setVolunteers] = React.useState<AdminVolunteer[]>([]);
  const [loading, setLoading] = React.useState(true);
  const [notes, setNotes] = React.useState<Record<string, string>>({});

  const load = React.useCallback(async () => {
    setLoading(true);
    try {
      const [appRes, volRes] = await Promise.all([
        adminApi.listApplications(),
        adminApi.listVolunteers(),
      ]);
      setApplications(appRes.data);
      setVolunteers(volRes.data);
      const map: Record<string, string> = {};
      for (const a of appRes.data) {
        map[a.applicationId] = a.fieldSurveyNotes ?? "";
      }
      setNotes(map);
    } catch (err) {
      toast.error("Failed to load records", err instanceof Error ? err.message : "Error");
    } finally {
      setLoading(false);
    }
  }, [toast]);

  React.useEffect(() => {
    load();
  }, [load]);

  const reviewApp = async (
    applicationId: string,
    status: "under_review" | "approved" | "waitlisted" | "rejected"
  ) => {
    try {
      await adminApi.reviewApplication(applicationId, {
        status,
        fieldSurveyNotes: notes[applicationId] || undefined,
      });
      toast.success("Application Updated", `${applicationId} marked ${status.replace("_", " ")}.`);
      load();
      onMutated();
    } catch (err) {
      toast.error("Update Failed", err instanceof Error ? err.message : "Error");
    }
  };

  const updateVolunteer = async (
    volunteerId: string,
    status: "approved" | "active" | "inactive"
  ) => {
    try {
      await adminApi.updateVolunteer(volunteerId, { status });
      toast.success("Volunteer Updated", `${volunteerId} marked ${status}.`);
      load();
      onMutated();
    } catch (err) {
      toast.error("Update Failed", err instanceof Error ? err.message : "Error");
    }
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="inline-flex rounded-xl bg-white border border-gray-200 p-1 shadow-xs">
          <button
            type="button"
            onClick={() => setSubTab("applications")}
            className={cn(
              "px-4 py-2 rounded-lg font-display text-xs font-bold inline-flex items-center gap-2 transition-colors cursor-pointer",
              subTab === "applications"
                ? "bg-navy-900 text-white"
                : "text-navy-800 hover:bg-surface"
            )}
          >
            <FileText className="w-3.5 h-3.5" />
            Beneficiary Applications ({applications.length})
          </button>
          <button
            type="button"
            onClick={() => setSubTab("volunteers")}
            className={cn(
              "px-4 py-2 rounded-lg font-display text-xs font-bold inline-flex items-center gap-2 transition-colors cursor-pointer",
              subTab === "volunteers"
                ? "bg-navy-900 text-white"
                : "text-navy-800 hover:bg-surface"
            )}
          >
            <HandHelping className="w-3.5 h-3.5" />
            Karachi Volunteers ({volunteers.length})
          </button>
        </div>

        <span className="inline-flex items-center gap-1.5 text-[11px] font-display font-semibold text-navy-800 bg-sky-50 border border-sky-200 px-3 py-1.5 rounded-full">
          <ShieldCheck className="w-3.5 h-3.5 text-sky-600" />
          Confidential Beneficiary PII — Internal Staff Only
        </span>
      </div>

      {loading ? (
        <div className="bg-white rounded-2xl border border-gray-200 p-10 text-center text-sm text-gray-500">
          Loading records...
        </div>
      ) : subTab === "applications" ? (
        applications.length === 0 ? (
          <div className="bg-white rounded-2xl border border-gray-200 p-10 text-center text-sm text-gray-500">
            No beneficiary applications submitted yet.
          </div>
        ) : (
          <div className="space-y-4">
            {applications.map((a) => (
              <div
                key={a.id}
                className="bg-white rounded-2xl border border-gray-200/90 p-5 shadow-xs space-y-3"
              >
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-mono text-xs font-extrabold text-navy-900">
                        {a.applicationId}
                      </span>
                      <span className="px-2 py-0.5 rounded bg-navy-900 text-white font-display text-[10px] font-bold uppercase">
                        {a.type}
                      </span>
                      <span className="px-2 py-0.5 rounded-full bg-sky-100 text-sky-800 font-display text-[10px] font-bold uppercase">
                        {a.status.replace("_", " ")}
                      </span>
                    </div>
                    <p className="text-sm font-bold text-navy-900 mt-1">
                      {a.fullName} &bull;{" "}
                      <span className="font-mono text-xs text-gray-600">{a.cnic}</span>
                    </p>
                    <p className="text-xs text-gray-600">
                      {a.area}, Karachi &bull; {a.phone} &bull; Family of {a.familyMembers} &bull;
                      Monthly Income: Rs {a.monthlyIncome.toLocaleString()}
                    </p>
                  </div>
                  <span className="text-[11px] text-gray-400">
                    {new Date(a.createdAt).toLocaleDateString("en-PK")}
                  </span>
                </div>

                <div className="text-xs text-navy-900 bg-surface p-3 rounded-xl border border-gray-100 space-y-1">
                  <p>
                    <strong>Address:</strong> {a.address}
                  </p>
                  {a.rationReason && (
                    <p>
                      <strong>Ration Need:</strong> {a.rationReason}
                    </p>
                  )}
                  {a.studentName && (
                    <p>
                      <strong>Taleem Details:</strong> {a.studentName} — {a.institution} ({a.course}
                      , {a.semester}) &bull; Fee: Rs {(a.feeAmountPkr ?? 0).toLocaleString()}
                    </p>
                  )}
                  {a.courseInterest && (
                    <p>
                      <strong>Hunar Track:</strong> {a.courseInterest} ({a.educationLevel})
                    </p>
                  )}
                </div>

                <div className="flex flex-col sm:flex-row gap-2">
                  <input
                    type="text"
                    value={notes[a.applicationId] ?? ""}
                    onChange={(e) =>
                      setNotes((prev) => ({ ...prev, [a.applicationId]: e.target.value }))
                    }
                    placeholder="Field verification survey notes..."
                    className="flex-1 h-9 px-3 rounded-lg border border-gray-300 text-xs text-navy-900"
                  />
                  <div className="flex flex-wrap gap-1.5">
                    <button
                      type="button"
                      onClick={() => reviewApp(a.applicationId, "under_review")}
                      className="h-9 px-3 rounded-lg bg-sky-500 hover:bg-sky-600 text-white font-display text-xs font-bold cursor-pointer"
                    >
                      Under Review
                    </button>
                    <button
                      type="button"
                      onClick={() => reviewApp(a.applicationId, "approved")}
                      className="h-9 px-3 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white font-display text-xs font-bold cursor-pointer"
                    >
                      Approve
                    </button>
                    <button
                      type="button"
                      onClick={() => reviewApp(a.applicationId, "waitlisted")}
                      className="h-9 px-3 rounded-lg bg-amber-500 hover:bg-amber-600 text-white font-display text-xs font-bold cursor-pointer"
                    >
                      Waitlist
                    </button>
                    <button
                      type="button"
                      onClick={() => reviewApp(a.applicationId, "rejected")}
                      className="h-9 px-3 rounded-lg bg-red-600 hover:bg-red-700 text-white font-display text-xs font-bold cursor-pointer"
                    >
                      Reject
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )
      ) : volunteers.length === 0 ? (
        <div className="bg-white rounded-2xl border border-gray-200 p-10 text-center text-sm text-gray-500">
          No volunteer registrations yet.
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {volunteers.map((v) => (
            <div
              key={v.id}
              className="bg-white rounded-2xl border border-gray-200/90 p-5 shadow-xs space-y-3"
            >
              <div className="flex items-start justify-between gap-2">
                <div>
                  <span className="font-mono text-xs font-bold text-sky-700">{v.volunteerId}</span>
                  <h3 className="font-display text-sm font-bold text-navy-900">{v.fullName}</h3>
                  <p className="text-xs text-gray-600">
                    {v.area} &bull; {v.phone} &bull; {v.email}
                  </p>
                </div>
                <span className="px-2.5 py-0.5 rounded-full bg-sky-100 text-sky-800 font-display text-[10px] font-bold uppercase">
                  {v.status}
                </span>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {v.preferredRoles.map((r) => (
                  <span
                    key={r}
                    className="px-2 py-0.5 rounded bg-surface border border-gray-200 text-[11px] font-semibold capitalize text-navy-800"
                  >
                    {r}
                  </span>
                ))}
              </div>
              <p className="text-xs text-gray-600 leading-relaxed">{v.motivation}</p>
              <div className="flex items-center gap-2 pt-2 border-t border-gray-100">
                <button
                  type="button"
                  onClick={() => updateVolunteer(v.volunteerId, "approved")}
                  className="px-3 py-1.5 rounded-lg bg-sky-500 hover:bg-sky-600 text-white font-display text-xs font-bold cursor-pointer"
                >
                  Approve
                </button>
                <button
                  type="button"
                  onClick={() => updateVolunteer(v.volunteerId, "active")}
                  className="px-3 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white font-display text-xs font-bold cursor-pointer"
                >
                  Mark Active
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
