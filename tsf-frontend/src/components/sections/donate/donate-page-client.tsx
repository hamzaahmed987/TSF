"use client";

import * as React from "react";
import { DonatePortal, type ZakatPrefill } from "@/components/sections/donate/donate-portal";
import { ZakatCalculator } from "@/components/sections/donate/zakat-calculator";
import { TransparencyBankAccounts } from "@/components/sections/transparency/transparency-bank-accounts";

export function DonatePageClient() {
  const [zakatPrefill, setZakatPrefill] = React.useState<ZakatPrefill | null>(null);

  const handleDonateZakat = (amount: number) => {
    setZakatPrefill({ amount, nonce: Date.now() });
  };

  return (
    <div className="flex flex-col">
      {/* 1. Full-Bleed Donation Hero + Express Donation Portal */}
      <DonatePortal zakatPrefill={zakatPrefill} />

      {/* 2. Built-In Interactive 2.5% Zakat Calculator */}
      <ZakatCalculator onDonateZakat={handleDonateZakat} />

      {/* 3. Verified Direct Bank Accounts (HBL General, Meezan Zakat, Meezan Sadqa) */}
      <TransparencyBankAccounts />
    </div>
  );
}
