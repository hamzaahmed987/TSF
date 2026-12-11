import { NotFoundError } from '../lib/errors';
import { prisma } from '../lib/prisma';
import { BANK_ACCOUNTS_BY_TAG, SPONSORSHIP_PACKAGES } from '../lib/tsf-catalog';

export const publicService = {
  async getProgrammes() {
    const programmes = await prisma.programme.findMany({
      where: { isActive: true },
      orderBy: { sortOrder: 'asc' },
    });
    return {
      success: true,
      data: programmes.map((p) => ({
        id: p.id,
        name: p.name,
        shortName: p.shortName,
        description: p.description,
        longDescription: p.longDescription ?? undefined,
        costPerUnit: p.costPerUnitPkr,
        unitLabel: p.unitLabel,
        href: p.href,
        eligibility: p.eligibility,
        documentsRequired: p.documentsRequired,
        processSteps: p.processSteps,
      })),
    };
  },

  async getProgramme(id: string) {
    const programme = await prisma.programme.findUnique({
      where: { id: id.trim().toLowerCase() },
      include: {
        stories: {
          where: { isPublished: true, writtenConsentVerified: true },
          orderBy: { publishedAt: 'desc' },
          take: 6,
          select: {
            id: true,
            slug: true,
            displayName: true,
            area: true,
            beforeText: true,
            afterText: true,
            imageUrl: true,
            publishedAt: true,
          },
        },
      },
    });

    if (!programme || !programme.isActive) {
      throw new NotFoundError(`Programme '${id}' not found`);
    }

    return {
      success: true,
      data: {
        id: programme.id,
        name: programme.name,
        shortName: programme.shortName,
        description: programme.description,
        longDescription: programme.longDescription ?? undefined,
        costPerUnit: programme.costPerUnitPkr,
        unitLabel: programme.unitLabel,
        href: programme.href,
        eligibility: programme.eligibility,
        documentsRequired: programme.documentsRequired,
        processSteps: programme.processSteps,
        stories: programme.stories.map((s) => ({
          id: s.id,
          slug: s.slug,
          name: s.displayName,
          area: s.area,
          before: s.beforeText,
          after: s.afterText,
          image: s.imageUrl,
          publishedAt: s.publishedAt?.toISOString() ?? '',
        })),
      },
    };
  },

  async getCampaigns(params: {
    page: number;
    limit: number;
    active?: boolean;
    featured?: boolean;
  }) {
    const where = {
      ...(params.active !== undefined ? { isActive: params.active } : {}),
      ...(params.featured !== undefined ? { isFeatured: params.featured } : {}),
    };
    const skip = (params.page - 1) * params.limit;

    const [total, campaigns] = await prisma.$transaction([
      prisma.campaign.count({ where }),
      prisma.campaign.findMany({
        where,
        orderBy: [{ isFeatured: 'desc' }, { createdAt: 'desc' }],
        skip,
        take: params.limit,
      }),
    ]);

    const now = Date.now();
    return {
      data: campaigns.map((c) => ({
        id: c.id,
        slug: c.slug,
        title: c.title,
        shortDescription: c.shortDescription,
        description: c.description,
        raised: c.raisedPkr,
        goal: c.goalPkr,
        supporters: c.supportersCount,
        daysLeft: Math.max(0, Math.ceil((c.endDate.getTime() - now) / (1000 * 60 * 60 * 24))),
        startDate: c.startDate.toISOString(),
        endDate: c.endDate.toISOString(),
        image: c.imageUrl,
        isActive: c.isActive,
        isFeatured: c.isFeatured,
        programmeId: c.programmeId ?? undefined,
        fundType: c.fundType.toLowerCase(),
      })),
      pagination: {
        page: params.page,
        limit: params.limit,
        total,
        totalPages: Math.max(1, Math.ceil(total / params.limit)),
      },
    };
  },

  async getCampaign(slug: string) {
    const campaign = await prisma.campaign.findUnique({
      where: { slug: slug.trim().toLowerCase() },
    });

    if (!campaign) {
      throw new NotFoundError(`Campaign '${slug}' not found`);
    }

    const now = Date.now();
    return {
      id: campaign.id,
      slug: campaign.slug,
      title: campaign.title,
      shortDescription: campaign.shortDescription,
      description: campaign.description,
      raised: campaign.raisedPkr,
      goal: campaign.goalPkr,
      supporters: campaign.supportersCount,
      daysLeft: Math.max(0, Math.ceil((campaign.endDate.getTime() - now) / (1000 * 60 * 60 * 24))),
      startDate: campaign.startDate.toISOString(),
      endDate: campaign.endDate.toISOString(),
      image: campaign.imageUrl,
      isActive: campaign.isActive,
      isFeatured: campaign.isFeatured,
      programmeId: campaign.programmeId ?? undefined,
      fundType: campaign.fundType.toLowerCase(),
    };
  },

  async getMonthlyImpact() {
    const rows = await prisma.monthlyImpactRecord.findMany({
      where: { isPublished: true },
      orderBy: { monthKey: 'desc' },
    });

    return rows.map((r) => ({
      monthKey: r.monthKey,
      month: r.monthLabel,
      meals: r.mealsServed,
      rationBags: r.rationBags,
      feesPaid: r.feesPaid,
      hunarEnrolled: r.hunarEnrolled,
      hunarEarning: r.hunarEarning,
    }));
  },

  async getImpactStats() {
    const stats = await this.getMonthlyImpact();
    return {
      stats,
      latest: stats[0] ?? {
        monthKey: '',
        month: 'N/A',
        meals: 0,
        rationBags: 0,
        feesPaid: 0,
        hunarEnrolled: 0,
        hunarEarning: 0,
      },
    };
  },

  async getTransparencySummary() {
    const records = await prisma.monthlyImpactRecord.findMany({
      where: { isPublished: true },
      orderBy: { monthKey: 'desc' },
    });

    const totals = records.reduce(
      (acc, r) => {
        acc.mealsServed += r.mealsServed;
        acc.rationBags += r.rationBags;
        acc.feesPaid += r.feesPaid;
        acc.hunarEnrolled += r.hunarEnrolled;
        acc.hunarEarning += r.hunarEarning;
        acc.zakatInPkr += r.zakatInPkr;
        acc.sadqaInPkr += r.sadqaInPkr;
        acc.generalInPkr += r.generalInPkr;
        acc.programmeSpendPkr += r.programmeSpendPkr;
        acc.operationalSpendPkr += r.operationalSpendPkr;
        return acc;
      },
      {
        mealsServed: 0,
        rationBags: 0,
        feesPaid: 0,
        hunarEnrolled: 0,
        hunarEarning: 0,
        zakatInPkr: 0,
        sadqaInPkr: 0,
        generalInPkr: 0,
        programmeSpendPkr: 0,
        operationalSpendPkr: 0,
      }
    );

    const totalDonationsPkr = totals.zakatInPkr + totals.sadqaInPkr + totals.generalInPkr;
    const totalSpendPkr = totals.programmeSpendPkr + totals.operationalSpendPkr;

    return {
      asOfMonth: records[0]?.monthLabel ?? 'N/A',
      monthsPublished: records.length,
      impactTotals: {
        mealsServed: totals.mealsServed,
        rationBags: totals.rationBags,
        feesPaid: totals.feesPaid,
        hunarEnrolled: totals.hunarEnrolled,
        hunarEarning: totals.hunarEarning,
        hunarEarningRatePct:
          totals.hunarEnrolled > 0
            ? Math.round((totals.hunarEarning / totals.hunarEnrolled) * 100)
            : 0,
      },
      separateLedgers: {
        zakatInPkr: totals.zakatInPkr,
        sadqaInPkr: totals.sadqaInPkr,
        generalInPkr: totals.generalInPkr,
        totalDonationsPkr,
        zakatAdminDeductionPkr: 0, // Strictly zero by TSF Shariah policy
      },
      allocation: {
        programmeSpendPkr: totals.programmeSpendPkr,
        operationalSpendPkr: totals.operationalSpendPkr,
        reservePkr: Math.max(0, totalDonationsPkr - totalSpendPkr),
        programmePct:
          totalDonationsPkr > 0
            ? Math.round((totals.programmeSpendPkr / totalDonationsPkr) * 100)
            : 85,
        operationalPct:
          totalDonationsPkr > 0
            ? Math.round((totals.operationalSpendPkr / totalDonationsPkr) * 100)
            : 10,
      },
      bankAccounts: Object.values(BANK_ACCOUNTS_BY_TAG),
      sponsorshipPackages: Object.values(SPONSORSHIP_PACKAGES),
    };
  },

  async getStories(params: {
    page: number;
    limit: number;
    programmeId?: string;
    featured?: boolean;
  }) {
    // STRICT CONSENT GUARDRAIL: only published stories with verified written consent
    const where = {
      isPublished: true,
      writtenConsentVerified: true,
      ...(params.programmeId ? { programmeId: params.programmeId.toLowerCase() } : {}),
      ...(params.featured !== undefined ? { isFeatured: params.featured } : {}),
    };
    const skip = (params.page - 1) * params.limit;

    const [total, stories] = await prisma.$transaction([
      prisma.story.count({ where }),
      prisma.story.findMany({
        where,
        orderBy: { publishedAt: 'desc' },
        skip,
        take: params.limit,
        include: {
          programme: { select: { name: true } },
        },
      }),
    ]);

    return {
      data: stories.map((s) => ({
        id: s.id,
        slug: s.slug,
        name: s.displayName,
        area: s.area,
        programme: s.programme.name,
        programmeId: s.programmeId,
        before: s.beforeText,
        after: s.afterText,
        fullStory: s.fullStory,
        image: s.imageUrl,
        consent: s.writtenConsentVerified,
        isPublished: s.isPublished,
        publishedAt: s.publishedAt?.toISOString() ?? s.createdAt.toISOString(),
      })),
      pagination: {
        page: params.page,
        limit: params.limit,
        total,
        totalPages: Math.max(1, Math.ceil(total / params.limit)),
      },
    };
  },

  async getStory(slug: string) {
    const story = await prisma.story.findFirst({
      where: {
        slug: slug.trim().toLowerCase(),
        isPublished: true,
        writtenConsentVerified: true,
      },
      include: {
        programme: { select: { name: true } },
      },
    });

    if (!story) {
      throw new NotFoundError(`Story '${slug}' not found`);
    }

    return {
      id: story.id,
      slug: story.slug,
      name: story.displayName,
      area: story.area,
      programme: story.programme.name,
      programmeId: story.programmeId,
      before: story.beforeText,
      after: story.afterText,
      fullStory: story.fullStory,
      image: story.imageUrl,
      consent: story.writtenConsentVerified,
      isPublished: story.isPublished,
      publishedAt: story.publishedAt?.toISOString() ?? story.createdAt.toISOString(),
    };
  },

  async getFaqs(category?: string) {
    const faqs = await prisma.faqItem.findMany({
      where: {
        isPublished: true,
        ...(category ? { category: category.trim().toLowerCase() } : {}),
      },
      orderBy: [{ sortOrder: 'asc' }, { createdAt: 'asc' }],
      select: {
        id: true,
        category: true,
        question: true,
        answer: true,
      },
    });

    return faqs;
  },
};
