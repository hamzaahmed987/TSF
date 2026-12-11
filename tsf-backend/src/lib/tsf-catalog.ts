import { BankAccountTag, FundType, SponsorshipPackageCode } from '@prisma/client';

export interface BankAccountInfo {
  tag: BankAccountTag;
  fundType: 'zakat' | 'sadqa' | 'general';
  title: string;
  bank: string;
  accountNumber: string;
  iban: string;
  branch: string;
}

export const BANK_ACCOUNTS_BY_TAG: Record<BankAccountTag, BankAccountInfo> = {
  HBL_GENERAL: {
    tag: BankAccountTag.HBL_GENERAL,
    fundType: 'general',
    title: 'Tarannum Saeed Foundation',
    bank: 'HBL',
    accountNumber: '0001-00123456-01',
    iban: 'PK00HABB00010012345601',
    branch: 'Bahadurabad Branch, Karachi',
  },
  MEEZAN_ZAKAT: {
    tag: BankAccountTag.MEEZAN_ZAKAT,
    fundType: 'zakat',
    title: 'Tarannum Saeed Foundation - Zakat',
    bank: 'Meezan Bank',
    accountNumber: '0002-00123456-01',
    iban: 'PK00MEZN00020012345601',
    branch: 'Bahadurabad Branch, Karachi',
  },
  MEEZAN_SADQA: {
    tag: BankAccountTag.MEEZAN_SADQA,
    fundType: 'sadqa',
    title: 'Tarannum Saeed Foundation - Sadqa',
    bank: 'Meezan Bank',
    accountNumber: '0003-00123456-01',
    iban: 'PK00MEZN00030012345601',
    branch: 'Bahadurabad Branch, Karachi',
  },
};

/**
 * Enforces TSF's strict separate-ledger bank routing:
 * - Zakat donations ALWAYS route to Meezan Zakat (never mixed with General/Admin)
 * - Sadqa donations ALWAYS route to Meezan Sadqa
 * - General donations route to HBL General
 */
export function resolveBankAccountTag(fundType: FundType): BankAccountTag {
  switch (fundType) {
    case FundType.ZAKAT:
      return BankAccountTag.MEEZAN_ZAKAT;
    case FundType.SADQA:
      return BankAccountTag.MEEZAN_SADQA;
    case FundType.GENERAL:
    default:
      return BankAccountTag.HBL_GENERAL;
  }
}

export interface SponsorshipPackageDefinition {
  code: SponsorshipPackageCode;
  apiCode: string;
  label: string;
  unitPricePkr: number;
  unitLabel: string;
  zakatEligible: boolean;
}

/** Authoritative server-side package catalog (matches /sponsor-family UI) */
export const SPONSORSHIP_PACKAGES: Record<SponsorshipPackageCode, SponsorshipPackageDefinition> = {
  FULL_FAMILY: {
    code: SponsorshipPackageCode.FULL_FAMILY,
    apiCode: 'full_family',
    label: 'Family Ration + Child Education Bundle',
    unitPricePkr: 15000,
    unitLabel: 'per month',
    zakatEligible: true,
  },
  RATION_BAG: {
    code: SponsorshipPackageCode.RATION_BAG,
    apiCode: 'ration_bag',
    label: 'Adopt 1 Family — Monthly Ration',
    unitPricePkr: 9000,
    unitLabel: 'per month',
    zakatEligible: true,
  },
  ORPHAN_SUPPORT: {
    code: SponsorshipPackageCode.ORPHAN_SUPPORT,
    apiCode: 'orphan_support',
    label: 'Widow & Orphan Household Kafaalat',
    unitPricePkr: 12000,
    unitLabel: 'per month',
    zakatEligible: true,
  },
  TALEEM_STUDENT: {
    code: SponsorshipPackageCode.TALEEM_STUDENT,
    apiCode: 'taleem_student',
    label: 'University Semester Scholarship',
    unitPricePkr: 35000,
    unitLabel: 'per semester',
    zakatEligible: true,
  },
  HUNAR_TRAINEE: {
    code: SponsorshipPackageCode.HUNAR_TRAINEE,
    apiCode: 'hunar_trainee',
    label: 'Hunar Breadwinner Course + Toolkit',
    unitPricePkr: 43000,
    unitLabel: 'full course',
    zakatEligible: true,
  },
  DASTARKHWAN_TABLE: {
    code: SponsorshipPackageCode.DASTARKHWAN_TABLE,
    apiCode: 'dastarkhwan_table',
    label: '30 Daily Dastarkhwan Meals',
    unitPricePkr: 6000,
    unitLabel: '30 meals',
    zakatEligible: false,
  },
};
