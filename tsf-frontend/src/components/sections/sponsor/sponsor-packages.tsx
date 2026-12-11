"use client";

import * as React from "react";
import {
  Plus,
  Minus,
  Trash2,
  ShoppingBag,
  CheckCircle2,
  ShieldCheck,
  Copy,
  ArrowRight,
  ArrowLeft,
  MessageCircle,
  Sparkles,
} from "lucide-react";
import { BANK_ACCOUNTS, CONTACT, FUND_TYPES } from "@/lib/constants";
import { LANDING_IMAGES } from "@/lib/landing-images";
import { ErrorBoundary } from "@/components/ui/error-boundary";
import { SectionRibbon } from "@/components/ui/section-ribbon";
import { Reveal } from "@/components/ui/reveal";
import { SmartImage } from "@/components/ui/smart-image";
import { useToast } from "@/components/ui/toast";
import { api, getErrorMessage, type CreateSponsorshipPayload } from "@/lib/api";
import { cn } from "@/lib/utils";

const PACKAGE_API_CODE_MAP: Record<
  string,
  CreateSponsorshipPayload["items"][number]["packageCode"]
> = {
  "family-ration": "ration_bag",
  "widow-kafaalat": "orphan_support",
  "family-education-bundle": "full_family",
  "dastarkhwan-30": "dastarkhwan_table",
  "taleem-semester": "taleem_student",
  "hunar-graduate": "hunar_trainee",
};

type SponsorCategory = "all" | "kafaalat" | "food" | "uplift";

export interface SponsorPackage {
  id: string;
  title: string;
  category: SponsorCategory;
  categoryLabel: string;
  price: number;
  unit: string;
  popular?: boolean;
  image: string;
  summary: string;
  includes: string[];
}

export const SPONSOR_PACKAGES: SponsorPackage[] = [
  {
    id: "family-ration",
    title: "Adopt 1 Family — Monthly Ration",
    category: "kafaalat",
    categoryLabel: "Family Kafaalat",
    price: 9000,
    unit: "per month",
    popular: true,
    image: LANDING_IMAGES.impactRation,
    summary:
      "Complete 30-day household groceries delivered discreetly to a field-verified Karachi family of six.",
    includes: [
      "20kg flour, 10kg rice, 5kg dal, 5L oil, sugar & tea",
      "Monthly WhatsApp delivery photo & family code",
    ],
  },
  {
    id: "widow-kafaalat",
    title: "Widow & Orphan Household Kafaalat",
    category: "kafaalat",
    categoryLabel: "Family Kafaalat",
    price: 12000,
    unit: "per month",
    image: LANDING_IMAGES.impactFamilySupport,
    summary:
      "Full monthly ration package plus essential utility and medicine support for widow-headed Karachi homes.",
    includes: [
      "Complete 30-day groceries + utility cushion",
      "100% Zakat-eligible & semi-annually re-verified",
    ],
  },
  {
    id: "family-education-bundle",
    title: "Family Ration + Child Education Bundle",
    category: "kafaalat",
    categoryLabel: "Complete Adoption",
    price: 15000,
    unit: "per month",
    image: LANDING_IMAGES.impactTaleem,
    summary:
      "Stabilize the home kitchen AND keep a child enrolled in school or college with direct fee payment.",
    includes: [
      "Monthly ration bag + school/college fee share",
      "Published fee receipt + monthly update",
    ],
  },
  {
    id: "dastarkhwan-30",
    title: "30 Daily Dastarkhwan Meals",
    category: "food",
    categoryLabel: "Food Security",
    price: 6000,
    unit: "30 meals",
    image: LANDING_IMAGES.impactMeals,
    summary:
      "Provide 30 freshly cooked, nutritious hot meals served with dignity at our Lyari & Korangi kitchens.",
    includes: [
      "Rs 200 per meal — zero shaming queues",
      "Daily kitchen batch logged with timestamp",
    ],
  },
  {
    id: "taleem-semester",
    title: "University Semester Scholarship",
    category: "uplift",
    categoryLabel: "Taleem Education",
    price: 35000,
    unit: "per semester",
    image: LANDING_IMAGES.impactPartnerUniversities,
    summary:
      "Pay a deserving student's college or university fee challan directly to the institution bank account.",
    includes: [
      "Direct bank transfer to NED / Karachi institutions",
      "Stamped challan uploaded to your Donation ID",
    ],
  },
  {
    id: "hunar-graduate",
    title: "Hunar Breadwinner Course + Toolkit",
    category: "uplift",
    categoryLabel: "Hunar Livelihood",
    price: 43000,
    unit: "full course",
    image: LANDING_IMAGES.impactHunar,
    summary:
      "Move a family permanently out of aid: 3-month certified skill course + startup sewing/IT toolkit.",
    includes: [
      "Certified training + starter earning equipment",
      "Tracked in our Graduate Income Tracker",
    ],
  },
];

const CATEGORY_TABS: Array<{ id: SponsorCategory; label: string }> = [
  { id: "all", label: "All Sponsorships" },
  { id: "kafaalat", label: "Family Kafaalat" },
  { id: "food", label: "Food & Meals" },
  { id: "uplift", label: "Education & Skills" },
];

export interface QuickSelectionPayload {
  families: number;
  months: number;
  fundType: string;
  nonce: number;
}

interface SponsorPackagesProps {
  quickSelection?: QuickSelectionPayload | null;
}

function SponsorPackagesContent({ quickSelection }: SponsorPackagesProps) {
  const toast = useToast();
  const [activeCategory, setActiveCategory] = React.useState<SponsorCategory>("all");

  // Cart maps packageId -> quantity
  const [cart, setCart] = React.useState<Record<string, number>>({
    "family-ration": 1,
  });
  const [frequency, setFrequency] = React.useState<"monthly" | "one-time">("monthly");
  const [fundType, setFundType] = React.useState<string>("zakat");
  const [checkoutStep, setCheckoutStep] = React.useState<"cart" | "details" | "confirmed">("cart");

  // Donor details
  const [donorName, setDonorName] = React.useState("");
  const [donorPhone, setDonorPhone] = React.useState("");
  const [donorEmail, setDonorEmail] = React.useState("");
  const [pledgeId, setPledgeId] = React.useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = React.useState(false);
  const [copiedIban, setCopiedIban] = React.useState(false);

  // Sync hero Quick-Sponsor Bar selection into cart
  React.useEffect(() => {
    if (!quickSelection) return;
    const totalUnits = quickSelection.families * quickSelection.months;
    setCart((prev) => ({ ...prev, "family-ration": totalUnits }));
    setFundType(quickSelection.fundType);
    setFrequency(quickSelection.months === 1 ? "monthly" : "one-time");
    setCheckoutStep("cart");
    toast.success(
      "Added to Sponsorship Cart",
      `${quickSelection.families} ${quickSelection.families === 1 ? "family" : "families"} × ${quickSelection.months} ${quickSelection.months === 1 ? "month" : "months"} selected.`
    );
  }, [quickSelection, toast]);

  const updateQty = (id: string, delta: number) => {
    setCart((prev) => {
      const next = (prev[id] ?? 0) + delta;
      if (next <= 0) {
        const copy = { ...prev };
        delete copy[id];
        return copy;
      }
      return { ...prev, [id]: Math.min(50, next) };
    });
    if (checkoutStep === "confirmed") setCheckoutStep("cart");
  };

  const cartItems = SPONSOR_PACKAGES.filter((pkg) => (cart[pkg.id] ?? 0) > 0).map(
    (pkg) => ({
      ...pkg,
      qty: cart[pkg.id] ?? 0,
      subtotal: pkg.price * (cart[pkg.id] ?? 0),
    })
  );

  const totalAmount = cartItems.reduce((sum, item) => sum + item.subtotal, 0);
  const totalCount = cartItems.reduce((sum, item) => sum + item.qty, 0);

  const matchingAccount =
    BANK_ACCOUNTS.find((a) => a.type === fundType) ?? BANK_ACCOUNTS[0];

  const visiblePackages = SPONSOR_PACKAGES.filter((pkg) =>
    activeCategory === "all" ? true : pkg.category === activeCategory
  );

  const handleCopyIban = async () => {
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      await navigator.clipboard.writeText(matchingAccount.iban);
      setCopiedIban(true);
      toast.success("IBAN Copied", `${matchingAccount.bank} IBAN copied to clipboard.`);
      setTimeout(() => setCopiedIban(false), 2000);
    }
  };

  const handleConfirmPledge = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!donorName.trim() || !donorPhone.trim()) {
      toast.error(
        "Required Details",
        "Please enter your full name and WhatsApp number so we can send monthly updates."
      );
      return;
    }

    const items = cartItems
      .map((item) => ({
        packageCode: PACKAGE_API_CODE_MAP[item.id],
        quantity: item.qty,
      }))
      .filter((item) => Boolean(item.packageCode));

    if (items.length === 0) {
      toast.error("Empty Cart", "Please select at least one sponsorship package.");
      return;
    }

    setIsSubmitting(true);
    try {
      const result = await api.createSponsorship({
        items,
        frequency,
        durationMonths: 1,
        fundType: fundType as CreateSponsorshipPayload["fundType"],
        paymentMethod: "bank_transfer",
        donorName: donorName.trim(),
        donorPhone: donorPhone.trim(),
        donorEmail: donorEmail.trim() || undefined,
      });

      setPledgeId(result.sponsorshipId);
      setCheckoutStep("confirmed");
      toast.success("Sponsorship Pledge Saved!", `Live Reference ID: ${result.sponsorshipId}`);
    } catch (error) {
      toast.error("Could Not Save Sponsorship", getErrorMessage(error));
    } finally {
      setIsSubmitting(false);
    }
  };

  const whatsappConfirmUrl = `https://wa.me/${CONTACT.whatsapp.replace(
    /[^0-9]/g,
    ""
  )}?text=${encodeURIComponent(
    `Assalam-o-Alaikum TSF! I have created Sponsorship Pledge ${
      pledgeId ?? ""
    } for PKR ${totalAmount.toLocaleString()} (${fundType.toUpperCase()} - ${frequency}). Name: ${donorName}.`
  )}`;

  return (
    <section
      id="sponsor-packages"
      className="bg-white py-12 lg:py-16"
      aria-labelledby="sponsor-packages-heading"
    >
      <div className="max-w-[1220px] mx-auto px-4">
        <SectionRibbon
          id="sponsor-packages-heading"
          prefix="Be a"
          emphasis="Family Sponsor"
          subtitle="Select one or combine multiple sponsorship packages — your live cart updates instantly for transparent checkout."
        />

        {/* Saylani-Style Category Filter Pills */}
        <div
          className="flex flex-wrap items-center justify-center gap-2 mb-10"
          role="tablist"
          aria-label="Filter sponsorship packages"
        >
          {CATEGORY_TABS.map((tab) => {
            const active = activeCategory === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveCategory(tab.id)}
                className={cn(
                  "px-5 py-2.5 rounded-full font-display text-xs sm:text-sm font-semibold border transition-all cursor-pointer",
                  active
                    ? "bg-navy-900 text-white border-navy-900 shadow-sm"
                    : "bg-surface text-navy-800 border-gray-200 hover:border-sky-400 hover:bg-sky-50"
                )}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* 12-Col Layout: 8 Cols Package Cards + 4 Cols Sticky Live Sponsorship Cart */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left: Modular "Be a Sponsor" Cards Grid (8 cols) */}
          <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-6">
            {visiblePackages.map((pkg, idx) => {
              const qty = cart[pkg.id] ?? 0;
              return (
                <Reveal key={pkg.id} variant="fade-up" delay={idx * 60} className="h-full">
                  <article
                    className={cn(
                      "group h-full flex flex-col bg-white rounded-2xl border overflow-hidden transition-all duration-300",
                      qty > 0
                        ? "border-sky-500 ring-2 ring-sky-500/20 shadow-lg"
                        : "border-gray-200 shadow-sm hover:shadow-xl hover:border-sky-300"
                    )}
                  >
                    {/* Card Photo */}
                    <div className="relative aspect-[16/10] overflow-hidden bg-navy-900">
                      <SmartImage
                        src={pkg.image}
                        fallbackSrc="/images/hero/DASTARKHWAAN.jpg"
                        alt={pkg.title}
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                      <div
                        aria-hidden="true"
                        className="absolute inset-0 bg-gradient-to-t from-navy-950/75 via-transparent to-navy-950/25"
                      />

                      <span className="absolute top-3 left-3 px-2.5 py-1 rounded bg-navy-900/90 text-white font-display text-[10px] font-bold uppercase tracking-wider">
                        {pkg.categoryLabel}
                      </span>

                      {pkg.popular && (
                        <span className="absolute top-3 right-3 inline-flex items-center gap-1 px-2.5 py-1 rounded bg-sky-500 text-white font-display text-[10px] font-bold uppercase tracking-wider shadow-sm">
                          <Sparkles className="w-3 h-3" aria-hidden="true" />
                          Most Needed
                        </span>
                      )}

                      <div className="absolute bottom-3 left-3 right-3 flex items-baseline justify-between">
                        <span className="font-mono text-lg font-extrabold text-white drop-shadow">
                          Rs {pkg.price.toLocaleString()}
                        </span>
                        <span className="px-2 py-0.5 rounded bg-white/95 text-navy-900 font-display text-[10.5px] font-bold">
                          {pkg.unit}
                        </span>
                      </div>
                    </div>

                    {/* Card Body */}
                    <div className="p-5 flex flex-col flex-1">
                      <h3 className="font-display text-base sm:text-[17px] font-bold text-navy-900 leading-snug mb-2">
                        {pkg.title}
                      </h3>
                      <p className="text-xs sm:text-[13px] text-gray-600 leading-relaxed mb-4">
                        {pkg.summary}
                      </p>

                      <ul className="space-y-1.5 mb-5">
                        {pkg.includes.map((point) => (
                          <li
                            key={point}
                            className="flex items-start gap-2 text-xs text-gray-700"
                          >
                            <CheckCircle2
                              className="w-3.5 h-3.5 text-sky-600 shrink-0 mt-0.5"
                              aria-hidden="true"
                            />
                            <span>{point}</span>
                          </li>
                        ))}
                      </ul>

                      {/* Saylani-Style Add / Quantity Stepper */}
                      <div className="mt-auto pt-3 border-t border-gray-100">
                        {qty === 0 ? (
                          <button
                            type="button"
                            onClick={() => updateQty(pkg.id, 1)}
                            className="w-full inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-lg bg-navy-900 hover:bg-sky-600 text-white font-display text-xs sm:text-sm font-bold transition-colors cursor-pointer"
                          >
                            <Plus className="w-4 h-4" aria-hidden="true" />
                            Add to Sponsorship
                          </button>
                        ) : (
                          <div className="flex items-center justify-between gap-2 p-1.5 rounded-lg bg-sky-50 border border-sky-200">
                            <button
                              type="button"
                              onClick={() => updateQty(pkg.id, -1)}
                              aria-label={`Remove one ${pkg.title}`}
                              className="w-8 h-8 rounded-md bg-white border border-sky-200 text-navy-900 hover:bg-navy-900 hover:text-white flex items-center justify-center transition-colors cursor-pointer"
                            >
                              <Minus className="w-4 h-4" />
                            </button>
                            <span className="font-mono text-xs sm:text-sm font-bold text-navy-900">
                              {qty} Selected &bull; Rs{" "}
                              {(qty * pkg.price).toLocaleString()}
                            </span>
                            <button
                              type="button"
                              onClick={() => updateQty(pkg.id, 1)}
                              aria-label={`Add one more ${pkg.title}`}
                              className="w-8 h-8 rounded-md bg-navy-900 text-white hover:bg-sky-600 flex items-center justify-center transition-colors cursor-pointer"
                            >
                              <Plus className="w-4 h-4" />
                            </button>
                          </div>
                        )}
                      </div>
                    </div>
                  </article>
                </Reveal>
              );
            })}
          </div>

          {/* Right: Sticky Live Sponsorship Summary Cart & 2-Step Checkout (4 cols) */}
          <aside className="lg:col-span-4 lg:sticky lg:top-[104px]">
            <div className="rounded-2xl bg-white border-2 border-navy-900 shadow-xl overflow-hidden">
              {/* Cart Header */}
              <div className="bg-trust-ribbon px-5 py-4 text-white flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <ShoppingBag className="w-5 h-5 text-sky-300" aria-hidden="true" />
                  <div>
                    <h3 className="font-display text-base font-bold leading-tight">
                      Your Sponsorship Cart
                    </h3>
                    <p className="text-[11px] text-sky-200">
                      {totalCount} {totalCount === 1 ? "item" : "items"} selected
                    </p>
                  </div>
                </div>
                <span className="px-2.5 py-1 rounded bg-white/15 font-mono text-xs font-bold text-sky-200">
                  PKR
                </span>
              </div>

              <div className="p-5 space-y-5">
                {/* STEP 1: CART REVIEW */}
                {checkoutStep === "cart" && (
                  <>
                    {cartItems.length === 0 ? (
                      <div className="py-8 text-center space-y-2">
                        <p className="font-display text-sm font-bold text-navy-900">
                          Your sponsorship cart is empty
                        </p>
                        <p className="text-xs text-gray-500">
                          Click &ldquo;Add to Sponsorship&rdquo; on any family or
                          education package to begin.
                        </p>
                      </div>
                    ) : (
                      <>
                        {/* Selected Items List */}
                        <div className="space-y-3 max-h-[240px] overflow-y-auto pr-1">
                          {cartItems.map((item) => (
                            <div
                              key={item.id}
                              className="p-3 rounded-xl bg-surface border border-gray-200 flex items-start justify-between gap-2"
                            >
                              <div className="min-w-0">
                                <p className="font-display text-xs font-bold text-navy-900 leading-snug">
                                  {item.title}
                                </p>
                                <p className="font-mono text-[11px] text-gray-600 mt-0.5">
                                  {item.qty} × Rs {item.price.toLocaleString()}
                                </p>
                              </div>
                              <div className="flex items-center gap-2 shrink-0">
                                <span className="font-mono text-xs font-bold text-navy-900">
                                  Rs {item.subtotal.toLocaleString()}
                                </span>
                                <button
                                  type="button"
                                  onClick={() => updateQty(item.id, -item.qty)}
                                  aria-label={`Remove ${item.title}`}
                                  className="p-1 text-gray-400 hover:text-red-500 transition-colors cursor-pointer"
                                >
                                  <Trash2 className="w-3.5 h-3.5" />
                                </button>
                              </div>
                            </div>
                          ))}
                        </div>

                        {/* Frequency & Fund Type */}
                        <div className="space-y-3 pt-3 border-t border-gray-100">
                          <div>
                            <span className="block font-display text-[11px] font-bold uppercase tracking-wider text-gray-500 mb-1.5">
                              Giving Schedule
                            </span>
                            <div className="grid grid-cols-2 gap-1.5">
                              {(["monthly", "one-time"] as const).map((freq) => (
                                <button
                                  key={freq}
                                  type="button"
                                  onClick={() => setFrequency(freq)}
                                  className={cn(
                                    "py-2 rounded-md font-display text-xs font-bold border transition-colors cursor-pointer",
                                    frequency === freq
                                      ? "bg-navy-900 text-white border-navy-900"
                                      : "bg-surface text-navy-800 border-gray-200 hover:border-sky-400"
                                  )}
                                >
                                  {freq === "monthly" ? "Monthly Sponsor" : "One-Time Gift"}
                                </button>
                              ))}
                            </div>
                          </div>

                          <div>
                            <span className="block font-display text-[11px] font-bold uppercase tracking-wider text-gray-500 mb-1.5">
                              Fund Classification
                            </span>
                            <div className="grid grid-cols-3 gap-1.5">
                              {FUND_TYPES.map((ft) => (
                                <button
                                  key={ft.value}
                                  type="button"
                                  onClick={() => setFundType(ft.value)}
                                  className={cn(
                                    "py-2 rounded-md font-display text-xs font-bold border transition-colors cursor-pointer",
                                    fundType === ft.value
                                      ? "bg-sky-500 text-white border-sky-500"
                                      : "bg-surface text-navy-800 border-gray-200 hover:border-sky-400"
                                  )}
                                >
                                  {ft.label}
                                </button>
                              ))}
                            </div>
                          </div>
                        </div>

                        {/* Total Row */}
                        <div className="p-4 rounded-xl bg-sky-50 border border-sky-200 flex items-baseline justify-between">
                          <div>
                            <span className="block font-display text-xs font-bold text-navy-900">
                              Total Sponsorship
                            </span>
                            <span className="text-[11px] text-sky-700 capitalize">
                              {fundType} ledger &bull; {frequency}
                            </span>
                          </div>
                          <span className="font-mono text-2xl font-extrabold text-navy-900">
                            Rs {totalAmount.toLocaleString()}
                          </span>
                        </div>

                        <button
                          type="button"
                          onClick={() => setCheckoutStep("details")}
                          className="w-full inline-flex items-center justify-center gap-2 py-3.5 px-5 rounded-lg bg-navy-900 hover:bg-sky-600 text-white font-display font-bold text-sm shadow-md transition-colors cursor-pointer"
                        >
                          Proceed to Sponsor Details
                          <ArrowRight className="w-4 h-4" />
                        </button>
                      </>
                    )}
                  </>
                )}

                {/* STEP 2: SPONSOR DETAILS & VERIFIED BANK ACCOUNT */}
                {checkoutStep === "details" && (
                  <form onSubmit={handleConfirmPledge} className="space-y-4 animate-fade-in">
                    <div className="flex items-center justify-between text-xs pb-2 border-b border-gray-100">
                      <button
                        type="button"
                        onClick={() => setCheckoutStep("cart")}
                        className="inline-flex items-center gap-1 font-display font-bold text-sky-700 hover:text-navy-900 cursor-pointer"
                      >
                        <ArrowLeft className="w-3.5 h-3.5" />
                        Edit Cart
                      </button>
                      <span className="font-mono font-bold text-navy-900">
                        PKR {totalAmount.toLocaleString()}
                      </span>
                    </div>

                    <div>
                      <label htmlFor="sp-name" className="block label-trust mb-1">
                        Sponsor Full Name <span className="text-sky-600">*</span>
                      </label>
                      <input
                        id="sp-name"
                        type="text"
                        required
                        value={donorName}
                        onChange={(e) => setDonorName(e.target.value)}
                        placeholder="e.g. Amir Hassan"
                        className="w-full h-10 px-3 rounded-md border border-gray-300 text-sm text-navy-900 focus:outline-none focus:border-sky-500"
                      />
                    </div>

                    <div>
                      <label htmlFor="sp-phone" className="block label-trust mb-1">
                        WhatsApp Number (for monthly proof){" "}
                        <span className="text-sky-600">*</span>
                      </label>
                      <input
                        id="sp-phone"
                        type="tel"
                        required
                        value={donorPhone}
                        onChange={(e) => setDonorPhone(e.target.value)}
                        placeholder="+92 300 1234567"
                        className="w-full h-10 px-3 rounded-md border border-gray-300 text-sm text-navy-900 focus:outline-none focus:border-sky-500"
                      />
                    </div>

                    <div>
                      <label htmlFor="sp-email" className="block label-trust mb-1">
                        Email Address (Optional)
                      </label>
                      <input
                        id="sp-email"
                        type="email"
                        value={donorEmail}
                        onChange={(e) => setDonorEmail(e.target.value)}
                        placeholder="you@example.com"
                        className="w-full h-10 px-3 rounded-md border border-gray-300 text-sm text-navy-900 focus:outline-none focus:border-sky-500"
                      />
                    </div>

                    {/* Matching Verified Bank Transfer Box */}
                    <div className="p-3.5 rounded-xl bg-surface border border-navy-100 space-y-1.5 text-xs">
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-display font-bold text-navy-900">
                          {matchingAccount.bank} ({fundType.toUpperCase()})
                        </span>
                        <button
                          type="button"
                          onClick={handleCopyIban}
                          className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-white border border-gray-200 font-display text-[11px] font-bold text-navy-900 hover:border-sky-500 cursor-pointer"
                        >
                          <Copy className="w-3 h-3 text-sky-600" />
                          {copiedIban ? "Copied" : "Copy IBAN"}
                        </button>
                      </div>
                      <p className="font-mono text-[11px] text-gray-700 break-all">
                        {matchingAccount.iban}
                      </p>
                    </div>

                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full py-3.5 px-5 rounded-lg bg-sky-500 hover:bg-navy-900 text-white font-display font-bold text-sm shadow-md transition-colors disabled:opacity-60 cursor-pointer"
                    >
                      {isSubmitting ? "Saving Pledge..." : "Confirm Sponsorship Pledge"}
                    </button>
                  </form>
                )}

                {/* STEP 3: CONFIRMED PLEDGE RECEIPT */}
                {checkoutStep === "confirmed" && pledgeId && (
                  <div className="space-y-4 text-center py-2 animate-fade-in">
                    <div className="w-12 h-12 rounded-full bg-sky-100 text-sky-600 flex items-center justify-center mx-auto">
                      <CheckCircle2 className="w-7 h-7" />
                    </div>
                    <div>
                      <p className="font-display text-xs font-bold uppercase tracking-wider text-sky-600">
                        Sponsorship Pledge Created
                      </p>
                      <h4 className="font-mono text-lg font-extrabold text-navy-900 mt-0.5">
                        {pledgeId}
                      </h4>
                      <p className="text-xs text-gray-600 mt-1">
                        Thank you, <strong>{donorName}</strong>! Transfer{" "}
                        <strong className="font-mono">
                          Rs {totalAmount.toLocaleString()}
                        </strong>{" "}
                        to {matchingAccount.bank} and share your slip on WhatsApp
                        for your assigned family code.
                      </p>
                    </div>

                    <a
                      href={whatsappConfirmUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full inline-flex items-center justify-center gap-2 py-3 px-4 rounded-lg bg-navy-900 hover:bg-sky-600 text-white font-display text-xs font-bold transition-colors"
                    >
                      <MessageCircle className="w-4 h-4 text-sky-300" />
                      Send Slip on WhatsApp
                    </a>

                    <button
                      type="button"
                      onClick={() => setCheckoutStep("cart")}
                      className="text-xs font-display font-semibold text-gray-500 hover:text-navy-900 cursor-pointer"
                    >
                      Modify Sponsorship Cart
                    </button>
                  </div>
                )}

                {/* Footer Security Note */}
                <p className="text-[11px] text-gray-500 text-center flex items-center justify-center gap-1.5 pt-2 border-t border-gray-100">
                  <ShieldCheck className="w-3.5 h-3.5 text-sky-600 shrink-0" />
                  Separate Zakat ledger &bull; Pause or adjust monthly anytime
                </p>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}

export function SponsorPackages(props: SponsorPackagesProps) {
  return (
    <ErrorBoundary fallback={null}>
      <SponsorPackagesContent {...props} />
    </ErrorBoundary>
  );
}
