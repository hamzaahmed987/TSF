"use client";

import * as React from "react";
import { Mail, ShieldAlert, CheckCircle2, EyeOff } from "lucide-react";
import {
  adminApi,
  type AdminConcern,
  type AdminContactMessage,
} from "@/lib/admin-api";
import { useToast } from "@/components/ui/toast";
import { cn } from "@/lib/utils";

interface AdminInboxProps {
  onMutated: () => void;
}

export function AdminInbox({ onMutated }: AdminInboxProps) {
  const toast = useToast();
  const [subTab, setSubTab] = React.useState<"contacts" | "concerns">("contacts");
  const [contacts, setContacts] = React.useState<AdminContactMessage[]>([]);
  const [concerns, setConcerns] = React.useState<AdminConcern[]>([]);
  const [loading, setLoading] = React.useState(true);
  const [resolutions, setResolutions] = React.useState<Record<string, string>>({});

  const load = React.useCallback(async () => {
    setLoading(true);
    try {
      const [cRes, conRes] = await Promise.all([
        adminApi.listContacts(),
        adminApi.listConcerns(),
      ]);
      setContacts(cRes.data);
      setConcerns(conRes.data);
      const map: Record<string, string> = {};
      for (const item of conRes.data) {
        map[item.referenceId] = item.resolutionSummary ?? "";
      }
      setResolutions(map);
    } catch (err) {
      toast.error("Failed to load inbox", err instanceof Error ? err.message : "Error");
    } finally {
      setLoading(false);
    }
  }, [toast]);

  React.useEffect(() => {
    load();
  }, [load]);

  const updateContactStatus = async (
    referenceId: string,
    status: "new" | "in_progress" | "resolved"
  ) => {
    try {
      await adminApi.updateContact(referenceId, { status });
      toast.success("Message Updated", `${referenceId} marked ${status.replace("_", " ")}.`);
      load();
      onMutated();
    } catch (err) {
      toast.error("Update Failed", err instanceof Error ? err.message : "Error");
    }
  };

  const updateConcernStatus = async (
    referenceId: string,
    status: "open" | "investigating" | "resolved"
  ) => {
    try {
      await adminApi.updateConcern(referenceId, {
        status,
        resolutionSummary: resolutions[referenceId] || undefined,
      });
      toast.success("Concern Updated", `${referenceId} marked ${status}.`);
      load();
      onMutated();
    } catch (err) {
      toast.error("Update Failed", err instanceof Error ? err.message : "Error");
    }
  };

  return (
    <div className="space-y-5">
      <div className="inline-flex rounded-xl bg-white border border-gray-200 p-1 shadow-xs">
        <button
          type="button"
          onClick={() => setSubTab("contacts")}
          className={cn(
            "px-4 py-2 rounded-lg font-display text-xs font-bold inline-flex items-center gap-2 transition-colors cursor-pointer",
            subTab === "contacts"
              ? "bg-navy-900 text-white"
              : "text-navy-800 hover:bg-surface"
          )}
        >
          <Mail className="w-3.5 h-3.5" />
          Contact Messages ({contacts.length})
        </button>
        <button
          type="button"
          onClick={() => setSubTab("concerns")}
          className={cn(
            "px-4 py-2 rounded-lg font-display text-xs font-bold inline-flex items-center gap-2 transition-colors cursor-pointer",
            subTab === "concerns"
              ? "bg-navy-900 text-white"
              : "text-navy-800 hover:bg-surface"
          )}
        >
          <ShieldAlert className="w-3.5 h-3.5" />
          Accountability Concerns ({concerns.length})
        </button>
      </div>

      {loading ? (
        <div className="bg-white rounded-2xl border border-gray-200 p-10 text-center text-sm text-gray-500">
          Loading messages...
        </div>
      ) : subTab === "contacts" ? (
        contacts.length === 0 ? (
          <div className="bg-white rounded-2xl border border-gray-200 p-10 text-center text-gray-500 text-sm">
            No contact messages yet.
          </div>
        ) : (
          <div className="space-y-3">
            {contacts.map((c) => (
              <div
                key={c.id}
                className="bg-white rounded-2xl border border-gray-200/90 p-5 shadow-xs space-y-3"
              >
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-mono text-xs font-extrabold text-navy-900">
                        {c.referenceId}
                      </span>
                      <span className="px-2 py-0.5 rounded bg-sky-50 border border-sky-200 font-display text-[10px] font-bold uppercase text-sky-800">
                        {c.subject}
                      </span>
                      <span
                        className={cn(
                          "px-2 py-0.5 rounded-full font-display text-[10px] font-bold uppercase",
                          c.status === "RESOLVED"
                            ? "bg-emerald-100 text-emerald-800"
                            : c.status === "IN_PROGRESS"
                            ? "bg-sky-100 text-sky-800"
                            : "bg-amber-100 text-amber-800"
                        )}
                      >
                        {c.status.replace("_", " ")}
                      </span>
                    </div>
                    <p className="text-xs text-gray-600 mt-1">
                      <strong>{c.name}</strong>
                      {c.phone ? ` • ${c.phone}` : ""}
                      {c.email ? ` • ${c.email}` : ""}
                    </p>
                  </div>
                  <span className="text-[11px] text-gray-400">
                    {new Date(c.createdAt).toLocaleString("en-PK")}
                  </span>
                </div>

                <p className="text-sm text-navy-900 bg-surface p-3.5 rounded-xl border border-gray-100 leading-relaxed">
                  {c.message}
                </p>

                <div className="flex flex-wrap items-center gap-2">
                  {c.status !== "IN_PROGRESS" && c.status !== "RESOLVED" && (
                    <button
                      type="button"
                      onClick={() => updateContactStatus(c.referenceId, "in_progress")}
                      className="px-3 py-1.5 rounded-lg bg-sky-500 hover:bg-sky-600 text-white font-display text-xs font-bold cursor-pointer"
                    >
                      Mark In Progress
                    </button>
                  )}
                  {c.status !== "RESOLVED" && (
                    <button
                      type="button"
                      onClick={() => updateContactStatus(c.referenceId, "resolved")}
                      className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white font-display text-xs font-bold cursor-pointer"
                    >
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      Mark Resolved
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        )
      ) : concerns.length === 0 ? (
        <div className="bg-white rounded-2xl border border-gray-200 p-10 text-center text-gray-500 text-sm">
          No accountability concerns logged.
        </div>
      ) : (
        <div className="space-y-3">
          {concerns.map((item) => (
            <div
              key={item.id}
              className="bg-white rounded-2xl border border-gray-200/90 p-5 shadow-xs space-y-3"
            >
              <div className="flex flex-wrap items-start justify-between gap-2">
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-mono text-xs font-extrabold text-navy-900">
                      {item.referenceId}
                    </span>
                    {item.isAnonymous && (
                      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-navy-900 text-white font-display text-[10px] font-bold uppercase">
                        <EyeOff className="w-3 h-3" />
                        Anonymous
                      </span>
                    )}
                    <span className="px-2 py-0.5 rounded bg-sky-50 border border-sky-200 font-display text-[10px] font-bold uppercase text-sky-800">
                      {item.category.replace("_", " ")}
                    </span>
                    <span
                      className={cn(
                        "px-2 py-0.5 rounded-full font-display text-[10px] font-bold uppercase",
                        item.status === "RESOLVED"
                          ? "bg-emerald-100 text-emerald-800"
                          : item.status === "INVESTIGATING"
                          ? "bg-sky-100 text-sky-800"
                          : "bg-red-100 text-red-700"
                      )}
                    >
                      {item.status}
                    </span>
                  </div>
                  {!item.isAnonymous && (
                    <p className="text-xs text-gray-600 mt-1">
                      Reporter: <strong>{item.reporterName || "Not provided"}</strong>{" "}
                      {item.reporterContact ? `(${item.reporterContact})` : ""}
                    </p>
                  )}
                </div>
                <span className="text-[11px] text-gray-400">
                  {new Date(item.createdAt).toLocaleString("en-PK")}
                </span>
              </div>

              <p className="text-sm text-navy-900 bg-surface p-3.5 rounded-xl border border-gray-100 leading-relaxed">
                {item.details}
              </p>

              <div className="flex flex-col sm:flex-row gap-2">
                <input
                  type="text"
                  value={resolutions[item.referenceId] ?? ""}
                  onChange={(e) =>
                    setResolutions((prev) => ({
                      ...prev,
                      [item.referenceId]: e.target.value,
                    }))
                  }
                  placeholder="Board resolution summary / action taken..."
                  className="flex-1 h-9 px-3 rounded-lg border border-gray-300 text-xs text-navy-900"
                />
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => updateConcernStatus(item.referenceId, "investigating")}
                    className="h-9 px-3 rounded-lg bg-sky-500 hover:bg-sky-600 text-white font-display text-xs font-bold cursor-pointer"
                  >
                    Investigating
                  </button>
                  <button
                    type="button"
                    onClick={() => updateConcernStatus(item.referenceId, "resolved")}
                    className="h-9 px-3 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white font-display text-xs font-bold cursor-pointer"
                  >
                    Resolve
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
