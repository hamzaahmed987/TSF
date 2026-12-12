"use client";

import * as React from "react";
import { Copy, CheckCircle2, Landmark, MapPin, Hash, ShieldCheck } from "lucide-react";
import { BANK_ACCOUNTS } from "@/lib/constants";
import { ErrorBoundary } from "@/components/ui/error-boundary";
import { Reveal } from "@/components/ui/reveal";
import { useToast } from "@/components/ui/toast";

const ACCOUNT_BADGES: Record<string, { badge: string; note: string }> = {
  general: {
    badge: "General Fund",
    note: "Supports any TSF programme where need is highest",
  },
  zakat: {
    badge: "Dedicated Zakat",
    note: "Ring-fenced exclusively for Zakat-eligible recipients",
  },
  sadqa: {
    badge: "Dedicated Sadqa",
    note: "Separate account for voluntary Sadqa & Lillah",
  },
};

function TransparencyBankAccountsContent() {
  const toast = useToast();
  const [copiedKey, setCopiedKey] = React.useState<string | null>(null);

  const handleCopy = async (text: string, id: string, label: string) => {
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      await navigator.clipboard.writeText(text);
      setCopiedKey(id);
      toast.success("Copied to Clipboard", `${label} copied cleanly.`);
      setTimeout(() => setCopiedKey(null), 2000);
    }
  };

  return (
    <section
      id="bank-accounts"
      className="relative bg-trust-ribbon py-16 lg:py-20 text-white overflow-hidden"
      aria-labelledby="transparency-bank-heading"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-28 -right-24 w-80 h-80 rounded-full bg-sky-400/15 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-28 -left-24 w-80 h-80 rounded-full bg-sky-500/10 blur-3xl"
      />

      <div className="relative z-10 max-w-[1170px] mx-auto px-4">
        <Reveal variant="fade-up" className="text-center mb-10 lg:mb-14">
          <span className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-white/10 border border-sky-300/30 font-display text-xs font-semibold uppercase tracking-[0.15em] text-sky-200 mb-3">
            <Landmark className="w-3.5 h-3.5 text-sky-300" aria-hidden="true" />
            Official Institutional Accounts
          </span>
          <h2
            id="transparency-bank-heading"
            className="font-display text-2xl sm:text-4xl font-bold text-white leading-tight mb-3"
          >
            Verified Bank Account Details
          </h2>
          <p className="text-sm sm:text-base text-sky-100/85 max-w-2xl mx-auto">
            All three accounts are held directly in the name of Tarannum Saeed
            Foundation. Copy account numbers or IBANs with one click for Raast
            or bank transfer.
          </p>
        </Reveal>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {BANK_ACCOUNTS.map((account, idx) => {
            const meta = ACCOUNT_BADGES[account.type] ?? ACCOUNT_BADGES.general;
            const accCopied = copiedKey === `account-${account.type}`;
            const ibanCopied = copiedKey === `iban-${account.type}`;

            return (
              <Reveal key={account.type} variant="fade-up" delay={idx * 90} className="h-full">
                <article className="h-full bg-white text-navy-900 rounded-2xl shadow-2xl border border-white/20 overflow-hidden flex flex-col justify-between">
                  <div>
                    {/* Card Header Band */}
                    <div className="bg-navy-950 px-6 py-5 text-white flex items-start justify-between gap-3">
                      <div>
                        <span className="inline-block px-2.5 py-0.5 rounded bg-sky-500/25 border border-sky-400/40 font-display text-[10.5px] font-bold uppercase tracking-wider text-sky-200 mb-2">
                          {meta.badge}
                        </span>
                        <h3 className="font-display text-lg font-bold text-white leading-snug">
                          {account.bank}
                        </h3>
                        <p className="text-xs text-sky-200/80 mt-0.5">{meta.note}</p>
                      </div>
                      <div className="w-10 h-10 rounded-lg bg-white/10 flex items-center justify-center text-sky-300 shrink-0">
                        <Landmark className="w-5 h-5" aria-hidden="true" />
                      </div>
                    </div>

                    {/* Account Fields */}
                    <dl className="p-6 space-y-4 text-sm">
                      <div>
                        <dt className="font-display text-[11px] font-bold uppercase tracking-wider text-gray-500">
                          Account Title
                        </dt>
                        <dd className="font-display font-bold text-navy-900 mt-0.5">
                          {account.title}
                        </dd>
                      </div>

                      <div className="p-3 rounded-xl bg-surface border border-gray-200">
                        <dt className="font-display text-[10.5px] font-bold uppercase tracking-wider text-gray-500 flex items-center gap-1">
                          <Hash className="w-3 h-3 text-sky-600" aria-hidden="true" />
                          Account Number
                        </dt>
                        <dd className="font-mono text-sm font-bold text-navy-900 mt-0.5">
                          {account.accountNumber}
                        </dd>
                      </div>

                      <div className="p-3 rounded-xl bg-sky-50/70 border border-sky-200">
                        <dt className="font-display text-[10.5px] font-bold uppercase tracking-wider text-sky-700">
                          IBAN (For Raast &amp; International Wire)
                        </dt>
                        <dd className="font-mono text-xs sm:text-[13px] font-bold text-navy-900 mt-0.5 break-all">
                          {account.iban}
                        </dd>
                      </div>

                      <div className="flex items-start gap-2 text-xs text-gray-600">
                        <MapPin className="w-4 h-4 text-sky-600 shrink-0 mt-0.5" aria-hidden="true" />
                        <span>{account.branch}</span>
                      </div>
                    </dl>
                  </div>

                  {/* Action Buttons */}
                  <div className="px-6 pb-6 pt-2 grid grid-cols-2 gap-2.5">
                    <button
                      type="button"
                      onClick={() =>
                        handleCopy(
                          account.accountNumber,
                          `account-${account.type}`,
                          `${account.bank} Account Number`
                        )
                      }
                      className="inline-flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-lg bg-surface hover:bg-navy-900 text-navy-900 hover:text-white border border-gray-200 hover:border-navy-900 font-display text-xs font-semibold transition-colors cursor-pointer"
                    >
                      {accCopied ? (
                        <>
                          <CheckCircle2 className="w-3.5 h-3.5 text-sky-500" />
                          Copied
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5" />
                          Copy A/C
                        </>
                      )}
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        handleCopy(
                          account.iban,
                          `iban-${account.type}`,
                          `${account.bank} IBAN`
                        )
                      }
                      className="inline-flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-lg bg-navy-900 hover:bg-sky-600 text-white font-display text-xs font-semibold transition-colors cursor-pointer"
                    >
                      {ibanCopied ? (
                        <>
                          <CheckCircle2 className="w-3.5 h-3.5 text-sky-300" />
                          Copied
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5" />
                          Copy IBAN
                        </>
                      )}
                    </button>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>

        {/* Receipt Note */}
        <p className="mt-8 text-center text-xs sm:text-sm text-sky-200/85 inline-flex items-center justify-center gap-2 w-full">
          <ShieldCheck className="w-4 h-4 text-sky-300 shrink-0" aria-hidden="true" />
          After transferring, WhatsApp your transfer slip to receive your trackable TSF Donation ID within 24 hours.
        </p>
      </div>
    </section>
  );
}

export function TransparencyBankAccounts() {
  return (
    <ErrorBoundary fallback={null}>
      <TransparencyBankAccountsContent />
    </ErrorBoundary>
  );
}
