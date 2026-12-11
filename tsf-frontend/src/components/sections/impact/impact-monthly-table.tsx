"use client";

import * as React from "react";
import { Download, CalendarCheck2 } from "lucide-react";
import { MONTHLY_IMPACT_TABLE } from "@/lib/constants";
import { ErrorBoundary } from "@/components/ui/error-boundary";
import { SectionRibbon } from "@/components/ui/section-ribbon";
import { Reveal } from "@/components/ui/reveal";
import { useToast } from "@/components/ui/toast";
import { api } from "@/lib/api";

interface ImpactRow {
  month: string;
  meals: number;
  rationBags: number;
  feesPaid: number;
  hunarStudents: number;
  hunarEarning: number;
}

function ImpactMonthlyTableContent() {
  const toast = useToast();
  const [rowsData, setRowsData] = React.useState<ImpactRow[]>([...MONTHLY_IMPACT_TABLE]);
  const [isLive, setIsLive] = React.useState(false);

  React.useEffect(() => {
    let active = true;
    api
      .getMonthlyImpact()
      .then((liveRows) => {
        if (active && Array.isArray(liveRows) && liveRows.length > 0) {
          setRowsData(
            liveRows.map((r) => ({
              month: r.month,
              meals: r.meals,
              rationBags: r.rationBags,
              feesPaid: r.feesPaid,
              hunarStudents: r.hunarEnrolled,
              hunarEarning: r.hunarEarning,
            }))
          );
          setIsLive(true);
        }
      })
      .catch(() => {
        // Keep baseline table if backend is offline
      });
    return () => {
      active = false;
    };
  }, []);

  const totals = React.useMemo(
    () =>
      rowsData.reduce(
        (acc, row) => ({
          meals: acc.meals + row.meals,
          rationBags: acc.rationBags + row.rationBags,
          feesPaid: acc.feesPaid + row.feesPaid,
          hunarStudents: acc.hunarStudents + row.hunarStudents,
          hunarEarning: acc.hunarEarning + row.hunarEarning,
        }),
        { meals: 0, rationBags: 0, feesPaid: 0, hunarStudents: 0, hunarEarning: 0 }
      ),
    [rowsData]
  );

  const handleExportCsv = () => {
    const headers = [
      "Month",
      "Meals Served",
      "Ration Bags",
      "Fees Paid",
      "Hunar Students",
      "Graduates Earning",
    ];
    const rows: Array<Array<string | number>> = rowsData.map((r) => [
      r.month,
      r.meals,
      r.rationBags,
      r.feesPaid,
      r.hunarStudents,
      r.hunarEarning,
    ]);
    rows.push([
      `${rowsData.length}-Month Total`,
      totals.meals,
      totals.rationBags,
      totals.feesPaid,
      totals.hunarStudents,
      totals.hunarEarning,
    ]);

    const csv = [headers.join(","), ...rows.map((r) => r.join(","))].join("\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "tsf-monthly-impact-2026.csv";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);

    toast.success("CSV Downloaded", "Saved tsf-monthly-impact-2026.csv to your device.");
  };

  return (
    <section
      className="bg-white py-16 lg:py-20"
      aria-labelledby="impact-monthly-heading"
    >
      <div className="max-w-[1170px] mx-auto px-4">
        <SectionRibbon
          id="impact-monthly-heading"
          prefix="Monthly"
          emphasis="Field Ledger"
          subtitle="An unfiltered, month-by-month record of actual Karachi deliveries — exportable for donor verification."
        />

        <Reveal variant="fade-up">
          {/* Top Utility Toolbar */}
          <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
            <span className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-navy-900">
              <CalendarCheck2 className="w-4 h-4 text-sky-600" aria-hidden="true" />
              Reporting Window: {rowsData[rowsData.length - 1]?.month ?? "Aug 2026"} –{" "}
              {rowsData[0]?.month ?? "Dec 2026"}
              {isLive && (
                <span className="px-2 py-0.5 rounded-full bg-sky-100 text-sky-700 font-display text-[10px] font-bold uppercase">
                  Live DB
                </span>
              )}
            </span>
            <button
              type="button"
              onClick={handleExportCsv}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-[5px] bg-navy-900 hover:bg-sky-600 text-white font-display text-xs font-semibold shadow-xs transition-colors cursor-pointer"
            >
              <Download className="w-3.5 h-3.5" aria-hidden="true" />
              Export Ledger (CSV)
            </button>
          </div>

          {/* Crisp Elevated Table */}
          <div className="rounded-2xl border border-gray-200 shadow-sm overflow-hidden bg-white">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse min-w-[680px]">
                <thead>
                  <tr className="bg-navy-900 text-white">
                    <th className="px-6 py-4 font-display text-xs font-bold uppercase tracking-wider">
                      Month
                    </th>
                    <th className="px-5 py-4 font-display text-xs font-bold uppercase tracking-wider text-center">
                      Dastarkhwan Meals
                    </th>
                    <th className="px-5 py-4 font-display text-xs font-bold uppercase tracking-wider text-center">
                      Ration Bags
                    </th>
                    <th className="px-5 py-4 font-display text-xs font-bold uppercase tracking-wider text-center">
                      Fees Paid
                    </th>
                    <th className="px-5 py-4 font-display text-xs font-bold uppercase tracking-wider text-center">
                      Hunar Trainees
                    </th>
                    <th className="px-5 py-4 font-display text-xs font-bold uppercase tracking-wider text-center">
                      Graduates Earning
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100 text-sm">
                  {rowsData.map((row, idx) => (
                    <tr
                      key={row.month}
                      className={
                        idx % 2 === 0
                          ? "bg-white hover:bg-sky-50/60 transition-colors"
                          : "bg-surface/70 hover:bg-sky-50/60 transition-colors"
                      }
                    >
                      <td className="px-6 py-4 font-display font-bold text-navy-900">
                        <span className="inline-flex items-center gap-2">
                          {row.month}
                          {idx === 0 && (
                            <span className="px-2 py-0.5 rounded-full bg-sky-100 text-sky-700 font-display text-[10px] font-bold uppercase">
                              Latest
                            </span>
                          )}
                        </span>
                      </td>
                      <td className="px-5 py-4 font-mono font-semibold text-navy-800 text-center">
                        {row.meals.toLocaleString()}
                      </td>
                      <td className="px-5 py-4 font-mono font-semibold text-navy-800 text-center">
                        {row.rationBags}
                      </td>
                      <td className="px-5 py-4 font-mono font-semibold text-navy-800 text-center">
                        {row.feesPaid}
                      </td>
                      <td className="px-5 py-4 font-mono font-semibold text-navy-800 text-center">
                        {row.hunarStudents}
                      </td>
                      <td className="px-5 py-4 font-mono font-bold text-sky-700 text-center">
                        {row.hunarEarning}
                      </td>
                    </tr>
                  ))}
                </tbody>
                <tfoot>
                  <tr className="bg-sky-50 border-t-2 border-navy-200 font-bold text-navy-900">
                    <td className="px-6 py-4 font-display text-xs sm:text-sm uppercase tracking-wider">
                      {rowsData.length}-Month Cumulative Total
                    </td>
                    <td className="px-5 py-4 font-mono text-base text-center">
                      {totals.meals.toLocaleString()}
                    </td>
                    <td className="px-5 py-4 font-mono text-base text-center">
                      {totals.rationBags}
                    </td>
                    <td className="px-5 py-4 font-mono text-base text-center">
                      {totals.feesPaid}
                    </td>
                    <td className="px-5 py-4 font-mono text-base text-center">
                      {totals.hunarStudents}
                    </td>
                    <td className="px-5 py-4 font-mono text-base text-sky-700 text-center">
                      {totals.hunarEarning}
                    </td>
                  </tr>
                </tfoot>
              </table>
            </div>
          </div>

          <p className="mt-5 text-center text-xs sm:text-sm text-gray-500">
            Updated weekly from Karachi field logs. Independent external audit
            report will be published upon completion of our first full fiscal year.
          </p>
        </Reveal>
      </div>
    </section>
  );
}

export function ImpactMonthlyTable() {
  return (
    <ErrorBoundary fallback={null}>
      <ImpactMonthlyTableContent />
    </ErrorBoundary>
  );
}
