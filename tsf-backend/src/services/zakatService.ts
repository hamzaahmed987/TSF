import { prisma } from '../lib/prisma';
import type { ZakatAssetsInput } from '../validators/community.validator';

const FALLBACK_GOLD_PER_TOLA = 280_000;
const FALLBACK_SILVER_PER_TOLA = 3_350;
const GOLD_NISAB_TOLA = 7.5;
const SILVER_NISAB_TOLA = 52.5;
const ZAKAT_RATE = 0.025;

export const zakatService = {
  async getLatestNisab() {
    const latest = await prisma.nisabRate.findFirst({
      orderBy: { effectiveDate: 'desc' },
      select: {
        goldPerTolaPkr: true,
        silverPerTolaPkr: true,
        effectiveDate: true,
        source: true,
      },
    });

    const goldPerTola = latest?.goldPerTolaPkr ?? FALLBACK_GOLD_PER_TOLA;
    const silverPerTola = latest?.silverPerTolaPkr ?? FALLBACK_SILVER_PER_TOLA;

    return {
      goldPerTola,
      silverPerTola,
      goldNisabPkr: Math.round(goldPerTola * GOLD_NISAB_TOLA),
      silverNisabPkr: Math.round(silverPerTola * SILVER_NISAB_TOLA),
      date: (latest?.effectiveDate ?? new Date()).toISOString().slice(0, 10),
      source: latest?.source ?? 'Karachi Sarafa Market (Default)',
    };
  },

  async calculateZakat(assets: ZakatAssetsInput) {
    const nisab = await this.getLatestNisab();

    const goldValuePkr = Math.round(assets.goldTola * nisab.goldPerTola);
    const silverValuePkr = Math.round(assets.silverTola * nisab.silverPerTola);

    const totalAssetsPkr = Math.round(
      assets.cash +
        goldValuePkr +
        silverValuePkr +
        assets.businessAssets +
        assets.investments +
        assets.receivables +
        assets.other
    );

    const netZakatableWealthPkr = Math.max(0, Math.round(totalAssetsPkr - assets.liabilities));
    // Standard Pakistan/Hanafi precautionary threshold uses Silver Nisab (52.5 tola)
    const isEligible = netZakatableWealthPkr >= nisab.silverNisabPkr;
    const zakatPayablePkr = isEligible ? Math.round(netZakatableWealthPkr * ZAKAT_RATE) : 0;

    return {
      totalAssetsPkr,
      liabilitiesPkr: Math.round(assets.liabilities),
      netZakatableWealthPkr,
      nisabThresholdPkr: nisab.silverNisabPkr,
      goldNisabPkr: nisab.goldNisabPkr,
      silverNisabPkr: nisab.silverNisabPkr,
      nisabDate: nisab.date,
      isEligible,
      zakatPayablePkr,
      breakdown: {
        cashPkr: Math.round(assets.cash),
        goldValuePkr,
        silverValuePkr,
        businessAssetsPkr: Math.round(assets.businessAssets),
        investmentsPkr: Math.round(assets.investments),
        receivablesPkr: Math.round(assets.receivables),
        otherPkr: Math.round(assets.other),
      },
    };
  },
};
