"use client";

import * as React from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import {
  Search,
  ShieldCheck,
  CheckCircle2,
  Clock,
  ChevronRight,
  ExternalLink,
  AlertCircle,
} from "lucide-react";
import { api, getErrorMessage } from "@/lib/api";
import type { DonationTracking } from "@/types";
import { ErrorBoundary } from "@/components/ui/error-boundary";
import { LANDING_IMAGES } from "@/lib/landing-images";
import { SmartImage } from "@/components/ui/smart-image";
import { cn } from "@/lib/utils";

function TrackPortalInner() {
  const searchParams = useSearchParams();
  const initialId = searchParams.get("id") || "";

  const [queryId, setQueryId] = React.useState(initialId);
  const [isLoading, setIsLoading] = React.useState(false);
  const [errorMessage, setErrorMessage] = React.useState<string | null>(null);
  const [tracking, setTracking] = React.useState<DonationTracking | null>(null);

  const performLookup = React.useCallback(async (idToLookup: string) => {
    const cleaned = idToLookup.trim().toUpperCase();
    if (!cleaned) return;

    setIsLoading(true);
    setErrorMessage(null);
    try {
      const data = await api.trackDonation(cleaned);
      setTracking(data);
    } catch (error) {
      setTracking(null);
      setErrorMessage(getErrorMessage(error));
    } finally {
      setIsLoading(false);
    }
  }, []);

  React.useEffect(() => {
    if (initialId.trim()) {
      performLookup(initialId);
    }
  }, [initialId, performLookup]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    performLookup(queryId);
  };

  return (
    <div className="bg-white">
      {/* Full-Bleed Tracking Hero */}
      <section className="relative overflow-hidden bg-navy-900 pt-12 pb-32 sm:pt-16 sm:pb-36">
        <div className="absolute inset-0 z-0" aria-hidden="true">
          <SmartImage
            src={LANDING_IMAGES.heroBanner}
            fallbackSrc="/images/hero/DASTARKHWAAN.jpg"
            alt="Track your donation at Tarannum Saeed Foundation"
            loading="eager"
            className="w-full h-full object-cover object-center scale-[1.02]"
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(180deg, rgba(6, 26, 46, 0.9) 0%, rgba(10, 37, 64, 0.88) 55%, rgba(6, 26, 46, 0.96) 100%)",
            }}
          />
        </div>

        <div className="relative z-10 max-w-[820px] mx-auto px-4 text-center space-y-4">
          <nav
            aria-label="Breadcrumb"
            className="inline-flex items-center gap-1.5 text-xs font-display font-medium text-sky-200/85"
          >
            <Link href="/" className="hover:text-white transition-colors">
              Home
            </Link>
            <ChevronRight className="w-3.5 h-3.5 text-sky-400" aria-hidden="true" />
            <span className="text-white font-semibold">Track Donation</span>
          </nav>

          <div>
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-sky-300/30 text-sky-200 font-display text-xs font-semibold uppercase tracking-[0.14em]">
              <ShieldCheck className="w-3.5 h-3.5 text-sky-300" aria-hidden="true" />
              Live Public Verification Ledger
            </span>
          </div>

          <h1 className="font-display text-3xl sm:text-5xl font-extrabold text-white leading-tight">
            Track Your Donation{" "}
            <span className="text-sky-300">Step by Step</span>
          </h1>
          <p className="text-sm sm:text-base text-sky-100/90 max-w-xl mx-auto">
            Enter your TSF Donation ID (e.g.{" "}
            <span className="font-mono text-white">TSF-20261211-XXXX</span>) to
            inspect live verification, ledger allocation, and sanitized proof.
          </p>
        </div>
      </section>

      {/* Overlapping Search & Live Timeline Card */}
      <section className="relative z-20 max-w-[860px] mx-auto px-4 pb-20">
        <div
          className="bg-white rounded-[20px] border border-navy-100 p-6 sm:p-8 lg:p-10 space-y-6"
          style={{
            marginTop: "-88px",
            boxShadow:
              "0 14px 42px -6px rgba(10, 37, 64, 0.25), 0 4px 12px -2px rgba(10, 37, 64, 0.1)",
          }}
        >
          <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3">
            <label htmlFor="track-donation-id" className="sr-only">
              Donation ID
            </label>
            <div className="relative flex-1">
              <Search
                className="w-4 h-4 text-gray-400 absolute left-4 top-1/2 -translate-y-1/2"
                aria-hidden="true"
              />
              <input
                id="track-donation-id"
                type="text"
                required
                value={queryId}
                onChange={(e) => setQueryId(e.target.value)}
                placeholder="Enter Donation ID (e.g. TSF-20261211-AB12)"
                className="w-full h-12 pl-11 pr-4 rounded-lg border-2 border-gray-200 font-mono text-sm font-bold text-navy-900 uppercase placeholder:normal-case placeholder:font-sans placeholder:font-normal focus:outline-none focus:border-sky-500 focus:ring-2 focus:ring-sky-500/20"
              />
            </div>
            <button
              type="submit"
              disabled={isLoading}
              className="h-12 px-7 rounded-lg bg-navy-900 hover:bg-sky-600 text-white font-display text-sm font-bold shadow-sm transition-colors disabled:opacity-60 cursor-pointer shrink-0"
            >
              {isLoading ? "Searching..." : "Track Donation"}
            </button>
          </form>

          {errorMessage && (
            <div className="p-4 rounded-xl bg-red-50 border border-red-200 text-red-800 text-sm flex items-start gap-2.5">
              <AlertCircle className="w-5 h-5 text-red-600 shrink-0 mt-0.5" />
              <div>
                <p className="font-display font-bold">Could Not Find Donation</p>
                <p className="text-xs mt-0.5">{errorMessage}</p>
              </div>
            </div>
          )}

          {tracking && (
            <div className="space-y-6 pt-2 animate-fade-in">
              {/* Summary Strip */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 p-4 rounded-xl bg-sky-50 border border-sky-200">
                <div>
                  <span className="block text-[11px] font-display font-semibold uppercase text-gray-500">
                    Donation ID
                  </span>
                  <span className="font-mono text-sm font-extrabold text-navy-900">
                    {tracking.donationId}
                  </span>
                </div>
                <div>
                  <span className="block text-[11px] font-display font-semibold uppercase text-gray-500">
                    Amount
                  </span>
                  <span className="font-mono text-sm font-extrabold text-navy-900">
                    PKR {tracking.amount.toLocaleString()}
                  </span>
                </div>
                <div>
                  <span className="block text-[11px] font-display font-semibold uppercase text-gray-500">
                    Ledger &amp; Cause
                  </span>
                  <span className="font-display text-sm font-bold text-navy-900 capitalize">
                    {tracking.fundType} &bull; {tracking.cause}
                  </span>
                </div>
                <div>
                  <span className="block text-[11px] font-display font-semibold uppercase text-gray-500">
                    Current Status
                  </span>
                  <span className="inline-flex items-center px-2.5 py-0.5 rounded-full bg-navy-900 text-white font-display text-xs font-bold uppercase mt-0.5">
                    {tracking.status}
                  </span>
                </div>
              </div>

              {/* 5-Stage Timeline */}
              <ol className="relative border-l-2 border-sky-200 ml-3 space-y-6">
                {tracking.timeline.map((event) => (
                  <li key={event.id} className="pl-6 relative">
                    <span
                      className={cn(
                        "w-6 h-6 rounded-full flex items-center justify-center absolute -left-[13px] top-0.5 border-2 border-white shadow-xs",
                        event.isCompleted
                          ? "bg-sky-500 text-white"
                          : "bg-gray-200 text-gray-500"
                      )}
                    >
                      {event.isCompleted ? (
                        <CheckCircle2 className="w-3.5 h-3.5" />
                      ) : (
                        <Clock className="w-3.5 h-3.5" />
                      )}
                    </span>

                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h2
                        className={cn(
                          "font-display text-sm sm:text-base font-bold",
                          event.isCompleted ? "text-navy-900" : "text-gray-500"
                        )}
                      >
                        {event.title}
                      </h2>
                      {event.date && (
                        <span className="font-mono text-[11px] text-gray-500">
                          {new Date(event.date).toLocaleDateString("en-PK", {
                            year: "numeric",
                            month: "short",
                            day: "numeric",
                          })}
                        </span>
                      )}
                    </div>
                    <p className="text-xs sm:text-sm text-gray-600 mt-1 leading-relaxed">
                      {event.description}
                    </p>
                    {event.proofUrl && (
                      <a
                        href={event.proofUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-xs font-display font-bold text-sky-600 hover:text-navy-900 mt-2"
                      >
                        View Sanitized Proof Document
                        <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                    )}
                  </li>
                ))}
              </ol>
            </div>
          )}

          {!tracking && !errorMessage && !isLoading && (
            <div className="text-center py-6 space-y-2 border-t border-gray-100">
              <p className="font-display text-sm font-bold text-navy-900">
                Privacy-First Public Tracking
              </p>
              <p className="text-xs text-gray-600 max-w-md mx-auto">
                Public tracking shows verification milestones and sanitized proof
                without ever exposing beneficiary CNICs, private addresses, or
                personal donor phone numbers.
              </p>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}

export function TrackPortal() {
  return (
    <ErrorBoundary fallback={null}>
      <React.Suspense
        fallback={
          <div className="min-h-[480px] bg-navy-900 flex items-center justify-center text-sky-200 font-display">
            Loading Tracking Ledger...
          </div>
        }
      >
        <TrackPortalInner />
      </React.Suspense>
    </ErrorBoundary>
  );
}
