import {
  ApplicationType,
  ConcernCategory,
  ContactSubject,
  NewsletterChannel,
  Prisma,
  VolunteerAvailability,
} from '@prisma/client';
import { BadRequestError, NotFoundError } from '../lib/errors';
import {
  generateApplicationId,
  generateConcernId,
  generateContactId,
  generateVolunteerId,
} from '../lib/id-generator';
import { prisma } from '../lib/prisma';
import type { AuthUser } from '../types/user';
import type {
  AccountabilityConcernInput,
  ApplicationFormInput,
  ContactFormInput,
  NewsletterInput,
  VolunteerFormInput,
} from '../validators/community.validator';

const CONTACT_SUBJECT_MAP: Record<ContactFormInput['subject'], ContactSubject> = {
  general: ContactSubject.GENERAL,
  donations: ContactSubject.DONATIONS,
  zakat: ContactSubject.ZAKAT,
  programmes: ContactSubject.PROGRAMMES,
  volunteer: ContactSubject.VOLUNTEER,
  apply: ContactSubject.APPLY,
  transparency: ContactSubject.TRANSPARENCY,
  complaint: ContactSubject.COMPLAINT,
  media: ContactSubject.MEDIA,
  other: ContactSubject.OTHER,
};

const CONCERN_CATEGORY_MAP: Record<AccountabilityConcernInput['category'], ConcernCategory> = {
  donation_tracking: ConcernCategory.DONATION_TRACKING,
  field_conduct: ConcernCategory.FIELD_CONDUCT,
  financial_query: ConcernCategory.FINANCIAL_QUERY,
  beneficiary_fairness: ConcernCategory.BENEFICIARY_FAIRNESS,
  other: ConcernCategory.OTHER,
};

const AVAILABILITY_MAP: Record<VolunteerFormInput['availability'], VolunteerAvailability> = {
  weekday: VolunteerAvailability.WEEKDAY,
  weekend: VolunteerAvailability.WEEKEND,
  both: VolunteerAvailability.BOTH,
};

const APPLICATION_TYPE_MAP: Record<ApplicationFormInput['type'], ApplicationType> = {
  ration: ApplicationType.RATION,
  taleem: ApplicationType.TALEEM,
  hunar: ApplicationType.HUNAR,
};

export const communityService = {
  async submitContact(input: ContactFormInput) {
    for (let attempt = 0; attempt < 5; attempt += 1) {
      const referenceId = generateContactId();
      try {
        const record = await prisma.contactMessage.create({
          data: {
            referenceId,
            name: input.name,
            phone: input.phone,
            email: input.email,
            subject: CONTACT_SUBJECT_MAP[input.subject],
            message: input.message,
          },
          select: { referenceId: true, status: true, createdAt: true },
        });
        return {
          id: record.referenceId,
          status: record.status.toLowerCase(),
          createdAt: record.createdAt.toISOString(),
          message: `Message ${record.referenceId} received. Our Karachi office will respond within 1–2 working days.`,
        };
      } catch (error) {
        if (error instanceof Prisma.PrismaClientKnownRequestError && error.code === 'P2002') {
          continue;
        }
        throw error;
      }
    }
    throw new BadRequestError('Could not save contact message. Please try again.');
  },

  async submitConcern(input: AccountabilityConcernInput) {
    for (let attempt = 0; attempt < 5; attempt += 1) {
      const referenceId = generateConcernId();
      try {
        const record = await prisma.accountabilityConcern.create({
          data: {
            referenceId,
            isAnonymous: input.isAnonymous,
            reporterName: input.isAnonymous ? null : input.reporterName || null,
            reporterContact: input.isAnonymous ? null : input.reporterContact || null,
            category: CONCERN_CATEGORY_MAP[input.category],
            donationRef: input.donationRef || null,
            details: input.details,
          },
          select: { referenceId: true, status: true, isAnonymous: true, createdAt: true },
        });
        return {
          id: record.referenceId,
          status: record.status.toLowerCase(),
          isAnonymous: record.isAnonymous,
          createdAt: record.createdAt.toISOString(),
          message: `Accountability report ${record.referenceId} logged directly with TSF governance review.`,
        };
      } catch (error) {
        if (error instanceof Prisma.PrismaClientKnownRequestError && error.code === 'P2002') {
          continue;
        }
        throw error;
      }
    }
    throw new BadRequestError('Could not save accountability report. Please try again.');
  },

  async subscribeNewsletter(input: NewsletterInput) {
    const isEmail = input.emailOrPhone.includes('@');
    const normalized = isEmail
      ? input.emailOrPhone.trim().toLowerCase()
      : input.emailOrPhone.replace(/\s+/g, '');
    const channel = isEmail ? NewsletterChannel.EMAIL : NewsletterChannel.WHATSAPP;

    const existing = await prisma.newsletterSubscriber.findUnique({
      where: { emailOrPhone: normalized },
      select: { id: true, isActive: true },
    });

    const subscriber = await prisma.newsletterSubscriber.upsert({
      where: { emailOrPhone: normalized },
      update: {
        isActive: true,
        language: input.language,
        source: input.source,
      },
      create: {
        emailOrPhone: normalized,
        channel,
        language: input.language,
        source: input.source,
      },
      select: {
        id: true,
        emailOrPhone: true,
        channel: true,
        language: true,
        source: true,
        subscribedAt: true,
      },
    });

    return {
      id: subscriber.id,
      emailOrPhone: subscriber.emailOrPhone,
      channel: subscriber.channel.toLowerCase(),
      language: subscriber.language,
      source: subscriber.source,
      subscribedAt: subscriber.subscribedAt.toISOString(),
      alreadySubscribed: Boolean(existing?.isActive),
    };
  },

  async submitVolunteer(input: VolunteerFormInput) {
    for (let attempt = 0; attempt < 5; attempt += 1) {
      const volunteerId = generateVolunteerId();
      try {
        const record = await prisma.volunteer.create({
          data: {
            volunteerId,
            fullName: input.fullName,
            phone: input.phone,
            email: input.email,
            area: input.area,
            skills: input.skills,
            availability: AVAILABILITY_MAP[input.availability],
            preferredRoles: input.preferredRoles,
            motivation: input.motivation,
            emergencyContact: input.emergencyContact,
          },
          select: { volunteerId: true, status: true, createdAt: true },
        });
        return {
          volunteerId: record.volunteerId,
          status: record.status.toLowerCase(),
          createdAt: record.createdAt.toISOString(),
          message: `Volunteer registration ${record.volunteerId} received. Our Karachi volunteer coordinator will reach out shortly.`,
        };
      } catch (error) {
        if (error instanceof Prisma.PrismaClientKnownRequestError && error.code === 'P2002') {
          continue;
        }
        throw error;
      }
    }
    throw new BadRequestError('Could not register volunteer. Please try again.');
  },

  async submitApplication(input: ApplicationFormInput) {
    for (let attempt = 0; attempt < 5; attempt += 1) {
      const applicationId = generateApplicationId();
      try {
        const record = await prisma.beneficiaryApplication.create({
          data: {
            applicationId,
            type: APPLICATION_TYPE_MAP[input.type],
            fullName: input.fullName,
            cnic: input.cnic,
            phone: input.phone,
            email: input.email || null,
            address: input.address,
            area: input.area,
            familyMembers: input.familyMembers,
            monthlyIncome: input.monthlyIncome,
            ...(input.type === 'ration' ? { rationReason: input.rationReason } : {}),
            ...(input.type === 'taleem'
              ? {
                  studentName: input.studentName,
                  institution: input.institution,
                  course: input.course,
                  semester: input.semester,
                  feeAmountPkr: input.feeAmount,
                }
              : {}),
            ...(input.type === 'hunar'
              ? {
                  courseInterest: input.courseInterest,
                  educationLevel: input.educationLevel,
                  currentEmployment: input.currentEmployment || null,
                }
              : {}),
          },
          select: { applicationId: true, status: true, createdAt: true },
        });

        return {
          applicationId: record.applicationId,
          status: record.status.toLowerCase(),
          submittedAt: record.createdAt.toISOString(),
          decisionWindowDays: 7,
          message: `Application ${record.applicationId} submitted. TSF verifies every request with dignity within 7 working days.`,
        };
      } catch (error) {
        if (error instanceof Prisma.PrismaClientKnownRequestError && error.code === 'P2002') {
          continue;
        }
        throw error;
      }
    }
    throw new BadRequestError('Could not submit application. Please try again.');
  },

  /**
   * STRICT PII PROTECTION:
   * Public callers receive status & timestamps ONLY (zero CNIC, phone, address, name, income).
   * Full applicant record is returned ONLY to authenticated STAFF or ADMIN users.
   */
  async getApplication(applicationId: string, viewer?: AuthUser) {
    const normalizedId = applicationId.trim().toUpperCase();
    const isStaffOrAdmin = viewer?.role === 'admin' || viewer?.role === 'staff';

    if (!isStaffOrAdmin) {
      const summary = await prisma.beneficiaryApplication.findUnique({
        where: { applicationId: normalizedId },
        select: {
          applicationId: true,
          type: true,
          status: true,
          createdAt: true,
          reviewedAt: true,
          decidedAt: true,
        },
      });

      if (!summary) {
        throw new NotFoundError(`Application ${normalizedId} not found`);
      }

      return {
        applicationId: summary.applicationId,
        type: summary.type.toLowerCase(),
        status: summary.status.toLowerCase(),
        submittedAt: summary.createdAt.toISOString(),
        ...(summary.reviewedAt ? { reviewedAt: summary.reviewedAt.toISOString() } : {}),
        ...(summary.decidedAt ? { decidedAt: summary.decidedAt.toISOString() } : {}),
      };
    }

    const full = await prisma.beneficiaryApplication.findUnique({
      where: { applicationId: normalizedId },
    });

    if (!full) {
      throw new NotFoundError(`Application ${normalizedId} not found`);
    }

    return {
      id: full.id,
      applicationId: full.applicationId,
      type: full.type.toLowerCase(),
      status: full.status.toLowerCase(),
      submittedAt: full.createdAt.toISOString(),
      ...(full.reviewedAt ? { reviewedAt: full.reviewedAt.toISOString() } : {}),
      ...(full.decidedAt ? { decidedAt: full.decidedAt.toISOString() } : {}),
      formData: {
        type: full.type.toLowerCase(),
        fullName: full.fullName,
        cnic: full.cnic,
        phone: full.phone,
        email: full.email ?? undefined,
        address: full.address,
        area: full.area,
        familyMembers: full.familyMembers,
        monthlyIncome: full.monthlyIncome,
        rationReason: full.rationReason ?? undefined,
        studentName: full.studentName ?? undefined,
        institution: full.institution ?? undefined,
        course: full.course ?? undefined,
        semester: full.semester ?? undefined,
        feeAmount: full.feeAmountPkr ?? undefined,
        courseInterest: full.courseInterest ?? undefined,
        educationLevel: full.educationLevel ?? undefined,
        currentEmployment: full.currentEmployment ?? undefined,
      },
      notes: full.fieldSurveyNotes ?? undefined,
    };
  },
};
