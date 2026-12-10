import type { Metadata } from "next";
import { DonatePageClient } from "@/components/sections/donate/donate-page-client";

export const metadata: Metadata = {
  title: "Donate Online & Zakat Calculator — Tarannum Saeed Foundation",
  description:
    "Donate Zakat, Sadqa, or General funds to Tarannum Saeed Foundation in Karachi with a real-time impact calculator, separate bank ledgers, and trackable Donation IDs.",
};

export default function DonatePage() {
  return <DonatePageClient />;
}
