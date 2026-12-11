import bcrypt from 'bcryptjs';
import {
  ApplicationStatus,
  ConcernStatus,
  ContactStatus,
  DonationStatus,
  FundType,
  Prisma,
  SponsorshipStatus,
  TimelineStage,
  UserRole as PrismaUserRole,
  VolunteerStatus,
} from '@prisma/client';
import { config } from '../lib/config';
import { BadRequestError, ConflictError, ForbiddenError, NotFoundError } from '../lib/errors';
import { prisma } from '../lib/prisma';
import type {
  AdminCreateUserInput,
  AdminMonthlyImpactInput,
  AdminNisabInput,
  AdminReviewApplicationInput,
  AdminUpdateConcernInput,
  AdminUpdateContactInput,
  AdminUpdateDonationInput,
  AdminUpdateSponsorshipInput,
  AdminUpdateUserInput,
  AdminUpdateVolunteerInput,
} from '../validators/admin.validator';

const DONATION_STATUS_MAP: Record<AdminUpdateDonationInput['status'], DonationStatus> = {
  pending: DonationStatus.PENDING,
  processing: DonationStatus.PROCESSING,
  completed: DonationStatus.COMPLETED,
  failed: DonationStatus.FAILED,
  refunded: DonationStatus.REFUNDED,
};

const TIMELINE_STAGE_MAP = {
  received: TimelineStage.RECEIVED,
  allocated: TimelineStage.ALLOCATED,
  distributed: TimelineStage.DISTRIBUTED,
  proof: TimelineStage.PROOF,
  thank_you: TimelineStage.THANK_YOU,
} as const;

const SPONSORSHIP_STATUS_MAP: Record<
  NonNullable<AdminUpdateSponsorshipInput['status']>,
  SponsorshipStatus
> = {
  pledged: SponsorshipStatus.PLEDGED,
  active: SponsorshipStatus.ACTIVE,
  paused: SponsorshipStatus.PAUSED,
  completed: SponsorshipStatus.COMPLETED,
  cancelled: SponsorshipStatus.CANCELLED,
};

const APPLICATION_STATUS_MAP: Record<AdminReviewApplicationInput['status'], ApplicationStatus> = {
  submitted: ApplicationStatus.SUBMITTED,
  under_review: ApplicationStatus.UNDER_REVIEW,
  approved: ApplicationStatus.APPROVED,
  rejected: ApplicationStatus.REJECTED,
  waitlisted: ApplicationStatus.WAITLISTED,
};

const CONCERN_STATUS_MAP: Record<AdminUpdateConcernInput['status'], ConcernStatus> = {
  open: ConcernStatus.OPEN,
  investigating: ConcernStatus.INVESTIGATING,
  resolved: ConcernStatus.RESOLVED,
};

const CONTACT_STATUS_MAP: Record<AdminUpdateContactInput['status'], ContactStatus> = {
  new: ContactStatus.NEW,
  in_progress: ContactStatus.IN_PROGRESS,
  resolved: ContactStatus.RESOLVED,
};

const VOLUNTEER_STATUS_MAP: Record<AdminUpdateVolunteerInput['status'], VolunteerStatus> = {
  pending: VolunteerStatus.PENDING,
  approved: VolunteerStatus.APPROVED,
  active: VolunteerStatus.ACTIVE,
  inactive: VolunteerStatus.INACTIVE,
};

const USER_ROLE_MAP: Record<'admin' | 'staff' | 'volunteer' | 'donor', PrismaUserRole> = {
  admin: PrismaUserRole.ADMIN,
  staff: PrismaUserRole.STAFF,
  volunteer: PrismaUserRole.VOLUNTEER,
  donor: PrismaUserRole.DONOR,
};

export const adminService = {
  async getOverview() {
    const [
      totalDonationsCount,
      pendingDonationsCount,
      completedDonationsSum,
      allDonationsSum,
      zakatSum,
      sadqaSum,
      generalSum,
      sponsorshipsCount,
      activeSponsorshipsSum,
      pendingApplicationsCount,
      openConcernsCount,
      newContactsCount,
      pendingVolunteersCount,
      newsletterCount,
      teamCount,
      recentDonations,
    ] = await Promise.all([
      prisma.donation.count(),
      prisma.donation.count({
        where: { status: { in: [DonationStatus.PENDING, DonationStatus.PROCESSING] } },
      }),
      prisma.donation.aggregate({
        where: { status: DonationStatus.COMPLETED },
        _sum: { amountPkr: true },
      }),
      prisma.donation.aggregate({ _sum: { amountPkr: true } }),
      prisma.donation.aggregate({
        where: { fundType: FundType.ZAKAT },
        _sum: { amountPkr: true },
        _count: true,
      }),
      prisma.donation.aggregate({
        where: { fundType: FundType.SADQA },
        _sum: { amountPkr: true },
        _count: true,
      }),
      prisma.donation.aggregate({
        where: { fundType: FundType.GENERAL },
        _sum: { amountPkr: true },
        _count: true,
      }),
      prisma.sponsorship.count(),
      prisma.sponsorship.aggregate({
        where: { status: { in: [SponsorshipStatus.PLEDGED, SponsorshipStatus.ACTIVE] } },
        _sum: { totalAmountPkr: true },
      }),
      prisma.beneficiaryApplication.count({
        where: { status: { in: [ApplicationStatus.SUBMITTED, ApplicationStatus.UNDER_REVIEW] } },
      }),
      prisma.accountabilityConcern.count({
        where: { status: { in: [ConcernStatus.OPEN, ConcernStatus.INVESTIGATING] } },
      }),
      prisma.contactMessage.count({ where: { status: ContactStatus.NEW } }),
      prisma.volunteer.count({ where: { status: VolunteerStatus.PENDING } }),
      prisma.newsletterSubscriber.count({ where: { isActive: true } }),
      prisma.user.count({
        where: { role: { in: [PrismaUserRole.ADMIN, PrismaUserRole.STAFF] }, isActive: true },
      }),
      prisma.donation.findMany({
        orderBy: { createdAt: 'desc' },
        take: 6,
        select: {
          donationId: true,
          donorName: true,
          amountPkr: true,
          cause: true,
          fundType: true,
          status: true,
          createdAt: true,
        },
      }),
    ]);

    return {
      kpis: {
        totalDonationsCount,
        pendingDonationsCount,
        verifiedDonationsPkr: completedDonationsSum._sum.amountPkr ?? 0,
        totalPledgedPkr: allDonationsSum._sum.amountPkr ?? 0,
        sponsorshipsCount,
        activeSponsorshipsPkr: activeSponsorshipsSum._sum.totalAmountPkr ?? 0,
        pendingApplicationsCount,
        openConcernsCount,
        newContactsCount,
        pendingVolunteersCount,
        newsletterCount,
        teamCount,
      },
      ledgers: {
        zakat: {
          totalPkr: zakatSum._sum.amountPkr ?? 0,
          count: zakatSum._count,
        },
        sadqa: {
          totalPkr: sadqaSum._sum.amountPkr ?? 0,
          count: sadqaSum._count,
        },
        general: {
          totalPkr: generalSum._sum.amountPkr ?? 0,
          count: generalSum._count,
        },
      },
      recentDonations: recentDonations.map((d) => ({
        donationId: d.donationId,
        donorName: d.donorName,
        amountPkr: d.amountPkr,
        cause: d.cause.toLowerCase(),
        fundType: d.fundType.toLowerCase(),
        status: d.status.toLowerCase(),
        createdAt: d.createdAt.toISOString(),
      })),
    };
  },

  async listDonations(
    page: number,
    limit: number,
    status?: string,
    fundType?: string,
    search?: string
  ) {
    const trimmedSearch = search?.trim();
    const where: Prisma.DonationWhereInput = {
      ...(status ? { status: status.toUpperCase() as DonationStatus } : {}),
      ...(fundType ? { fundType: fundType.toUpperCase() as FundType } : {}),
      ...(trimmedSearch
        ? {
            OR: [
              { donationId: { contains: trimmedSearch, mode: 'insensitive' } },
              { donorName: { contains: trimmedSearch, mode: 'insensitive' } },
              { donorPhone: { contains: trimmedSearch, mode: 'insensitive' } },
              { donorEmail: { contains: trimmedSearch, mode: 'insensitive' } },
            ],
          }
        : {}),
    };
    const skip = (page - 1) * limit;

    const [total, donations] = await prisma.$transaction([
      prisma.donation.count({ where }),
      prisma.donation.findMany({
        where,
        orderBy: { createdAt: 'desc' },
        skip,
        take: limit,
        include: {
          timeline: { orderBy: { occurredAt: 'asc' } },
        },
      }),
    ]);

    return {
      data: donations,
      pagination: { page, limit, total, totalPages: Math.max(1, Math.ceil(total / limit)) },
    };
  },

  async updateDonationStatus(
    donationId: string,
    input: AdminUpdateDonationInput,
    adminUserId: string
  ) {
    const normalizedId = donationId.trim().toUpperCase();
    const existing = await prisma.donation.findUnique({
      where: { donationId: normalizedId },
      select: { id: true, donationId: true, receiptNumber: true, verifiedAt: true },
    });

    if (!existing) {
      throw new NotFoundError(`Donation ${normalizedId} not found`);
    }

    const nextStatus = DONATION_STATUS_MAP[input.status];
    const now = new Date();
    const cleanFieldProofUrl = input.fieldProofUrl?.trim() || undefined;
    const cleanTimelineProofUrl = input.timelineEvent?.proofUrl?.trim() || undefined;

    const updated = await prisma.donation.update({
      where: { id: existing.id },
      data: {
        status: nextStatus,
        ...(input.allocatedProgramme
          ? { allocatedProgramme: input.allocatedProgramme, allocatedAt: now }
          : {}),
        ...(cleanFieldProofUrl ? { fieldProofUrl: cleanFieldProofUrl } : {}),
        ...(input.adminNotes !== undefined ? { adminNotes: input.adminNotes } : {}),
        ...(nextStatus === DonationStatus.COMPLETED && !existing.verifiedAt
          ? {
              verifiedById: adminUserId,
              verifiedAt: now,
              receiptNumber: existing.receiptNumber ?? `RCP-${existing.donationId}`,
            }
          : {}),
        ...(input.timelineEvent
          ? {
              timeline: {
                create: {
                  stage: TIMELINE_STAGE_MAP[input.timelineEvent.stage],
                  title: input.timelineEvent.title,
                  description: input.timelineEvent.description,
                  proofUrl: cleanTimelineProofUrl ?? null,
                  createdById: adminUserId,
                  isCompleted: true,
                },
              },
            }
          : {}),
      },
      include: { timeline: { orderBy: { occurredAt: 'asc' } } },
    });

    return { success: true, donation: updated };
  },

  async listSponsorships(page: number, limit: number) {
    const skip = (page - 1) * limit;
    const [total, sponsorships] = await prisma.$transaction([
      prisma.sponsorship.count(),
      prisma.sponsorship.findMany({
        orderBy: { createdAt: 'desc' },
        skip,
        take: limit,
        include: { items: true },
      }),
    ]);

    return {
      data: sponsorships,
      pagination: { page, limit, total, totalPages: Math.max(1, Math.ceil(total / limit)) },
    };
  },

  async updateSponsorship(sponsorshipId: string, input: AdminUpdateSponsorshipInput) {
    const normalizedId = sponsorshipId.trim().toUpperCase();
    const existing = await prisma.sponsorship.findUnique({
      where: { sponsorshipId: normalizedId },
      select: { id: true },
    });

    if (!existing) {
      throw new NotFoundError(`Sponsorship ${normalizedId} not found`);
    }

    const updated = await prisma.sponsorship.update({
      where: { id: existing.id },
      data: {
        ...(input.status ? { status: SPONSORSHIP_STATUS_MAP[input.status] } : {}),
        ...(input.assignedFamilyCode !== undefined
          ? { assignedFamilyCode: input.assignedFamilyCode || null }
          : {}),
        ...(input.adminNotes !== undefined ? { adminNotes: input.adminNotes } : {}),
      },
      include: { items: true },
    });

    return { success: true, sponsorship: updated };
  },

  async listApplications(page: number, limit: number) {
    const skip = (page - 1) * limit;
    const [total, applications] = await prisma.$transaction([
      prisma.beneficiaryApplication.count(),
      prisma.beneficiaryApplication.findMany({
        orderBy: { createdAt: 'desc' },
        skip,
        take: limit,
      }),
    ]);

    return {
      data: applications,
      pagination: { page, limit, total, totalPages: Math.max(1, Math.ceil(total / limit)) },
    };
  },

  async reviewApplication(
    applicationId: string,
    input: AdminReviewApplicationInput,
    adminUserId: string
  ) {
    const normalizedId = applicationId.trim().toUpperCase();
    const existing = await prisma.beneficiaryApplication.findUnique({
      where: { applicationId: normalizedId },
      select: { id: true },
    });

    if (!existing) {
      throw new NotFoundError(`Application ${normalizedId} not found`);
    }

    const nextStatus = APPLICATION_STATUS_MAP[input.status];
    const now = new Date();
    const isDecision =
      nextStatus === ApplicationStatus.APPROVED ||
      nextStatus === ApplicationStatus.REJECTED ||
      nextStatus === ApplicationStatus.WAITLISTED;

    const updated = await prisma.beneficiaryApplication.update({
      where: { id: existing.id },
      data: {
        status: nextStatus,
        assignedToId: adminUserId,
        reviewedAt: now,
        ...(isDecision ? { decidedAt: now } : {}),
        ...(input.fieldSurveyNotes !== undefined
          ? { fieldSurveyNotes: input.fieldSurveyNotes }
          : {}),
      },
    });

    return { success: true, application: updated };
  },

  async listConcerns(page: number, limit: number) {
    const skip = (page - 1) * limit;
    const [total, concerns] = await prisma.$transaction([
      prisma.accountabilityConcern.count(),
      prisma.accountabilityConcern.findMany({
        orderBy: { createdAt: 'desc' },
        skip,
        take: limit,
      }),
    ]);

    return {
      data: concerns,
      pagination: { page, limit, total, totalPages: Math.max(1, Math.ceil(total / limit)) },
    };
  },

  async updateConcern(referenceId: string, input: AdminUpdateConcernInput) {
    const normalizedId = referenceId.trim().toUpperCase();
    const existing = await prisma.accountabilityConcern.findUnique({
      where: { referenceId: normalizedId },
      select: { id: true },
    });

    if (!existing) {
      throw new NotFoundError(`Concern ${normalizedId} not found`);
    }

    const updated = await prisma.accountabilityConcern.update({
      where: { id: existing.id },
      data: {
        status: CONCERN_STATUS_MAP[input.status],
        ...(input.resolutionSummary !== undefined
          ? { resolutionSummary: input.resolutionSummary }
          : {}),
      },
    });

    return { success: true, concern: updated };
  },

  async listContacts(page: number, limit: number) {
    const skip = (page - 1) * limit;
    const [total, contacts] = await prisma.$transaction([
      prisma.contactMessage.count(),
      prisma.contactMessage.findMany({
        orderBy: { createdAt: 'desc' },
        skip,
        take: limit,
      }),
    ]);

    return {
      data: contacts,
      pagination: { page, limit, total, totalPages: Math.max(1, Math.ceil(total / limit)) },
    };
  },

  async updateContact(referenceId: string, input: AdminUpdateContactInput) {
    const normalizedId = referenceId.trim().toUpperCase();
    const existing = await prisma.contactMessage.findUnique({
      where: { referenceId: normalizedId },
      select: { id: true },
    });

    if (!existing) {
      throw new NotFoundError(`Contact message ${normalizedId} not found`);
    }

    const nextStatus = CONTACT_STATUS_MAP[input.status];
    const updated = await prisma.contactMessage.update({
      where: { id: existing.id },
      data: {
        status: nextStatus,
        ...(nextStatus === ContactStatus.RESOLVED ? { repliedAt: new Date() } : {}),
        ...(input.adminNotes !== undefined ? { adminNotes: input.adminNotes } : {}),
      },
    });

    return { success: true, contact: updated };
  },

  async listVolunteers(page: number, limit: number) {
    const skip = (page - 1) * limit;
    const [total, volunteers] = await prisma.$transaction([
      prisma.volunteer.count(),
      prisma.volunteer.findMany({
        orderBy: { createdAt: 'desc' },
        skip,
        take: limit,
      }),
    ]);

    return {
      data: volunteers,
      pagination: { page, limit, total, totalPages: Math.max(1, Math.ceil(total / limit)) },
    };
  },

  async updateVolunteer(volunteerId: string, input: AdminUpdateVolunteerInput) {
    const normalizedId = volunteerId.trim().toUpperCase();
    const existing = await prisma.volunteer.findUnique({
      where: { volunteerId: normalizedId },
      select: { id: true },
    });

    if (!existing) {
      throw new NotFoundError(`Volunteer ${normalizedId} not found`);
    }

    const updated = await prisma.volunteer.update({
      where: { id: existing.id },
      data: {
        status: VOLUNTEER_STATUS_MAP[input.status],
        ...(input.adminNotes !== undefined ? { adminNotes: input.adminNotes } : {}),
      },
    });

    return { success: true, volunteer: updated };
  },

  async listNewsletter(page: number, limit: number) {
    const skip = (page - 1) * limit;
    const [total, subscribers] = await prisma.$transaction([
      prisma.newsletterSubscriber.count(),
      prisma.newsletterSubscriber.findMany({
        orderBy: { subscribedAt: 'desc' },
        skip,
        take: limit,
      }),
    ]);

    return {
      data: subscribers,
      pagination: { page, limit, total, totalPages: Math.max(1, Math.ceil(total / limit)) },
    };
  },

  async listUsers() {
    const users = await prisma.user.findMany({
      orderBy: [{ role: 'desc' }, { createdAt: 'desc' }],
      select: {
        id: true,
        email: true,
        name: true,
        phone: true,
        role: true,
        isActive: true,
        createdAt: true,
      },
    });

    return {
      data: users.map((u) => ({
        id: u.id,
        email: u.email,
        name: u.name,
        phone: u.phone ?? undefined,
        role: u.role.toLowerCase(),
        isActive: u.isActive,
        createdAt: u.createdAt.toISOString(),
      })),
    };
  },

  async createUser(input: AdminCreateUserInput) {
    const normalizedEmail = input.email.trim().toLowerCase();
    const passwordHash = await bcrypt.hash(input.password, config.bcryptSaltRounds);

    try {
      const created = await prisma.user.create({
        data: {
          email: normalizedEmail,
          name: input.name.trim(),
          phone: input.phone || null,
          passwordHash,
          role: USER_ROLE_MAP[input.role],
          isActive: true,
        },
        select: {
          id: true,
          email: true,
          name: true,
          phone: true,
          role: true,
          isActive: true,
          createdAt: true,
        },
      });

      return {
        success: true,
        user: {
          id: created.id,
          email: created.email,
          name: created.name,
          phone: created.phone ?? undefined,
          role: created.role.toLowerCase(),
          isActive: created.isActive,
          createdAt: created.createdAt.toISOString(),
        },
      };
    } catch (error) {
      if (error instanceof Prisma.PrismaClientKnownRequestError && error.code === 'P2002') {
        throw new ConflictError('A user with this email already exists');
      }
      throw error;
    }
  },

  async updateUser(targetUserId: string, input: AdminUpdateUserInput, actingAdminId: string) {
    const target = await prisma.user.findUnique({
      where: { id: targetUserId },
      select: { id: true, role: true, isActive: true },
    });

    if (!target) {
      throw new NotFoundError('User not found');
    }

    if (target.id === actingAdminId) {
      if (input.isActive === false) {
        throw new BadRequestError('You cannot deactivate your own admin account');
      }
      if (input.role && input.role !== 'admin') {
        throw new BadRequestError('You cannot demote your own admin role');
      }
    }

    if (
      target.role === PrismaUserRole.ADMIN &&
      ((input.role && input.role !== 'admin') || input.isActive === false)
    ) {
      const otherActiveAdmins = await prisma.user.count({
        where: {
          role: PrismaUserRole.ADMIN,
          isActive: true,
          id: { not: target.id },
        },
      });
      if (otherActiveAdmins === 0) {
        throw new ForbiddenError('At least one active Admin must remain on the platform');
      }
    }

    const updated = await prisma.user.update({
      where: { id: target.id },
      data: {
        ...(input.role ? { role: USER_ROLE_MAP[input.role] } : {}),
        ...(input.isActive !== undefined ? { isActive: input.isActive } : {}),
        ...(input.name ? { name: input.name.trim() } : {}),
      },
      select: {
        id: true,
        email: true,
        name: true,
        phone: true,
        role: true,
        isActive: true,
        createdAt: true,
      },
    });

    return {
      success: true,
      user: {
        id: updated.id,
        email: updated.email,
        name: updated.name,
        phone: updated.phone ?? undefined,
        role: updated.role.toLowerCase(),
        isActive: updated.isActive,
        createdAt: updated.createdAt.toISOString(),
      },
    };
  },

  async upsertMonthlyImpact(input: AdminMonthlyImpactInput) {
    const record = await prisma.monthlyImpactRecord.upsert({
      where: { monthKey: input.monthKey },
      update: input,
      create: input,
    });
    return { success: true, record };
  },

  async upsertNisabRate(input: AdminNisabInput, adminUserId: string) {
    const effectiveDate = new Date(`${input.effectiveDate}T00:00:00Z`);
    const record = await prisma.nisabRate.upsert({
      where: { effectiveDate },
      update: {
        goldPerTolaPkr: input.goldPerTolaPkr,
        silverPerTolaPkr: input.silverPerTolaPkr,
        source: input.source,
        updatedById: adminUserId,
      },
      create: {
        goldPerTolaPkr: input.goldPerTolaPkr,
        silverPerTolaPkr: input.silverPerTolaPkr,
        effectiveDate,
        source: input.source,
        updatedById: adminUserId,
      },
    });

    return { success: true, nisab: record };
  },
};
