"use client";

import * as React from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import {
  ChevronRight,
  Heart,
  ShieldCheck,
  Utensils,
  Package,
  GraduationCap,
  Briefcase,
  Scale,
  HandHeart,
  Building2,
  Smartphone,
  CreditCard,
  Banknote,
  Copy,
  CheckCircle2,
  Sparkles,
  MessageCircle,
  Calculator,
} from "lucide-react";
import {
  BANK_ACCOUNTS,
  CONTACT,
  FUND_TYPES,
  VALIDATION,
} from "@/lib/constants";
import { LANDING_IMAGES } from "@/lib/landing-images";
import { ErrorBoundary } from "@/components/ui/error-boundary";
import { SmartImage } from "@/components/ui/smart-image";
import { useToast } from "@/components/ui/toast";
import { api, getErrorMessage, type CreateDonationPayload } from "@/lib/api";
import { cn } from "@/lib/utils";

const PORTAL_CAUSES = [
  { value: "dastarkhwan", label: "Dastarkhwan Meals", hint: "Rs 200 / meal", icon: Utensils },
  { value: "ration", label: "Monthly Ration", hint: "Rs 9,000 / family", icon: Package },
  { value: "taleem", label: "Taleem Edu Fees", hint: "Direct challan", icon: GraduationCap },
  { value: "hunar", label: "Hunar Skills", hint: "Rs 5,000 / share", icon: Briefcase },
  { value: "zakat", label: "Zakat (Separate)", hint: "100% eligible", icon: Scale },
  { value: "sadqa", label: "Sadqa / General", hint: "Most urgent need", icon: HandHeart },
] as const;

const PRESET_AMOUNTS = [500, 1000, 2500, 5000, 9000, 15000, 35000] as const;

const PAYMENT_METHODS = [
  { value: "bank_transfer", label: "Bank Transfer / Raast", icon: Building2 },
  { value: "jazzcash", label: "JazzCash", icon: Smartphone },
  { value: "easypaisa", label: "Easypaisa", icon: Smartphone },
  { value: "card", label: "Credit / Debit Card", icon: CreditCard },
  { value: "cash", label: "Cash / Doorstep Pickup", icon: Banknote },
] as const;

function computeImpactText(cause: string, amount: number): string {
  if (amount < 100) return "Enter at least Rs 100 to view your direct field impact.";
  switch (cause) {
    case "dastarkhwan": {
      const meals = Math.max(1, Math.floor(amount / 200));
      return `Serves approx. ${meals} hot, freshly cooked ${meals === 1 ? "meal" : "meals"} in Karachi.`;
    }
    case "ration": {
      if (amount >= 9000) {
        const fams = Math.floor(amount / 9000);
        return `Provides ${fams} complete 30-day family ration ${fams === 1 ? "bag" : "bags"} (feeds ${fams * 6} people).`;
      }
      const days = Math.max(1, Math.round((amount / 9000) * 30));
      return `Covers approx. ${days} days of household groceries for a verified family.`;
    }
    case "taleem":
      return `Wired directly to a college/university bank account with published fee challan.`;
    case "hunar":
      return amount >= 12000
        ? `Funds vocational training & starter toolkit so a trainee can earn monthly income.`
        : `Supports hands-on Hunar workshop materials for a trainee in Korangi.`;
    case "zakat":
      return `100% ring-fenced in TSF's separate Meezan Bank Zakat ledger for eligible families.`;
    default:
      return `Allocated transparently to the most urgent Karachi relief need with a Donation ID.`;
  }
}

export interface ZakatPrefill {
  amount: number;
  nonce: number;
}

function DonatePortalInner({ zakatPrefill }: { zakatPrefill?: ZakatPrefill | null }) {
  const searchParams = useSearchParams();
  const toast = useToast();

  const initialCause = searchParams.get("cause") || "dastarkhwan";
  const initialAmount = searchParams.get("amount") || "5000";
  const initialFreq =
    searchParams.get("frequency") === "monthly" ? "monthly" : "one-time";
  const initialFund = searchParams.get("fund") || "zakat";

  const [cause, setCause] = React.useState(
    PORTAL_CAUSES.some((c) => c.value === initialCause) ? initialCause : "dastarkhwan"
  );
  const [amount, setAmount] = React.useState(initialAmount);
  const [frequency, setFrequency] = React.useState<"one-time" | "monthly">(initialFreq);
  const [fundType, setFundType] = React.useState(
    FUND_TYPES.some((f) => f.value === initialFund) ? initialFund : "zakat"
  );
  const [paymentMethod, setPaymentMethod] = React.useState("bank_transfer");

  const [donorName, setDonorName] = React.useState("");
  const [donorPhone, setDonorPhone] = React.useState("");
  const [donorEmail, setDonorEmail] = React.useState("");
  const [donorNote, setDonorNote] = React.useState("");

  const [copiedKey, setCopiedKey] = React.useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = React.useState(false);
  const [receiptId, setReceiptId] = React.useState<string | null>(null);

  React.useEffect(() => {
    if (!zakatPrefill || zakatPrefill.amount < 100) return;
    setAmount(String(zakatPrefill.amount));
    setCause("zakat");
    setFundType("zakat");
    setFrequency("one-time");
    setReceiptId(null);
    toast.success(
      "Zakat Amount Loaded",
      `PKR ${zakatPrefill.amount.toLocaleString()} pre-filled into your Zakat donation.`
    );
  }, [zakatPrefill, toast]);

  const numericAmount = parseFloat(amount) || 0;
  const activeCauseLabel =
    PORTAL_CAUSES.find((c) => c.value === cause)?.label ?? "General Relief";
  const matchingAccount =
    BANK_ACCOUNTS.find((a) => a.type === fundType) ?? BANK_ACCOUNTS[0];

  const handleCopy = async (text: string, key: string, label: string) => {
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      await navigator.clipboard.writeText(text);
      setCopiedKey(key);
      toast.success("Copied", `${label} copied to clipboard.`);
      setTimeout(() => setCopiedKey(null), 2000);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (numericAmount < VALIDATION.minDonationAmount) {
      toast.error(
        "Invalid Amount",
        `Minimum donation is Rs ${VALIDATION.minDonationAmount.toLocaleString()}.`
      );
      return;
    }
    if (!donorName.trim() || !donorPhone.trim()) {
      toast.error(
        "Required Details",
        "Please enter your full name and phone/WhatsApp number for your Donation ID."
      );
      return;
    }

    setIsSubmitting(true);
    try {
      const apiCause: CreateDonationPayload["cause"] =
        cause === "sadqa" ? "dastarkhwan" : (cause as CreateDonationPayload["cause"]);
      const apiFundType: CreateDonationPayload["fundType"] =
        cause === "zakat"
          ? "zakat"
          : cause === "sadqa"
          ? "sadqa"
          : (fundType as CreateDonationPayload["fundType"]);

      const result = await api.createDonation({
        cause: apiCause,
        amount: Math.round(numericAmount),
        frequency,
        fundType: apiFundType,
        donorName: donorName.trim(),
        donorPhone: donorPhone.trim(),
        donorEmail: donorEmail.trim() || undefined,
        isAnonymous: false,
        paymentMethod: paymentMethod as CreateDonationPayload["paymentMethod"],
        transactionRef: donorNote.trim() || undefined,
      });

      setReceiptId(result.donationId);
      toast.success("Donation Recorded!", `Your live trackable ID is ${result.donationId}.`);
    } catch (error) {
      toast.error("Could Not Record Donation", getErrorMessage(error));
    } finally {
      setIsSubmitting(false);
    }
  };

  const whatsappUrl = `https://wa.me/${CONTACT.whatsapp.replace(
    /[^0-9]/g,
    ""
  )}?text=${encodeURIComponent(
    `Assalam-o-Alaikum TSF! Donation ID: ${
      receiptId ?? ""
    } | Amount: PKR ${numericAmount.toLocaleString()} | Cause: ${activeCauseLabel} | Fund: ${fundType.toUpperCase()} (${frequency}) | Donor: ${donorName}`
  )}`;

  return (
    <div id="donate-portal-top" className="relative bg-white">
      {/* Full-Bleed Donation Hero */}
      <section
        className="relative overflow-hidden bg-navy-900 pt-12 pb-36 sm:pt-16 sm:pb-40 lg:pt-20 lg:pb-44"
        aria-labelledby="donate-hero-heading"
      >
        <div className="absolute inset-0 z-0" aria-hidden="true">
          <SmartImage
            src={LANDING_IMAGES.heroBanner}
            fallbackSrc="/images/hero/DASTARKHWAAN.jpg"
            alt="Donate to Tarannum Saeed Foundation in Karachi"
            loading="eager"
            className="w-full h-full object-cover object-center scale-[1.02]"
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(180deg, rgba(6, 26, 46, 0.9) 0%, rgba(10, 37, 64, 0.87) 55%, rgba(6, 26, 46, 0.95) 100%)",
            }}
          />
        </div>

        <div className="relative z-10 max-w-[920px] mx-auto px-4 text-center space-y-4 animate-slide-up">
          <nav
            aria-label="Breadcrumb"
            className="inline-flex items-center gap-1.5 text-xs font-display font-medium text-sky-200/85"
          >
            <Link href="/" className="hover:text-white transition-colors">
              Home
            </Link>
            <ChevronRight className="w-3.5 h-3.5 text-sky-400" aria-hidden="true" />
            <span className="text-white font-semibold">Donate Online</span>
          </nav>

          <div>
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-sky-300/30 text-sky-200 font-display text-[11px] sm:text-xs font-semibold uppercase tracking-[0.14em]">
              <ShieldCheck className="w-3.5 h-3.5 text-sky-300" aria-hidden="true" />
              Separate Zakat &amp; Sadqa Ledgers &bull; Trackable Receipt ID
            </span>
          </div>

          <h1
            id="donate-hero-heading"
            className="font-display text-3xl sm:text-5xl lg:text-[46px] font-extrabold text-white leading-[1.14] tracking-tight"
          >
            Give With Confidence.{" "}
            <span className="text-sky-300">Track Every Rupee.</span>
          </h1>

          <p className="text-sm sm:text-base text-sky-100/90 max-w-2xl mx-auto leading-relaxed">
            No account needed — choose your programme, fund type, and amount in
            seconds. Every donation generates a unique TSF Donation ID with
            WhatsApp confirmation and published proof.
          </p>

          <div className="pt-1">
            <a
              href="#zakat-calculator"
              className="inline-flex items-center gap-1.5 text-xs font-display font-bold uppercase tracking-wider text-sky-300 hover:text-white transition-colors"
            >
              <Calculator className="w-4 h-4" aria-hidden="true" />
              Need to calculate your 2.5% Zakat first? Jump to Zakat Calculator ↓
            </a>
          </div>
        </div>
      </section>

      {/* Overlapping Elevated 12-Col Express Donation Hub */}
      <div className="relative z-20 max-w-[1170px] mx-auto px-4 pb-16">
        <div
          className="bg-white rounded-[20px] border border-navy-100/90 p-5 sm:p-8 lg:p-10"
          style={{
            marginTop: "-96px",
            boxShadow:
              "0 14px 42px -6px rgba(10, 37, 64, 0.25), 0 4px 12px -2px rgba(10, 37, 64, 0.1)",
          }}
        >
          <form onSubmit={handleSubmit} className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left Column: Express Controls (7 cols) */}
            <div className="lg:col-span-7 space-y-6">
              {/* Row 1: Giving Schedule & Fund Classification */}
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <span className="block label-trust mb-2">1. Giving Frequency</span>
                  <div className="grid grid-cols-2 gap-1.5 p-1 rounded-lg bg-surface border border-gray-200">
                    {(["one-time", "monthly"] as const).map((freq) => (
                      <button
                        key={freq}
                        type="button"
                        onClick={() => setFrequency(freq)}
                        className={cn(
                          "py-2 rounded-md font-display text-xs font-bold transition-all cursor-pointer",
                          frequency === freq
                            ? "bg-navy-900 text-white shadow-xs"
                            : "text-navy-800 hover:text-sky-700"
                        )}
                      >
                        {freq === "one-time" ? "One-Time" : "Monthly"}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <span className="block label-trust mb-2">2. Fund Classification</span>
                  <div className="grid grid-cols-3 gap-1.5 p-1 rounded-lg bg-sky-50 border border-sky-200">
                    {FUND_TYPES.map((ft) => (
                      <button
                        key={ft.value}
                        type="button"
                        onClick={() => setFundType(ft.value)}
                        className={cn(
                          "py-2 rounded-md font-display text-xs font-bold transition-all cursor-pointer",
                          fundType === ft.value
                            ? "bg-sky-500 text-white shadow-xs"
                            : "text-navy-800 hover:text-sky-700"
                        )}
                      >
                        {ft.label}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Row 2: Cause Selector (3×2 Grid) */}
              <div>
                <span className="block label-trust mb-2.5">3. Choose Programme / Cause</span>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                  {PORTAL_CAUSES.map((item) => {
                    const Icon = item.icon;
                    const active = cause === item.value;
                    return (
                      <button
                        key={item.value}
                        type="button"
                        onClick={() => {
                          setCause(item.value);
                          if (item.value === "zakat") setFundType("zakat");
                          if (item.value === "ration") setAmount("9000");
                        }}
                        className={cn(
                          "p-3 rounded-xl border text-left transition-all flex items-center gap-2.5 cursor-pointer",
                          active
                            ? "bg-navy-900 text-white border-navy-900 shadow-md"
                            : "bg-surface text-navy-900 border-gray-200 hover:border-sky-400 hover:bg-sky-50"
                        )}
                      >
                        <div
                          className={cn(
                            "w-8 h-8 rounded-lg flex items-center justify-center shrink-0",
                            active
                              ? "bg-sky-500 text-white"
                              : "bg-white text-sky-600 border border-gray-200"
                          )}
                        >
                          <Icon className="w-4 h-4" aria-hidden="true" />
                        </div>
                        <div className="min-w-0">
                          <span className="block font-display text-xs font-bold leading-tight truncate">
                            {item.label}
                          </span>
                          <span
                            className={cn(
                              "block font-mono text-[10px] mt-0.5 truncate",
                              active ? "text-sky-200" : "text-gray-500"
                            )}
                          >
                            {item.hint}
                          </span>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Row 3: Amount Chips + Custom PKR Input */}
              <div className="space-y-3">
                <label htmlFor="portal-amount" className="block label-trust">
                  4. Select or Enter Amount (PKR) <span className="text-sky-600">*</span>
                </label>
                <div className="flex flex-wrap gap-2">
                  {PRESET_AMOUNTS.map((preset) => {
                    const active = Number(amount) === preset;
                    return (
                      <button
                        key={preset}
                        type="button"
                        onClick={() => setAmount(String(preset))}
                        className={cn(
                          "px-3.5 py-2 rounded-lg font-mono text-xs font-bold border transition-all cursor-pointer",
                          active
                            ? "bg-navy-900 text-white border-navy-900 shadow-xs"
                            : "bg-surface text-navy-900 border-gray-200 hover:border-sky-400 hover:bg-sky-50"
                        )}
                      >
                        Rs {preset.toLocaleString()}
                      </button>
                    );
                  })}
                </div>

                <div className="relative">
                  <span className="absolute left-4 top-1/2 -translate-y-1/2 font-mono text-sm font-bold text-navy-700">
                    PKR
                  </span>
                  <input
                    id="portal-amount"
                    type="number"
                    min={VALIDATION.minDonationAmount}
                    max={VALIDATION.maxDonationAmount}
                    value={amount}
                    onChange={(e) => setAmount(e.target.value)}
                    className="w-full h-12 pl-16 pr-4 rounded-lg border-2 border-gray-200 font-mono text-lg font-bold text-navy-900 focus:outline-none focus:border-sky-500 focus:ring-2 focus:ring-sky-500/20"
                  />
                </div>

                <div className="px-4 py-2.5 rounded-xl bg-sky-50 border border-sky-200 text-xs sm:text-[13px] font-medium text-navy-900 flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-sky-600 shrink-0" aria-hidden="true" />
                  <span>{computeImpactText(cause, numericAmount)}</span>
                </div>
              </div>

              {/* Row 4: Donor Details */}
              <div className="pt-2 border-t border-gray-100 space-y-4">
                <span className="block label-trust">5. Your Details (For Donation ID Receipt)</span>
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="portal-name" className="block text-xs font-semibold text-gray-600 mb-1">
                      Full Name <span className="text-sky-600">*</span>
                    </label>
                    <input
                      id="portal-name"
                      type="text"
                      required
                      value={donorName}
                      onChange={(e) => setDonorName(e.target.value)}
                      placeholder="e.g. Amir Hassan"
                      className="w-full h-11 px-3.5 rounded-md border border-gray-300 text-sm text-navy-900 focus:outline-none focus:border-sky-500"
                    />
                  </div>
                  <div>
                    <label htmlFor="portal-phone" className="block text-xs font-semibold text-gray-600 mb-1">
                      WhatsApp / Phone <span className="text-sky-600">*</span>
                    </label>
                    <input
                      id="portal-phone"
                      type="tel"
                      required
                      value={donorPhone}
                      onChange={(e) => setDonorPhone(e.target.value)}
                      placeholder="+92 300 1234567"
                      className="w-full h-11 px-3.5 rounded-md border border-gray-300 text-sm text-navy-900 focus:outline-none focus:border-sky-500"
                    />
                  </div>
                </div>
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="portal-email" className="block text-xs font-semibold text-gray-600 mb-1">
                      Email (Optional)
                    </label>
                    <input
                      id="portal-email"
                      type="email"
                      value={donorEmail}
                      onChange={(e) => setDonorEmail(e.target.value)}
                      placeholder="you@example.com"
                      className="w-full h-11 px-3.5 rounded-md border border-gray-300 text-sm text-navy-900 focus:outline-none focus:border-sky-500"
                    />
                  </div>
                  <div>
                    <label htmlFor="portal-note" className="block text-xs font-semibold text-gray-600 mb-1">
                      Dedication / Note (Optional)
                    </label>
                    <input
                      id="portal-note"
                      type="text"
                      value={donorNote}
                      onChange={(e) => setDonorNote(e.target.value)}
                      placeholder="e.g. Sadqa-e-Jariya for parents"
                      className="w-full h-11 px-3.5 rounded-md border border-gray-300 text-sm text-navy-900 focus:outline-none focus:border-sky-500"
                    />
                  </div>
                </div>
              </div>

              {/* Row 5: Payment Channel */}
              <div className="pt-2 border-t border-gray-100">
                <span className="block label-trust mb-2.5">6. Preferred Payment Channel</span>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                  {PAYMENT_METHODS.map((pm) => {
                    const Icon = pm.icon;
                    const active = paymentMethod === pm.value;
                    return (
                      <button
                        key={pm.value}
                        type="button"
                        onClick={() => setPaymentMethod(pm.value)}
                        className={cn(
                          "flex items-center gap-2 p-3 rounded-lg border text-left transition-all cursor-pointer",
                          active
                            ? "bg-navy-900 text-white border-navy-900 shadow-xs"
                            : "bg-surface text-navy-900 border-gray-200 hover:border-sky-400"
                        )}
                      >
                        <Icon
                          className={cn(
                            "w-4 h-4 shrink-0",
                            active ? "text-sky-300" : "text-sky-600"
                          )}
                        />
                        <span className="font-display text-xs font-semibold leading-tight">
                          {pm.label}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Right Column: Sticky Live Summary & Instant Bank Details (5 cols) */}
            <aside className="lg:col-span-5 lg:sticky lg:top-[104px]">
              <div className="rounded-2xl bg-trust-ribbon text-white p-6 sm:p-7 shadow-navy-lg space-y-5">
                {!receiptId ? (
                  <>
                    <div className="flex items-center justify-between pb-4 border-b border-white/15">
                      <div>
                        <span className="font-display text-[11px] font-bold uppercase tracking-[0.14em] text-sky-300 block">
                          Live Donation Summary
                        </span>
                        <h2 className="font-display text-xl font-bold text-white">
                          {activeCauseLabel}
                        </h2>
                      </div>
                      <Heart className="w-6 h-6 text-sky-300 fill-sky-300/25 shrink-0" />
                    </div>

                    <dl className="space-y-2.5 text-sm">
                      <div className="flex items-center justify-between">
                        <dt className="text-sky-200/80">Fund Ledger</dt>
                        <dd className="font-display font-bold uppercase text-white">
                          {fundType} (Separate)
                        </dd>
                      </div>
                      <div className="flex items-center justify-between">
                        <dt className="text-sky-200/80">Schedule</dt>
                        <dd className="font-display font-semibold capitalize text-white">
                          {frequency}
                        </dd>
                      </div>
                      <div className="flex items-center justify-between pt-3 border-t border-white/15">
                        <dt className="font-display font-bold text-sky-200">Total Amount</dt>
                        <dd className="font-mono text-2xl font-extrabold text-white">
                          PKR {numericAmount.toLocaleString()}
                        </dd>
                      </div>
                    </dl>

                    {/* Matching Verified Bank Transfer Details */}
                    <div className="p-4 rounded-xl bg-navy-950/65 border border-white/15 space-y-2.5 text-xs">
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-display font-bold text-sky-300 uppercase tracking-wider">
                          {matchingAccount.bank} &bull; {fundType}
                        </span>
                        <button
                          type="button"
                          onClick={() =>
                            handleCopy(matchingAccount.iban, "portal-iban", "IBAN")
                          }
                          className="inline-flex items-center gap-1 px-2.5 py-1 rounded bg-white/15 hover:bg-sky-500 text-white font-display text-[11px] font-bold transition-colors cursor-pointer"
                        >
                          <Copy className="w-3 h-3" />
                          {copiedKey === "portal-iban" ? "Copied" : "Copy IBAN"}
                        </button>
                      </div>
                      <p className="font-semibold text-white">{matchingAccount.title}</p>
                      <p className="font-mono text-sky-100/90 break-all">
                        A/C: {matchingAccount.accountNumber}
                        <br />
                        IBAN: {matchingAccount.iban}
                      </p>
                    </div>

                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full py-3.5 px-6 rounded-lg bg-sky-500 hover:bg-sky-400 text-white font-display font-bold text-sm sm:text-base shadow-lg transition-all hover:-translate-y-0.5 disabled:opacity-60 cursor-pointer"
                    >
                      {isSubmitting
                        ? "Issuing Trackable ID..."
                        : `Confirm PKR ${numericAmount.toLocaleString()} Donation`}
                    </button>

                    <p className="text-[11px] text-sky-200/80 text-center flex items-center justify-center gap-1.5">
                      <ShieldCheck className="w-3.5 h-3.5 text-sky-300 shrink-0" />
                      100% traceable &bull; Official proof uploaded to your Donation ID
                    </p>
                  </>
                ) : (
                  <div className="text-center space-y-4 py-2 animate-fade-in">
                    <div className="w-14 h-14 rounded-full bg-sky-500/25 border border-sky-300/40 text-sky-200 flex items-center justify-center mx-auto">
                      <CheckCircle2 className="w-8 h-8" />
                    </div>
                    <div>
                      <span className="font-display text-xs font-bold uppercase tracking-wider text-sky-300">
                        Your Trackable Donation ID
                      </span>
                      <p className="font-mono text-2xl font-extrabold text-white mt-1">
                        {receiptId}
                      </p>
                      <p className="text-xs sm:text-sm text-sky-100/85 mt-2 leading-relaxed">
                        Thank you, <strong>{donorName}</strong>. Please complete
                        your{" "}
                        <strong className="font-mono text-white">
                          PKR {numericAmount.toLocaleString()}
                        </strong>{" "}
                        transfer to <strong>{matchingAccount.bank}</strong> and
                        send your slip on WhatsApp so we attach photo/challan
                        proof to <strong>{receiptId}</strong>.
                      </p>
                    </div>

                    <a
                      href={whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full inline-flex items-center justify-center gap-2 py-3.5 px-5 rounded-lg bg-sky-500 hover:bg-sky-400 text-white font-display font-bold text-sm shadow-lg transition-colors"
                    >
                      <MessageCircle className="w-4 h-4" />
                      Send Transfer Slip on WhatsApp
                    </a>

                    <Link
                      href={`/track?id=${encodeURIComponent(receiptId)}`}
                      className="w-full inline-flex items-center justify-center gap-1.5 py-2.5 px-4 rounded-lg bg-white/10 hover:bg-white/20 text-white font-display font-bold text-xs transition-colors"
                    >
                      Track This Donation Live
                      <ChevronRight className="w-4 h-4" />
                    </Link>

                    <button
                      type="button"
                      onClick={() => setReceiptId(null)}
                      className="text-xs font-display font-semibold text-sky-200 hover:text-white cursor-pointer"
                    >
                      Make Another Donation
                    </button>
                  </div>
                )}
              </div>
            </aside>
          </form>
        </div>
      </div>
    </div>
  );
}

export function DonatePortal({ zakatPrefill }: { zakatPrefill?: ZakatPrefill | null }) {
  return (
    <ErrorBoundary fallback={null}>
      <React.Suspense
        fallback={
          <div className="min-h-[600px] bg-navy-900 flex items-center justify-center text-sky-200 font-display">
            Loading Donation Portal...
          </div>
        }
      >
        <DonatePortalInner zakatPrefill={zakatPrefill} />
      </React.Suspense>
    </ErrorBoundary>
  );
}
