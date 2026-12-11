import {
  Frequency,
  FundType,
  PaymentMethod,
  Prisma,
  SponsorshipPackageCode,
  SponsorshipStatus,
} from '@prisma/client';
import { BadRequestError, ForbiddenError, NotFoundError } from '../lib/errors';
import { generateSponsorshipId } from '../lib/id-generator';
import { prisma } from '../lib/prisma';
import {
  BANK_ACCOUNTS_BY_TAG,
  resolveBankAccountTag,
  SPONSORSHIP_PACKAGES,
} from '../lib/tsf-catalog';
import type { AuthUser } from '../types/user';
import type {
  CreateSponsorshipInput,
  UpdateSponsorshipActionInput,
} from '../validators/sponsorship.validator';

const PACKAGE_CODE_MAP: Record<
  CreateSponsorshipInput['items'][number]['packageCode'],
  SponsorshipPackageCode
> = {
  full_family: SponsorshipPackageCode.FULL_FAMILY,
  ration_bag: SponsorshipPackageCode.RATION_BAG,
  orphan_support: SponsorshipPackageCode.ORPHAN_SUPPORT,
  taleem_student: SponsorshipPackageCode.TALEEM_STUDENT,
  hunar_trainee: SponsorshipPackageCode.HUNAR_TRAINEE,
  dastarkhwan_table: SponsorshipPackageCode.DASTARKHWAN_TABLE,
};

const FUND_MAP: Record<CreateSponsorshipInput['fundType'], FundType> = {
  zakat: FundType.ZAKAT,
  sadqa: FundType.SADQA,
  general: FundType.GENERAL,
};

const PAYMENT_MAP: Record<CreateSponsorshipInput['paymentMethod'], PaymentMethod> = {
  card: PaymentMethod.CARD,
  jazzcash: PaymentMethod.JAZZCASH,
  easypaisa: PaymentMethod.EASYPAISA,
  bank_transfer: PaymentMethod.BANK_TRANSFER,
  cash: PaymentMethod.CASH,
};

function formatSponsorship(
  sponsorship: {
    sponsorshipId: string;
    frequency: Frequency;
    durationMonths: number;
    fundType: FundType;
    bankAccountTag: keyof typeof BANK_ACCOUNTS_BY_TAG;
    totalAmountPkr: number;
    paymentMethod: PaymentMethod;
    status: SponsorshipStatus;
    assignedFamilyCode: string | null;
    nextDueDate: Date | null;
    createdAt: Date;
    items: Array<{
      packageCode: SponsorshipPackageCode;
      packageLabel: string;
      unitPricePkr: number;
      quantity: number;
      subtotalPkr: number;
    }>;
  },
  includeOwnerExtras?: {
    donorName: string;
    donorEmail: string;
    donorPhone: string;
    isAnonymous: boolean;
  }
) {
  const monthlyTotalPkr = sponsorship.items.reduce((sum, item) => sum + item.subtotalPkr, 0);

  return {
    sponsorshipId: sponsorship.sponsorshipId,
    status: sponsorship.status.toLowerCase(),
    frequency: sponsorship.frequency === Frequency.MONTHLY ? 'monthly' : 'one-time',
    durationMonths: sponsorship.durationMonths,
    fundType: sponsorship.fundType.toLowerCase(),
    monthlyTotalPkr,
    totalAmountPkr: sponsorship.totalAmountPkr,
    paymentMethod: sponsorship.paymentMethod.toLowerCase(),
    bankAccount: BANK_ACCOUNTS_BY_TAG[sponsorship.bankAccountTag],
    ...(sponsorship.assignedFamilyCode
      ? { assignedFamilyCode: sponsorship.assignedFamilyCode }
      : {}),
    ...(sponsorship.nextDueDate ? { nextDueDate: sponsorship.nextDueDate.toISOString() } : {}),
    createdAt: sponsorship.createdAt.toISOString(),
    items: sponsorship.items.map((item) => ({
      packageCode: item.packageCode.toLowerCase(),
      packageLabel: item.packageLabel,
      unitPricePkr: item.unitPricePkr,
      quantity: item.quantity,
      subtotalPkr: item.subtotalPkr,
    })),
    ...(includeOwnerExtras ? includeOwnerExtras : {}),
  };
}

export const sponsorshipService = {
  async createSponsorship(input: CreateSponsorshipInput, userId?: string) {
    const fundType = FUND_MAP[input.fundType];

    // Deduplicate package quantities and compute authoritative server-side totals
    const quantityByCode = new Map<SponsorshipPackageCode, number>();
    for (const item of input.items) {
      const prismaCode = PACKAGE_CODE_MAP[item.packageCode];
      const pkg = SPONSORSHIP_PACKAGES[prismaCode];

      if (fundType === FundType.ZAKAT && !pkg.zakatEligible) {
        throw new BadRequestError(
          `${pkg.label} is not eligible for the Zakat ledger. Please choose Sadqa or General fund for this package.`
        );
      }

      quantityByCode.set(prismaCode, (quantityByCode.get(prismaCode) ?? 0) + item.quantity);
    }

    const computedItems = Array.from(quantityByCode.entries()).map(([code, quantity]) => {
      const pkg = SPONSORSHIP_PACKAGES[code];
      return {
        packageCode: code,
        packageLabel: pkg.label,
        unitPricePkr: pkg.unitPricePkr,
        quantity,
        subtotalPkr: pkg.unitPricePkr * quantity,
      };
    });

    const monthlyTotalPkr = computedItems.reduce((sum, item) => sum + item.subtotalPkr, 0);
    const frequency = input.frequency === 'monthly' ? Frequency.MONTHLY : Frequency.ONE_TIME;
    const durationMonths = frequency === Frequency.MONTHLY ? input.durationMonths : 1;
    const totalAmountPkr = monthlyTotalPkr * durationMonths;
    const bankAccountTag = resolveBankAccountTag(fundType);

    let created = null;
    for (let attempt = 0; attempt < 5; attempt += 1) {
      const sponsorshipId = generateSponsorshipId();
      try {
        created = await prisma.sponsorship.create({
          data: {
            sponsorshipId,
            userId: userId ?? null,
            donorName: input.donorName.trim(),
            donorPhone: input.donorPhone.trim(),
            donorEmail: input.donorEmail.trim().toLowerCase(),
            isAnonymous: input.isAnonymous,
            frequency,
            durationMonths,
            fundType,
            bankAccountTag,
            totalAmountPkr,
            paymentMethod: PAYMENT_MAP[input.paymentMethod],
            status: SponsorshipStatus.PLEDGED,
            items: {
              create: computedItems,
            },
          },
          include: {
            items: true,
          },
        });
        break;
      } catch (error) {
        if (error instanceof Prisma.PrismaClientKnownRequestError && error.code === 'P2002') {
          continue;
        }
        throw error;
      }
    }

    if (!created) {
      throw new BadRequestError('Could not generate a unique Sponsorship ID. Please try again.');
    }

    return {
      success: true,
      ...formatSponsorship(created),
      message: `Sponsorship pledge ${created.sponsorshipId} recorded for Rs ${created.totalAmountPkr.toLocaleString('en-PK')}.`,
    };
  },

  async getSponsorship(sponsorshipId: string, viewer?: AuthUser) {
    const normalizedId = sponsorshipId.trim().toUpperCase();

    const sponsorship = await prisma.sponsorship.findUnique({
      where: { sponsorshipId: normalizedId },
      include: { items: true },
    });

    if (!sponsorship) {
      throw new NotFoundError(`Sponsorship ${normalizedId} not found`);
    }

    const isOwnerOrStaff =
      Boolean(viewer) &&
      (viewer!.role === 'admin' ||
        viewer!.role === 'staff' ||
        (sponsorship.userId !== null && sponsorship.userId === viewer!.id));

    return formatSponsorship(
      sponsorship,
      isOwnerOrStaff
        ? {
            donorName: sponsorship.donorName,
            donorEmail: sponsorship.donorEmail,
            donorPhone: sponsorship.donorPhone,
            isAnonymous: sponsorship.isAnonymous,
          }
        : undefined
    );
  },

  async getDonorSponsorships(userId: string, page: number, limit: number) {
    const skip = (page - 1) * limit;

    const [total, sponsorships] = await prisma.$transaction([
      prisma.sponsorship.count({ where: { userId } }),
      prisma.sponsorship.findMany({
        where: { userId },
        orderBy: { createdAt: 'desc' },
        skip,
        take: limit,
        include: { items: true },
      }),
    ]);

    return {
      data: sponsorships.map((s) =>
        formatSponsorship(s, {
          donorName: s.donorName,
          donorEmail: s.donorEmail,
          donorPhone: s.donorPhone,
          isAnonymous: s.isAnonymous,
        })
      ),
      pagination: {
        page,
        limit,
        total,
        totalPages: Math.max(1, Math.ceil(total / limit)),
      },
    };
  },

  async updateStatus(
    sponsorshipId: string,
    input: UpdateSponsorshipActionInput,
    viewer: AuthUser
  ) {
    const normalizedId = sponsorshipId.trim().toUpperCase();
    const sponsorship = await prisma.sponsorship.findUnique({
      where: { sponsorshipId: normalizedId },
      select: { id: true, userId: true, status: true },
    });

    if (!sponsorship) {
      throw new NotFoundError(`Sponsorship ${normalizedId} not found`);
    }

    const canManage =
      viewer.role === 'admin' ||
      viewer.role === 'staff' ||
      (sponsorship.userId !== null && sponsorship.userId === viewer.id);

    if (!canManage) {
      throw new ForbiddenError('You do not have permission to update this sponsorship');
    }

    if (sponsorship.status === SponsorshipStatus.COMPLETED || sponsorship.status === SponsorshipStatus.CANCELLED) {
      throw new BadRequestError(`Cannot ${input.action} a ${sponsorship.status.toLowerCase()} sponsorship`);
    }

    const nextStatus =
      input.action === 'pause'
        ? SponsorshipStatus.PAUSED
        : input.action === 'resume'
          ? SponsorshipStatus.ACTIVE
          : SponsorshipStatus.CANCELLED;

    const updated = await prisma.sponsorship.update({
      where: { id: sponsorship.id },
      data: { status: nextStatus },
      include: { items: true },
    });

    return {
      success: true,
      ...formatSponsorship(updated),
    };
  },
};
