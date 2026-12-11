"use client";

import * as React from "react";
import Link from "next/link";
import {
  Heart,
  Check,
  ChevronRight,
  ChevronLeft,
  ShieldCheck,
  Building2,
  CreditCard,
  Smartphone,
  Banknote,
  Copy,
  CheckCircle2,
  Utensils,
  Package,
  GraduationCap,
  Briefcase,
  Scale,
  HandHeart,
  Home,
  Soup,
  Sparkles,
  MessageCircle,
} from "lucide-react";
import {
  DONATION_AMOUNTS,
  FUND_TYPES,
  BANK_ACCOUNTS,
  CONTACT,
  VALIDATION,
} from "@/lib/constants";
import { ErrorBoundary } from "@/components/ui/error-boundary";
import { TypewriterText } from "@/components/ui/typewriter-text";
import { Reveal } from "@/components/ui/reveal";
import { useToast } from "@/components/ui/toast";
import { api, getErrorMessage, type CreateDonationPayload } from "@/lib/api";
import { HERO_FULL_IMAGE_MODE } from "@/lib/landing-images";
import { cn } from "@/lib/utils";

const QUICK_CAUSES = [
  {
    value: "dastarkhwan",
    label: "Dastarkhwan Meals",
    hint: "Rs 200 / meal",
    icon: Utensils,
  },
  {
    value: "ration",
    label: "Monthly Ration",
    hint: "Rs 9,000 / family",
    icon: Package,
  },
  {
    value: "taleem",
    label: "Taleem (Edu Fees)",
    hint: "Direct challan",
    icon: GraduationCap,
  },
  {
    value: "hunar",
    label: "Hunar (Skills)",
    hint: "Rs 5,000 / share",
    icon: Briefcase,
  },
  {
    value: "zakat",
    label: "Zakat Fund",
    hint: "Separate ledger",
    icon: Scale,
  },
  {
    value: "sadqa",
    label: "Sadqa Giving",
    hint: "Immediate relief",
    icon: HandHeart,
  },
  {
    value: "sponsor-family",
    label: "Sponsor a Family",
    hint: "Rs 9,000 / month",
    icon: Home,
  },
  {
    value: "kitchen-build",
    label: "First Kitchen Build",
    hint: "Lyari campaign",
    icon: Soup,
  },
] as const;

const PAYMENT_OPTIONS = [
  { value: "bank_transfer", label: "Bank Transfer / Raast", icon: Building2 },
  { value: "jazzcash", label: "JazzCash", icon: Smartphone },
  { value: "easypaisa", label: "Easypaisa", icon: Smartphone },
  { value: "card", label: "Credit / Debit Card", icon: CreditCard },
  { value: "cash", label: "Cash / Doorstep Pickup", icon: Banknote },
] as const;

const TYPEWRITER_PHRASES = [
  "Keep Dignity Alive by Giving Zakat & Charity...",
  "Feed a Hungry Neighbor at TSF Dastarkhwan...",
  "Pay a Student's University Fee Directly...",
  "Fund a Skill That Builds Monthly Income...",
];

function getImpactMessage(cause: string, amount: number): string {
  if (amount < 100) {
    return "Enter at least Rs 100 to calculate your direct Karachi field impact.";
  }
  switch (cause) {
    case "dastarkhwan": {
      const meals = Math.max(1, Math.floor(amount / 200));
      return `Your Rs ${amount.toLocaleString()} serves approx. ${meals} hot, freshly cooked ${
        meals === 1 ? "meal" : "meals"
      } at TSF community kitchens.`;
    }
    case "ration":
    case "sponsor-family": {
      if (amount >= 9000) {
        const families = Math.floor(amount / 9000);
        return `Your Rs ${amount.toLocaleString()} feeds ${families} verified Karachi ${
          families === 1 ? "family" : "families"
        } of six for a full 30 days.`;
      }
      const days = Math.max(1, Math.round((amount / 9000) * 30));
      return `Your Rs ${amount.toLocaleString()} covers approx. ${days} days of essential groceries for a verified Karachi family.`;
    }
    case "taleem":
      return `Your Rs ${amount.toLocaleString()} goes directly toward a deserving student's college or university bank fee challan.`;
    case "hunar":
      return amount >= 12000
        ? `Your Rs ${amount.toLocaleString()} helps equip a Hunar graduate with a startup toolkit & skill course to earn monthly income.`
        : `Your Rs ${amount.toLocaleString()} funds hands-on vocational workshop materials for a Hunar trainee in Korangi.`;
    case "zakat":
      return `100% of your Rs ${amount.toLocaleString()} Zakat goes strictly to verified Zakat-eligible Karachi households — zero admin cut.`;
    case "kitchen-build":
      return `Your Rs ${amount.toLocaleString()} helps build & equip TSF's first permanent Lyari Dastarkhwan community kitchen.`;
    default:
      return `Your Rs ${amount.toLocaleString()} Sadqa delivers immediate food, ration, and dignified relief with a trackable Donation ID.`;
  }
}

function QuickDonateBoxContent() {
  const toast = useToast();

  const [step, setStep] = React.useState<1 | 2 | 3>(1);
  const [amount, setAmount] = React.useState<string>("5000");
  const [frequency, setFrequency] = React.useState<"one-time" | "monthly">("one-time");
  const [selectedCause, setSelectedCause] = React.useState<string>("dastarkhwan");
  const [fundType, setFundType] = React.useState<string>("zakat");
  const [focusedAmount, setFocusedAmount] = React.useState(false);

  // Step 2: Donor details
  const [donorName, setDonorName] = React.useState("");
  const [donorPhone, setDonorPhone] = React.useState("");
  const [donorEmail, setDonorEmail] = React.useState("");

  // Step 3: Payment & instant confirmation
  const [paymentMethod, setPaymentMethod] = React.useState<string>("bank_transfer");
  const [copiedKey, setCopiedKey] = React.useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = React.useState(false);
  const [donationId, setDonationId] = React.useState<string | null>(null);

  const numericAmount = parseFloat(amount) || 0;
  const activeCauseLabel =
    QUICK_CAUSES.find((c) => c.value === selectedCause)?.label ?? selectedCause;

  const matchingAccount =
    BANK_ACCOUNTS.find((acc) => acc.type === fundType) ?? BANK_ACCOUNTS[0];

  const impactPreview = getImpactMessage(selectedCause, numericAmount);

  const handleStep1Next = () => {
    if (numericAmount < VALIDATION.minDonationAmount) {
      toast.error(
        "Minimum Donation",
        `Please enter at least Rs ${VALIDATION.minDonationAmount.toLocaleString()}.`
      );
      return;
    }
    setStep(2);
  };

  const handleStep2Next = () => {
    if (!donorName.trim() || !donorPhone.trim()) {
      toast.error(
        "Required Details Missing",
        "Please enter your name and phone/WhatsApp number for your Donation ID receipt."
      );
      return;
    }
    setStep(3);
  };

  const handleCopy = async (text: string, key: string, label: string) => {
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      await navigator.clipboard.writeText(text);
      setCopiedKey(key);
      toast.success("Copied!", `${label} copied to clipboard.`);
      setTimeout(() => setCopiedKey(null), 2000);
    }
  };

  const handleComplete = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    try {
      const apiCause: CreateDonationPayload["cause"] =
        selectedCause === "sponsor-family"
          ? "ration"
          : selectedCause === "kitchen-build" || selectedCause === "sadqa"
          ? "dastarkhwan"
          : (selectedCause as CreateDonationPayload["cause"]);

      const apiFundType: CreateDonationPayload["fundType"] =
        selectedCause === "zakat"
          ? "zakat"
          : selectedCause === "sadqa"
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
      });

      setDonationId(result.donationId);
      toast.success(
        "Donation Pledge Saved!",
        `Your live trackable Donation ID is ${result.donationId}.`
      );
    } catch (error) {
      toast.error("Could Not Save Donation", getErrorMessage(error));
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleReset = () => {
    setDonationId(null);
    setStep(1);
  };

  const whatsappUrl = `https://wa.me/${CONTACT.whatsapp.replace(
    /[^0-9]/g,
    ""
  )}?text=${encodeURIComponent(
    `Assalam-o-Alaikum TSF! I have initiated Donation ID ${
      donationId ?? ""
    } for PKR ${numericAmount.toLocaleString()} (${activeCauseLabel} • ${fundType.toUpperCase()} • ${frequency}). Donor: ${donorName}.`
  )}`;

  return (
    <section
      id="quick-donate"
      className={cn(
        "relative z-20 bg-white pb-12 lg:pb-16",
        HERO_FULL_IMAGE_MODE ? "pt-6 lg:pt-0" : ""
      )}
      aria-labelledby="quick-donate-heading"
    >
      <div className="max-w-[960px] mx-auto px-3 sm:px-4">
        {/* JDC-Signature Floating Quick-Donate Card: gentle desktop overlap strictly in the wave space below DONATE NOW */}
        <div
          className={cn(
            "relative bg-white rounded-[18px] sm:rounded-[20px] border border-navy-100/90 px-4 py-6 sm:px-10 sm:pt-11 sm:pb-8",
            HERO_FULL_IMAGE_MODE ? "mt-0 lg:-mt-12 xl:-mt-14" : "-mt-[116px]"
          )}
          style={{
            boxShadow:
              "0 14px 42px -6px rgba(10, 37, 64, 0.22), 0 4px 12px -2px rgba(10, 37, 64, 0.1)",
          }}
        >
          {/* Subtle Monochrome Watermark Motif */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 rounded-[20px] overflow-hidden opacity-[0.04]"
          >
            <div className="absolute -right-10 -bottom-10 w-80 h-80 rounded-full border-[26px] border-navy-900" />
            <div className="absolute right-12 top-6 w-48 h-48 rounded-full border-[14px] border-sky-600" />
          </div>

          {/* Signature Overlapping Circular Corner Badge */}
          <div
            aria-hidden="true"
            className="hidden md:flex absolute rounded-full bg-trust-badge border-4 border-white shadow-navy-lg flex-col items-center justify-center text-center px-4 animate-bob z-30"
            style={{
              width: HERO_FULL_IMAGE_MODE ? "136px" : "152px",
              height: HERO_FULL_IMAGE_MODE ? "136px" : "152px",
              top: HERO_FULL_IMAGE_MODE ? "-26px" : "-42px",
              left: HERO_FULL_IMAGE_MODE ? "-36px" : "-54px",
            }}
          >
            <Heart className="w-5 h-5 text-sky-300 fill-sky-300/30 mb-1.5 shrink-0" />
            <span className="font-display text-[11.5px] font-semibold uppercase tracking-wide text-sky-200 leading-snug">
              Your Donation Is Just a Click Away
            </span>
          </div>

          <div className="relative z-10 md:pl-16 lg:pl-20">
            {/* Animated Typewriter Header */}
            <div className="text-center mb-6">
              <h2
                id="quick-donate-heading"
                className="font-display text-lg sm:text-xl text-navy-900 font-semibold min-h-[32px]"
              >
                <span className="text-navy-900 font-extrabold text-xl sm:text-2xl">
                  You
                </span>{" "}
                <TypewriterText
                  phrases={TYPEWRITER_PHRASES}
                  className="text-gray-700 font-normal text-sm sm:text-base"
                  cursorClassName="bg-sky-500"
                />
              </h2>
            </div>

            {/* 3-Step Chevron Progress Stepper */}
            <div
              className="grid grid-cols-3 gap-1 sm:gap-2 max-w-[680px] mx-auto mb-5 sm:mb-7"
              role="tablist"
              aria-label="Donation Steps"
            >
              {[
                { num: 1 as const, label: "Amount", fullLabel: "Amount & Cause" },
                { num: 2 as const, label: "Details", fullLabel: "Your Details" },
                { num: 3 as const, label: "Payment", fullLabel: "Payment & Proof" },
              ].map((item, idx) => {
                const isActive = step === item.num && !donationId;
                const isDone = step > item.num || Boolean(donationId);
                return (
                  <button
                    key={item.num}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => {
                      if (!donationId && item.num < step) setStep(item.num);
                    }}
                    className={cn(
                      "h-10 sm:h-11 px-2 sm:px-5 flex items-center justify-center gap-1 sm:gap-2 font-display text-[11px] sm:text-sm font-semibold transition-all duration-200",
                      idx === 0 ? "step-chevron-first" : "step-chevron",
                      isActive
                        ? "bg-navy-900 text-white shadow-sm"
                        : isDone
                        ? "bg-sky-500 text-white cursor-pointer hover:bg-sky-600"
                        : "bg-gray-100 text-gray-500 cursor-default"
                    )}
                  >
                    <span
                      className={cn(
                        "w-4 h-4 sm:w-5 sm:h-5 rounded-full flex items-center justify-center text-[10px] sm:text-[11px] font-bold shrink-0",
                        isActive
                          ? "bg-sky-500 text-white"
                          : isDone
                          ? "bg-white/25 text-white"
                          : "bg-white text-gray-500"
                      )}
                    >
                      {isDone ? <Check className="w-2.5 h-2.5 sm:w-3 sm:h-3" /> : item.num}
                    </span>
                    <span className="sm:hidden truncate">{item.label}</span>
                    <span className="hidden sm:inline truncate">{item.fullLabel}</span>
                  </button>
                );
              })}
            </div>

            {/* STEP 1: Fast Amount + Fund Type + Live Impact Translator + 4×2 Cause Tiles */}
            {step === 1 && !donationId && (
              <div className="space-y-5 animate-fade-in">
                {/* Top Controls Row: Frequency + Fund Type */}
                <div className="flex flex-wrap items-center justify-center gap-3">
                  <div className="inline-flex rounded-full bg-surface p-1 border border-gray-200">
                    {(["one-time", "monthly"] as const).map((freq) => (
                      <button
                        key={freq}
                        type="button"
                        onClick={() => setFrequency(freq)}
                        className={cn(
                          "px-4 py-1.5 rounded-full font-display text-xs font-bold transition-all cursor-pointer",
                          frequency === freq
                            ? "bg-navy-900 text-white shadow-xs"
                            : "text-navy-700 hover:text-navy-900"
                        )}
                      >
                        {freq === "one-time" ? "One-Time Gift" : "Monthly Sponsor"}
                      </button>
                    ))}
                  </div>

                  <div className="inline-flex rounded-full bg-sky-50 p-1 border border-sky-200">
                    {FUND_TYPES.map((ft) => (
                      <button
                        key={ft.value}
                        type="button"
                        onClick={() => setFundType(ft.value)}
                        className={cn(
                          "px-3.5 py-1.5 rounded-full font-display text-xs font-bold transition-all cursor-pointer",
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

                {/* Amount Input + Quick Chips */}
                <div className="max-w-[580px] mx-auto space-y-3 text-center">
                  <div>
                    <label
                      htmlFor="tsf-quick-amount"
                      className="block font-display text-sm font-semibold text-navy-900 mb-2"
                    >
                      Enter Your Contribution Amount (PKR){" "}
                      <span className="text-sky-600">*</span>
                    </label>
                    <div className="relative">
                      <span className="absolute left-4 top-1/2 -translate-y-1/2 font-mono text-sm font-bold text-navy-700">
                        PKR
                      </span>
                      <input
                        id="tsf-quick-amount"
                        type="number"
                        min={VALIDATION.minDonationAmount}
                        max={VALIDATION.maxDonationAmount}
                        value={amount}
                        onChange={(e) => setAmount(e.target.value)}
                        placeholder="5000"
                        className={cn(
                          "w-full h-12 pl-16 pr-4 rounded-lg border-2 border-gray-200 bg-white font-mono text-lg font-bold text-navy-900 focus:outline-none focus:border-sky-500 focus:ring-2 focus:ring-sky-500/20 transition-all",
                          focusedAmount && "animate-shimmer bg-gradient-to-r from-sky-50 via-white to-sky-50 bg-[length:200%_100%]"
                        )}
                        onFocus={() => setFocusedAmount(true)}
                        onBlur={() => setFocusedAmount(false)}
                      />
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center justify-center gap-2">
                    {[...DONATION_AMOUNTS, 9000].map((preset) => {
                      const active = Number(amount) === preset;
                      return (
                        <button
                          key={preset}
                          type="button"
                          onClick={() => setAmount(String(preset))}
                          className={cn(
                            "px-3.5 py-1.5 rounded-md font-mono text-xs font-bold border transition-all cursor-pointer",
                            active
                              ? "bg-navy-900 text-white border-navy-900 shadow-xs"
                              : "bg-surface text-navy-800 border-gray-200 hover:border-sky-400 hover:bg-sky-50"
                          )}
                        >
                          Rs {preset.toLocaleString()}
                          {preset === 9000 && (
                            <span className="ml-1 font-display text-[10px] text-sky-400">
                              (1 Family)
                            </span>
                          )}
                        </button>
                      );
                    })}
                  </div>

                  {/* Live Real-Time Impact Translator Pill */}
                  <div className="px-4 py-2.5 rounded-xl bg-sky-50 border border-sky-200 text-xs sm:text-[13px] font-medium text-navy-900 flex items-center justify-center gap-2 animate-pulse-ring">
                    <Sparkles className="w-4 h-4 text-sky-600 shrink-0" aria-hidden="true" />
                    <span>{impactPreview}</span>
                  </div>
                </div>

                {/* 4×2 Selectable Cause Tile Grid with Crisp Micro-Icons */}
                <div>
                  <p className="text-center font-display text-sm font-semibold text-navy-900 mb-3">
                    Select Programme / Cause <span className="text-sky-600">*</span>
                  </p>
                  <div
                    className="grid grid-cols-2 sm:grid-cols-4 gap-2.5"
                    role="radiogroup"
                    aria-label="Select Donation Cause"
                  >
                    {QUICK_CAUSES.map((cause) => {
                      const Icon = cause.icon;
                      const isSelected = selectedCause === cause.value;
                      return (
                        <button
                          key={cause.value}
                          type="button"
                          role="radio"
                          aria-checked={isSelected}
                          onClick={() => {
                            setSelectedCause(cause.value);
                            if (cause.value === "zakat") setFundType("zakat");
                            if (cause.value === "sadqa") setFundType("sadqa");
                            if (cause.value === "sponsor-family" || cause.value === "ration") {
                              setAmount("9000");
                            }
                          }}
                          className={cn(
                            "p-3 rounded-lg border text-left transition-all duration-200 flex items-center gap-2.5 cursor-pointer",
                            isSelected
                              ? "bg-navy-900 text-white border-navy-900 shadow-md -translate-y-0.5"
                              : "bg-surface text-navy-900 border-gray-200 hover:bg-sky-50 hover:border-sky-400"
                          )}
                        >
                          <div
                            className={cn(
                              "w-8 h-8 rounded-lg flex items-center justify-center shrink-0",
                              isSelected
                                ? "bg-sky-500 text-white"
                                : "bg-white text-sky-600 border border-gray-200"
                            )}
                          >
                            <Icon className="w-4 h-4" aria-hidden="true" />
                          </div>
                          <div className="min-w-0">
                            <span className="block font-display text-xs font-bold leading-tight truncate">
                              {cause.label}
                            </span>
                            <span
                              className={cn(
                                "block font-mono text-[10px] mt-0.5 truncate",
                                isSelected ? "text-sky-200" : "text-gray-500"
                              )}
                            >
                              {cause.hint}
                            </span>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Step 1 Next Action */}
                <div className="flex flex-wrap items-center justify-center gap-3 pt-1">
                  <button
                    type="button"
                    onClick={handleStep1Next}
                    className="inline-flex items-center justify-center gap-1.5 min-w-[180px] px-8 py-3 rounded-[5px] bg-navy-900 hover:bg-sky-600 text-white font-display font-bold text-sm shadow-md transition-all cursor-pointer"
                  >
                    Continue &bull; Rs {numericAmount.toLocaleString()}
                    <ChevronRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
              </div>
            )}

            {/* STEP 2: Donor Details */}
            {step === 2 && !donationId && (
              <div className="max-w-[640px] mx-auto space-y-5 animate-fade-in">
                <div className="p-3.5 rounded-xl bg-sky-50 border border-sky-200 flex flex-wrap items-center justify-between gap-2 text-xs sm:text-sm">
                  <span className="font-display font-bold text-navy-900">
                    {activeCauseLabel}{" "}
                    <span className="text-sky-700 font-semibold uppercase">
                      ({fundType} &bull; {frequency})
                    </span>
                  </span>
                  <span className="font-mono font-extrabold text-navy-900">
                    PKR {numericAmount.toLocaleString()}
                  </span>
                </div>

                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="donor-name" className="block label-trust mb-1.5">
                      Full Name <span className="text-sky-600">*</span>
                    </label>
                    <input
                      id="donor-name"
                      type="text"
                      value={donorName}
                      onChange={(e) => setDonorName(e.target.value)}
                      placeholder="e.g. Amir Hassan"
                      className="w-full h-11 px-3.5 rounded-md border border-gray-300 text-sm text-navy-900 focus:outline-none focus:border-sky-500 focus:ring-2 focus:ring-sky-500/20"
                    />
                  </div>
                  <div>
                    <label htmlFor="donor-phone" className="block label-trust mb-1.5">
                      WhatsApp / Phone <span className="text-sky-600">*</span>
                    </label>
                    <input
                      id="donor-phone"
                      type="tel"
                      value={donorPhone}
                      onChange={(e) => setDonorPhone(e.target.value)}
                      placeholder="+92 300 1234567"
                      className="w-full h-11 px-3.5 rounded-md border border-gray-300 text-sm text-navy-900 focus:outline-none focus:border-sky-500 focus:ring-2 focus:ring-sky-500/20"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="donor-email" className="block label-trust mb-1.5">
                    Email Address (Optional — for receipt copy)
                  </label>
                  <input
                    id="donor-email"
                    type="email"
                    value={donorEmail}
                    onChange={(e) => setDonorEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="w-full h-11 px-3.5 rounded-md border border-gray-300 text-sm text-navy-900 focus:outline-none focus:border-sky-500 focus:ring-2 focus:ring-sky-500/20"
                  />
                </div>

                <p className="text-xs text-gray-500 flex items-center justify-center gap-1.5">
                  <ShieldCheck className="w-4 h-4 text-sky-600 shrink-0" />
                  Receipt + trackable Donation ID sent via WhatsApp/SMS within 24 hours.
                </p>

                <div className="flex items-center justify-center gap-3 pt-1">
                  <button
                    type="button"
                    onClick={() => setStep(1)}
                    className="inline-flex items-center gap-1 px-5 py-2.5 rounded-[5px] border border-gray-300 text-navy-800 hover:bg-gray-50 font-display font-semibold text-sm transition-colors cursor-pointer"
                  >
                    <ChevronLeft className="w-4 h-4" />
                    Back
                  </button>
                  <button
                    type="button"
                    onClick={handleStep2Next}
                    className="inline-flex items-center gap-1.5 px-7 py-2.5 rounded-[5px] bg-navy-900 hover:bg-sky-600 text-white font-display font-bold text-sm transition-all cursor-pointer"
                  >
                    Continue to Payment
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            )}

            {/* STEP 3: Payment Channel + Verified Bank IBAN + In-Place Confirmation */}
            {step === 3 && !donationId && (
              <form
                onSubmit={handleComplete}
                className="max-w-[680px] mx-auto space-y-5 animate-fade-in"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 p-3.5 rounded-xl bg-sky-50 border border-sky-200 text-sm">
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-sky-600 shrink-0" />
                    <span className="font-display font-bold text-navy-900">
                      {activeCauseLabel}
                    </span>
                    <span className="text-xs px-2 py-0.5 rounded-full bg-white text-navy-700 border border-sky-200 uppercase font-semibold">
                      {fundType} &bull; {frequency}
                    </span>
                  </div>
                  <span className="font-mono font-extrabold text-base text-navy-900">
                    PKR {numericAmount.toLocaleString()}
                  </span>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                  {PAYMENT_OPTIONS.map((opt) => {
                    const Icon = opt.icon;
                    const active = paymentMethod === opt.value;
                    return (
                      <button
                        key={opt.value}
                        type="button"
                        onClick={() => setPaymentMethod(opt.value)}
                        className={cn(
                          "flex items-center gap-2.5 p-3 rounded-lg border text-left transition-all cursor-pointer",
                          active
                            ? "bg-navy-900 text-white border-navy-900 shadow-sm"
                            : "bg-white text-navy-900 border-gray-200 hover:border-sky-400 hover:bg-sky-50/50"
                        )}
                      >
                        <Icon
                          className={cn(
                            "w-4 h-4 shrink-0",
                            active ? "text-sky-300" : "text-sky-600"
                          )}
                        />
                        <span className="font-display text-xs font-semibold leading-tight">
                          {opt.label}
                        </span>
                      </button>
                    );
                  })}
                </div>

                {/* Live Verified Bank Details with 1-Click Copy */}
                <div className="p-4 rounded-xl bg-surface border border-navy-100 text-xs sm:text-sm space-y-2">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-display font-bold text-navy-900">
                      {matchingAccount.title} ({matchingAccount.bank})
                    </span>
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() =>
                          handleCopy(
                            matchingAccount.accountNumber,
                            "ac",
                            "Account number"
                          )
                        }
                        className="inline-flex items-center gap-1 px-2.5 py-1 rounded bg-white border border-gray-200 text-xs font-semibold text-navy-800 hover:border-sky-400 cursor-pointer"
                      >
                        <Copy className="w-3 h-3 text-sky-600" />
                        {copiedKey === "ac" ? "Copied" : "Copy A/C"}
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          handleCopy(matchingAccount.iban, "iban", "IBAN")
                        }
                        className="inline-flex items-center gap-1 px-2.5 py-1 rounded bg-navy-900 text-white text-xs font-semibold hover:bg-sky-600 cursor-pointer"
                      >
                        <Copy className="w-3 h-3 text-sky-300" />
                        {copiedKey === "iban" ? "Copied" : "Copy IBAN"}
                      </button>
                    </div>
                  </div>
                  <p className="text-gray-700 font-mono text-xs break-all">
                    A/C: {matchingAccount.accountNumber} &nbsp;|&nbsp; IBAN:{" "}
                    {matchingAccount.iban}
                  </p>
                </div>

                <div className="flex items-center justify-center gap-3 pt-1">
                  <button
                    type="button"
                    onClick={() => setStep(2)}
                    className="inline-flex items-center gap-1 px-5 py-2.5 rounded-[5px] border border-gray-300 text-navy-800 hover:bg-gray-50 font-display font-semibold text-sm transition-colors cursor-pointer"
                  >
                    <ChevronLeft className="w-4 h-4" />
                    Back
                  </button>
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="inline-flex items-center justify-center gap-2 px-8 py-2.5 rounded-[5px] bg-sky-500 hover:bg-navy-900 text-white font-display font-bold text-sm shadow-md transition-all disabled:opacity-60 cursor-pointer"
                  >
                    {isSubmitting ? "Generating Receipt ID..." : "Generate Donation ID & Confirm"}
                  </button>
                </div>
              </form>
            )}

            {/* INSTANT DONATION CONFIRMATION RECEIPT */}
            {donationId && (
              <div className="max-w-[620px] mx-auto text-center space-y-4 py-2 animate-fade-in">
                <div className="w-14 h-14 rounded-full bg-sky-100 text-sky-600 flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <div>
                  <span className="font-display text-xs font-bold uppercase tracking-wider text-sky-600">
                    Trackable Donation ID Issued
                  </span>
                  <h3 className="font-mono text-2xl font-extrabold text-navy-900 mt-1">
                    {donationId}
                  </h3>
                  <p className="text-sm text-gray-600 mt-1.5">
                    Thank you, <strong>{donorName}</strong>! Complete your{" "}
                    <strong className="font-mono">
                      PKR {numericAmount.toLocaleString()}
                    </strong>{" "}
                    transfer to <strong>{matchingAccount.bank}</strong> and send
                    the slip on WhatsApp for photo/challan tracking.
                  </p>
                </div>

                <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-[6px] bg-navy-900 hover:bg-sky-600 text-white font-display text-sm font-bold shadow-sm transition-colors"
                  >
                    <MessageCircle className="w-4 h-4 text-sky-300" />
                    Send Transfer Slip on WhatsApp
                  </a>
                  <Link
                    href={`/track?id=${encodeURIComponent(donationId)}`}
                    className="inline-flex items-center gap-1.5 px-5 py-3 rounded-[6px] bg-sky-500 hover:bg-sky-600 text-white font-display text-sm font-bold transition-colors"
                  >
                    Track Live Status
                    <ChevronRight className="w-4 h-4" />
                  </Link>
                  <button
                    type="button"
                    onClick={handleReset}
                    className="px-5 py-3 rounded-[6px] border border-gray-300 text-navy-900 hover:bg-surface font-display text-sm font-semibold transition-colors cursor-pointer"
                  >
                    Make Another Donation
                  </button>
                </div>
              </div>
            )}

            {/* Bottom Divider + Full Donation Portal & Zakat Calculator CTA */}
            <div className="mt-7 pt-5 border-t border-gray-200/80 text-center space-y-3">
              <p className="font-display text-xs sm:text-sm font-semibold uppercase tracking-[0.08em] text-navy-900">
                Need a Zakat Calculator or Full Donation Portal?
              </p>
              <div className="flex flex-wrap items-center justify-center gap-3">
                <Link
                  href="/donate"
                  className="inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded-[8px] bg-sky-500 hover:bg-navy-900 text-white font-display font-semibold text-xs sm:text-sm shadow-md transition-all duration-300 hover:scale-[1.02]"
                >
                  <Heart className="w-4 h-4 fill-white/25" aria-hidden="true" />
                  Open Full Donation Portal &amp; Zakat Calculator
                  <ChevronRight className="w-4 h-4" aria-hidden="true" />
                </Link>
                <Link
                  href="/sponsor-family"
                  className="inline-flex items-center justify-center gap-1.5 px-5 py-2.5 rounded-[8px] border border-navy-200 text-navy-900 hover:bg-sky-50 font-display font-semibold text-xs sm:text-sm transition-colors"
                >
                  Adopt a Family (Rs 9,000/mo)
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function QuickDonateBox() {
  return (
    <ErrorBoundary
      fallback={
        <section className="py-12 bg-white" aria-label="Quick donate section">
          <div className="max-w-[960px] mx-auto px-4">
            <div className="h-80 rounded-[20px] bg-gray-100 animate-pulse" />
          </div>
        </section>
      }
    >
      <QuickDonateBoxContent />
    </ErrorBoundary>
  );
}
