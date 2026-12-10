import type { Metadata } from "next";
import { TransparencyHero } from "@/components/sections/transparency/transparency-hero";
import { TransparencyIndicators } from "@/components/sections/transparency/transparency-indicators";
import { TransparencyBankAccounts } from "@/components/sections/transparency/transparency-bank-accounts";
import { TransparencyMoneyUsage } from "@/components/sections/transparency/transparency-money-usage";
import { TransparencyLedgers } from "@/components/sections/transparency/transparency-ledgers";
import { TransparencyAudit } from "@/components/sections/transparency/transparency-audit";
import { TransparencyContact } from "@/components/sections/transparency/transparency-contact";

export const metadata: Metadata = {
  title: "Transparency & Verified Accounts — Tarannum Saeed Foundation",
  description:
    "Verify Tarannum Saeed Foundation's registration status, separate Zakat and Sadqa bank accounts (HBL & Meezan Bank), 85/10/5 fund allocation, and independent audit progress.",
};

export default function Transparency() {
  return (
    <div className="flex flex-col">
      <TransparencyHero />
      <TransparencyIndicators />
      <TransparencyBankAccounts />
      <TransparencyMoneyUsage />
      <TransparencyLedgers />
      <TransparencyAudit />
      <TransparencyContact />
    </div>
  );
}
