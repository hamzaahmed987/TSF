import type { Metadata } from "next";
import { SponsorPageClient } from "@/components/sections/sponsor/sponsor-page-client";

export const metadata: Metadata = {
  title: "Sponsor a Family (Kafaalat) — Tarannum Saeed Foundation",
  description:
    "Adopt a field-verified Karachi family for Rs 9,000/month with monthly WhatsApp delivery photos, separate Zakat ledger, and a pathway to self-reliance through TSF Hunar skills.",
};

export default function SponsorFamilyPage() {
  return <SponsorPageClient />;
}
