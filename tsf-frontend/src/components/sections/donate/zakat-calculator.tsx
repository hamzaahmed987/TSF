"use client";

import * as React from "react";
import { Calculator, ArrowUpRight, ShieldCheck, RotateCcw } from "lucide-react";
import { ErrorBoundary } from "@/components/ui/error-boundary";
import { SectionRibbon } from "@/components/ui/section-ribbon";
import { Reveal } from "@/components/ui/reveal";
import { api, type LiveNisabResponse } from "@/lib/api";

interface ZakatCalculatorProps {
  onDonateZakat?: (amount: number) => void;
}

function ZakatCalculatorContent({ onDonateZakat }: ZakatCalculatorProps) {
  const [cashSavings, setCashSavings] = React.useState("");
  const [goldSilver, setGoldSilver] = React.useState("");
  const [investments, setInvestments] = React.useState("");
  const [businessStock, setBusinessStock] = React.useState("");
  const [liabilities, setLiabilities] = React.useState("");
  const [nisab, setNisab] = React.useState<LiveNisabResponse | null>(null);

  React.useEffect(() => {
    let active = true;
    api
      .getNisabValue()
      .then((data) => {
        if (active) setNisab(data);
      })
      .catch(() => {
        // Fallback silently to standard 2.5% calculation if API is offline
      });
    return () => {
      active = false;
    };
  }, []);

  const parse = (v: string) => Math.max(0, parseFloat(v) || 0);

  const totalAssets =
    parse(cashSavings) +
    parse(goldSilver) +
    parse(investments) +
    parse(businessStock);
  const totalLiabilities = parse(liabilities);
  const netZakatable = Math.max(0, totalAssets - totalLiabilities);
  const silverNisab = nisab?.silverNisabPkr ?? 175875;
  const meetsNisab = netZakatable === 0 || netZakatable >= silverNisab;
  const zakatPayable = netZakatable >= silverNisab ? Math.round(netZakatable * 0.025) : 0;

  const handleReset = () => {
    setCashSavings("");
    setGoldSilver("");
    setInvestments("");
    setBusinessStock("");
    setLiabilities("");
  };

  const handleApplyToDonate = () => {
    if (zakatPayable < 100) return;
    onDonateZakat?.(zakatPayable);
    document
      .getElementById("donate-portal-top")
      ?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="zakat-calculator"
      className="bg-surface py-16 lg:py-20 border-t border-gray-200/70"
      aria-labelledby="zakat-calc-heading"
    >
      <div className="max-w-[1140px] mx-auto px-4">
        <SectionRibbon
          id="zakat-calc-heading"
          prefix="Calculate"
          emphasis="Your Annual Zakat (2.5%)"
          subtitle="Estimate your annual Zakat obligation in PKR, then allocate it directly into TSF's separate Meezan Bank Zakat ledger."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left: Asset & Liability Inputs (7 cols) */}
          <Reveal variant="fade-left" className="lg:col-span-7">
            <div className="p-6 sm:p-8 rounded-2xl bg-white border border-gray-200 shadow-sm space-y-5">
              <div className="flex items-center justify-between gap-2 pb-3 border-b border-gray-100">
                <div className="flex items-center gap-2.5">
                  <div className="w-9 h-9 rounded-lg bg-sky-50 border border-sky-200 text-sky-600 flex items-center justify-center">
                    <Calculator className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <h3 className="font-display text-base sm:text-lg font-bold text-navy-900">
                    Enter Zakatable Assets (PKR)
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={handleReset}
                  className="inline-flex items-center gap-1 text-xs font-display font-semibold text-gray-500 hover:text-navy-900 cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  Reset
                </button>
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="z-cash" className="block label-trust mb-1.5">
                    Cash &amp; Bank Balances
                  </label>
                  <input
                    id="z-cash"
                    type="number"
                    min="0"
                    placeholder="e.g. 250000"
                    value={cashSavings}
                    onChange={(e) => setCashSavings(e.target.value)}
                    className="w-full h-11 px-3.5 rounded-md border border-gray-300 font-mono text-sm text-navy-900 focus:outline-none focus:border-sky-500"
                  />
                </div>

                <div>
                  <label htmlFor="z-gold" className="block label-trust mb-1.5">
                    Gold &amp; Silver Market Value
                  </label>
                  <input
                    id="z-gold"
                    type="number"
                    min="0"
                    placeholder="e.g. 400000"
                    value={goldSilver}
                    onChange={(e) => setGoldSilver(e.target.value)}
                    className="w-full h-11 px-3.5 rounded-md border border-gray-300 font-mono text-sm text-navy-900 focus:outline-none focus:border-sky-500"
                  />
                </div>

                <div>
                  <label htmlFor="z-invest" className="block label-trust mb-1.5">
                    Shares, Funds &amp; Receivables
                  </label>
                  <input
                    id="z-invest"
                    type="number"
                    min="0"
                    placeholder="e.g. 150000"
                    value={investments}
                    onChange={(e) => setInvestments(e.target.value)}
                    className="w-full h-11 px-3.5 rounded-md border border-gray-300 font-mono text-sm text-navy-900 focus:outline-none focus:border-sky-500"
                  />
                </div>

                <div>
                  <label htmlFor="z-stock" className="block label-trust mb-1.5">
                    Business Inventory / Goods
                  </label>
                  <input
                    id="z-stock"
                    type="number"
                    min="0"
                    placeholder="e.g. 0"
                    value={businessStock}
                    onChange={(e) => setBusinessStock(e.target.value)}
                    className="w-full h-11 px-3.5 rounded-md border border-gray-300 font-mono text-sm text-navy-900 focus:outline-none focus:border-sky-500"
                  />
                </div>
              </div>

              <div className="pt-2 border-t border-gray-100">
                <label htmlFor="z-debt" className="block label-trust mb-1.5">
                  Less: Immediate Debts &amp; Liabilities Due
                </label>
                <input
                  id="z-debt"
                  type="number"
                  min="0"
                  placeholder="e.g. 50000"
                  value={liabilities}
                  onChange={(e) => setLiabilities(e.target.value)}
                  className="w-full h-11 px-3.5 rounded-md border border-gray-300 font-mono text-sm text-navy-900 focus:outline-none focus:border-sky-500"
                />
              </div>
            </div>
          </Reveal>

          {/* Right: Live Calculation Summary Card (5 cols) */}
          <Reveal variant="fade-right" delay={100} className="lg:col-span-5">
            <div className="p-6 sm:p-8 rounded-2xl bg-navy-900 text-white shadow-navy-lg space-y-5">
              <div>
                <span className="font-display text-[11px] font-bold uppercase tracking-[0.14em] text-sky-300 block">
                  Live Zakat Estimate
                </span>
                <h3 className="font-display text-xl font-bold text-white">
                  Your 2.5% Zakat Summary
                </h3>
              </div>

              <dl className="space-y-3 text-sm">
                <div className="flex items-center justify-between">
                  <dt className="text-sky-200/80">Total Assets</dt>
                  <dd className="font-mono font-semibold text-white">
                    Rs {totalAssets.toLocaleString()}
                  </dd>
                </div>
                <div className="flex items-center justify-between">
                  <dt className="text-sky-200/80">Less Liabilities</dt>
                  <dd className="font-mono font-semibold text-sky-200">
                    - Rs {totalLiabilities.toLocaleString()}
                  </dd>
                </div>
                <div className="flex items-center justify-between pt-3 border-t border-white/15">
                  <dt className="text-sky-200">Net Zakatable Wealth</dt>
                  <dd className="font-mono font-bold text-white">
                    Rs {netZakatable.toLocaleString()}
                  </dd>
                </div>
              </dl>

              <div className="p-4 rounded-xl bg-navy-950/70 border border-sky-400/30 text-center">
                <span className="block font-display text-xs font-bold uppercase tracking-wider text-sky-300">
                  Zakat Payable (2.5%)
                </span>
                <p className="font-mono text-3xl font-extrabold text-white mt-1">
                  PKR {zakatPayable.toLocaleString()}
                </p>
                <p className="text-[11px] text-sky-200/80 mt-1.5 font-mono">
                  {netZakatable > 0 && !meetsNisab
                    ? `Below Silver Nisab (Rs ${silverNisab.toLocaleString()}) — Zakat not obligatory`
                    : `Silver Nisab (52.5 tola): Rs ${silverNisab.toLocaleString()}${
                        nisab?.date ? ` • ${nisab.date}` : ""
                      }`}
                </p>
              </div>

              <button
                type="button"
                disabled={zakatPayable < 100}
                onClick={handleApplyToDonate}
                className="w-full inline-flex items-center justify-center gap-2 py-3.5 px-5 rounded-lg bg-sky-500 hover:bg-sky-400 text-white font-display font-bold text-sm shadow-lg transition-all disabled:opacity-45 disabled:cursor-not-allowed cursor-pointer"
              >
                Donate This Zakat Amount Now
                <ArrowUpRight className="w-4 h-4" />
              </button>

              <p className="text-[11px] text-sky-200/75 leading-relaxed flex items-start gap-2">
                <ShieldCheck className="w-4 h-4 text-sky-300 shrink-0 mt-0.5" />
                Confirm current gold/silver Nisab rates with your Shariah scholar
                before finalizing annual Zakat.
              </p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

export function ZakatCalculator(props: ZakatCalculatorProps) {
  return (
    <ErrorBoundary fallback={null}>
      <ZakatCalculatorContent {...props} />
    </ErrorBoundary>
  );
}
