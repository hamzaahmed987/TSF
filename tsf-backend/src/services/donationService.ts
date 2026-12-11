import {
  DonationCause,
  DonationStatus,
  Frequency,
  FundType,
  PaymentMethod,
  Prisma,
  TimelineStage,
} from '@prisma/client';
import { BadRequestError, ForbiddenError, NotFoundError } from '../lib/errors';
import { generateDonationId } from '../lib/id-generator';
import { prisma } from '../lib/prisma';
import { BANK_ACCOUNTS_BY_TAG, resolveBankAccountTag } from '../lib/tsf-catalog';
import type { AuthUser } from '../types/user';
import type {
  AttachDonationProofInput,
  CreateDonationInput,
} from '../validators/donation.validator';

const CAUSE_MAP: Record<CreateDonationInput['cause'], DonationCause> = {
  dastarkhwan: DonationCause.DASTARKHWAN,
  ration: DonationCause.RATION,
  taleem: DonationCause.TALEEM,
  hunar: DonationCause.HUNAR,
  zakat: DonationCause.ZAKAT,
};

const FUND_MAP: Record<CreateDonationInput['fundType'], FundType> = {
  zakat: FundType.ZAKAT,
  sadqa: FundType.SADQA,
  general: FundType.GENERAL,
};

const FREQUENCY_MAP: Record<CreateDonationInput['frequency'], Frequency> = {
  'one-time': Frequency.ONE_TIME,
  monthly: Frequency.MONTHLY,
};

const PAYMENT_MAP: Record<CreateDonationInput['paymentMethod'], PaymentMethod> = {
  card: PaymentMethod.CARD,
  jazzcash: PaymentMethod.JAZZCASH,
  easypaisa: PaymentMethod.EASYPAISA,
  bank_transfer: PaymentMethod.BANK_TRANSFER,
  cash: PaymentMethod.CASH,
};

const STAGE_ORDER: Array<{
  stage: TimelineStage;
  apiStatus: 'received' | 'allocated' | 'distributed' | 'proof' | 'thank_you';
  defaultTitle: string;
  defaultPendingDescription: string;
}> = [
  {
    stage: TimelineStage.RECEIVED,
    apiStatus: 'received',
    defaultTitle: 'Pledge & Transfer Recorded',
    defaultPendingDescription: 'Awaiting pledge registration.',
  },
  {
    stage: TimelineStage.ALLOCATED,
    apiStatus: 'allocated',
    defaultTitle: 'Verified & Allocated to Programme Ledger',
    defaultPendingDescription: 'Pending TSF finance verification and ledger allocation.',
  },
  {
    stage: TimelineStage.DISTRIBUTED,
    apiStatus: 'distributed',
    defaultTitle: 'Disbursed to Verified Beneficiaries',
    defaultPendingDescription: 'Scheduled for field distribution or direct institution payment.',
  },
  {
    stage: TimelineStage.PROOF,
    apiStatus: 'proof',
    defaultTitle: 'Sanitized Proof Published',
    defaultPendingDescription: 'Redacted receipt or field documentation will appear here once completed.',
  },
  {
    stage: TimelineStage.THANK_YOU,
    apiStatus: 'thank_you',
    defaultTitle: 'Impact Report Complete',
    defaultPendingDescription: 'Final confirmation will be issued upon completion.',
  },
];

function formatTrackingResponse(
  donation: {
    donationId: string;
    status: DonationStatus;
    amountPkr: number;
    cause: DonationCause;
    fundType: FundType;
    frequency: Frequency;
    bankAccountTag: keyof typeof BANK_ACCOUNTS_BY_TAG;
    allocatedProgramme: string | null;
    fieldProofUrl: string | null;
    createdAt: Date;
    timeline: Array<{
      id: string;
      stage: TimelineStage;
      title: string;
      description: string;
      proofUrl: string | null;
      isCompleted: boolean;
      occurredAt: Date;
    }>;
  },
  includeOwnerExtras?: {
    donorName: string;
    donorEmail: string;
    paymentMethod: PaymentMethod;
    transactionRef: string | null;
    slipProofUrl: string | null;
    receiptNumber: string | null;
  }
) {
  const eventsByStage = new Map(donation.timeline.map((ev) => [ev.stage, ev]));

  const timeline = STAGE_ORDER.map((step) => {
    const existing = eventsByStage.get(step.stage);
    if (existing) {
      return {
        id: existing.id,
        status: step.apiStatus,
        title: existing.title,
        description: existing.description,
        date: existing.occurredAt.toISOString(),
        ...(existing.proofUrl ? { proofUrl: existing.proofUrl } : {}),
        isCompleted: existing.isCompleted,
      };
    }

    return {
      id: `pending-${step.apiStatus}`,
      status: step.apiStatus,
      title: step.defaultTitle,
      description: step.defaultPendingDescription,
      date: '',
      isCompleted: false,
    };
  });

  return {
    donationId: donation.donationId,
    status: donation.status.toLowerCase(),
    amount: donation.amountPkr,
    cause: donation.cause.toLowerCase(),
    fundType: donation.fundType.toLowerCase(),
    frequency: donation.frequency === Frequency.MONTHLY ? 'monthly' : 'one-time',
    bankAccount: BANK_ACCOUNTS_BY_TAG[donation.bankAccountTag],
    ...(donation.allocatedProgramme ? { allocatedProgramme: donation.allocatedProgramme } : {}),
    ...(donation.fieldProofUrl ? { proofUrl: donation.fieldProofUrl } : {}),
    createdAt: donation.createdAt.toISOString(),
    timeline,
    ...(includeOwnerExtras
      ? {
          donorName: includeOwnerExtras.donorName,
          donorEmail: includeOwnerExtras.donorEmail,
          paymentMethod: includeOwnerExtras.paymentMethod.toLowerCase(),
          ...(includeOwnerExtras.transactionRef
            ? { transactionRef: includeOwnerExtras.transactionRef }
            : {}),
          ...(includeOwnerExtras.slipProofUrl
            ? { slipProofUrl: includeOwnerExtras.slipProofUrl }
            : {}),
          ...(includeOwnerExtras.receiptNumber
            ? { receiptNumber: includeOwnerExtras.receiptNumber }
            : {}),
        }
      : {}),
  };
}

export const donationService = {
  async createDonation(input: CreateDonationInput, userId?: string) {
    const cause = CAUSE_MAP[input.cause];
    // Strict Shariah/Trust rule: if cause is 'zakat', ALWAYS enforce ZAKAT ledger
    const fundType = cause === DonationCause.ZAKAT ? FundType.ZAKAT : FUND_MAP[input.fundType];
    const bankAccountTag = resolveBankAccountTag(fundType);
    const frequency = FREQUENCY_MAP[input.frequency];
    const paymentMethod = PAYMENT_MAP[input.paymentMethod];

    let createdDonation: Awaited<ReturnType<typeof prisma.donation.create>> | null = null;

    // Retry ID generation on rare unique collision
    for (let attempt = 0; attempt < 5; attempt += 1) {
      const donationId = generateDonationId();
      try {
        createdDonation = await prisma.donation.create({
          data: {
            donationId,
            userId: userId ?? null,
            cause,
            fundType,
            frequency,
            amountPkr: input.amount,
            paymentMethod,
            status: DonationStatus.PENDING,
            bankAccountTag,
            donorName: input.donorName.trim(),
            donorPhone: input.donorPhone.trim(),
            donorEmail: input.donorEmail.trim().toLowerCase(),
            isAnonymous: input.isAnonymous,
            transactionRef: input.transactionRef?.trim() || null,
            timeline: {
              create: {
                stage: TimelineStage.RECEIVED,
                title: 'Donation Pledge Recorded',
                description: `Pledge of Rs ${input.amount.toLocaleString('en-PK')} logged under the ${fundType.toLowerCase()} ledger (${BANK_ACCOUNTS_BY_TAG[bankAccountTag].bank}). Awaiting transfer confirmation.`,
                isCompleted: true,
              },
            },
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

    if (!createdDonation) {
      throw new BadRequestError('Could not generate a unique Donation ID. Please try again.');
    }

    const bankAccount = BANK_ACCOUNTS_BY_TAG[createdDonation.bankAccountTag];

    return {
      success: true,
      donationId: createdDonation.donationId,
      status: createdDonation.status.toLowerCase(),
      amount: createdDonation.amountPkr,
      cause: createdDonation.cause.toLowerCase(),
      fundType: createdDonation.fundType.toLowerCase(),
      frequency: createdDonation.frequency === Frequency.MONTHLY ? 'monthly' : 'one-time',
      bankAccount,
      message: `Donation pledge ${createdDonation.donationId} recorded. Please transfer Rs ${createdDonation.amountPkr.toLocaleString('en-PK')} to ${bankAccount.title} (${bankAccount.bank}) and share your slip.`,
    };
  },

  async getDonationTracking(donationId: string, viewer?: AuthUser) {
    const normalizedId = donationId.trim().toUpperCase();

    const donation = await prisma.donation.findUnique({
      where: { donationId: normalizedId },
      select: {
        donationId: true,
        userId: true,
        status: true,
        amountPkr: true,
        cause: true,
        fundType: true,
        frequency: true,
        bankAccountTag: true,
        allocatedProgramme: true,
        fieldProofUrl: true,
        createdAt: true,
        donorName: true,
        donorEmail: true,
        paymentMethod: true,
        transactionRef: true,
        slipProofUrl: true,
        receiptNumber: true,
        timeline: {
          orderBy: { occurredAt: 'asc' },
          select: {
            id: true,
            stage: true,
            title: true,
            description: true,
            proofUrl: true,
            isCompleted: true,
            occurredAt: true,
          },
        },
      },
    });

    if (!donation) {
      throw new NotFoundError(`Donation ${normalizedId} not found`);
    }

    const isOwnerOrStaff =
      Boolean(viewer) &&
      (viewer!.role === 'admin' ||
        viewer!.role === 'staff' ||
        (donation.userId !== null && donation.userId === viewer!.id));

    return formatTrackingResponse(
      donation,
      isOwnerOrStaff
        ? {
            donorName: donation.donorName,
            donorEmail: donation.donorEmail,
            paymentMethod: donation.paymentMethod,
            transactionRef: donation.transactionRef,
            slipProofUrl: donation.slipProofUrl,
            receiptNumber: donation.receiptNumber,
          }
        : undefined
    );
  },

  async getDonorHistory(userId: string, page: number, limit: number) {
    const skip = (page - 1) * limit;

    const [total, donations] = await prisma.$transaction([
      prisma.donation.count({ where: { userId } }),
      prisma.donation.findMany({
        where: { userId },
        orderBy: { createdAt: 'desc' },
        skip,
        take: limit,
        select: {
          donationId: true,
          status: true,
          amountPkr: true,
          cause: true,
          fundType: true,
          frequency: true,
          bankAccountTag: true,
          allocatedProgramme: true,
          fieldProofUrl: true,
          createdAt: true,
          donorName: true,
          donorEmail: true,
          paymentMethod: true,
          transactionRef: true,
          slipProofUrl: true,
          receiptNumber: true,
          timeline: {
            orderBy: { occurredAt: 'asc' },
            select: {
              id: true,
              stage: true,
              title: true,
              description: true,
              proofUrl: true,
              isCompleted: true,
              occurredAt: true,
            },
          },
        },
      }),
    ]);

    return {
      data: donations.map((d) =>
        formatTrackingResponse(d, {
          donorName: d.donorName,
          donorEmail: d.donorEmail,
          paymentMethod: d.paymentMethod,
          transactionRef: d.transactionRef,
          slipProofUrl: d.slipProofUrl,
          receiptNumber: d.receiptNumber,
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

  async attachProof(donationId: string, input: AttachDonationProofInput, viewer?: AuthUser) {
    const normalizedId = donationId.trim().toUpperCase();

    const donation = await prisma.donation.findUnique({
      where: { donationId: normalizedId },
      select: {
        id: true,
        donationId: true,
        userId: true,
        donorEmail: true,
        donorPhone: true,
        status: true,
      },
    });

    if (!donation) {
      throw new NotFoundError(`Donation ${normalizedId} not found`);
    }

    const isOwnerOrAdmin =
      Boolean(viewer) &&
      (viewer!.role === 'admin' ||
        viewer!.role === 'staff' ||
        (donation.userId !== null && donation.userId === viewer!.id));

    const matchesGuestContact =
      (input.donorEmail && input.donorEmail.toLowerCase() === donation.donorEmail.toLowerCase()) ||
      (input.donorPhone && input.donorPhone.trim() === donation.donorPhone.trim());

    if (!isOwnerOrAdmin && !matchesGuestContact) {
      throw new ForbiddenError(
        'To attach transfer proof without signing in, provide the email or phone used on this donation.'
      );
    }

    if (donation.status === DonationStatus.COMPLETED || donation.status === DonationStatus.REFUNDED) {
      throw new BadRequestError('Cannot modify transfer proof on a finalized donation');
    }

    const updated = await prisma.donation.update({
      where: { id: donation.id },
      data: {
        ...(input.transactionRef ? { transactionRef: input.transactionRef.trim() } : {}),
        ...(input.slipProofUrl ? { slipProofUrl: input.slipProofUrl.trim() } : {}),
        status: DonationStatus.PROCESSING,
      },
      select: {
        donationId: true,
        status: true,
        transactionRef: true,
        slipProofUrl: true,
      },
    });

    return {
      success: true,
      donationId: updated.donationId,
      status: updated.status.toLowerCase(),
      ...(updated.transactionRef ? { transactionRef: updated.transactionRef } : {}),
      ...(updated.slipProofUrl ? { slipProofUrl: updated.slipProofUrl } : {}),
      message: 'Transfer proof attached. TSF finance team will verify within 24 hours.',
    };
  },
};
