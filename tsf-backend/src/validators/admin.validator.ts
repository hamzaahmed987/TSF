import { z } from 'zod';
import { emailSchema, nameSchema, optionalPkPhoneSchema } from './common.validator';

export const adminUpdateDonationSchema = z.object({
  status: z.enum(['pending', 'processing', 'completed', 'failed', 'refunded']),
  allocatedProgramme: z.string().trim().max(120).optional(),
  fieldProofUrl: z.string().trim().url().max(500).optional().or(z.literal('')),
  adminNotes: z.string().trim().max(1000).optional(),
  timelineEvent: z
    .object({
      stage: z.enum(['received', 'allocated', 'distributed', 'proof', 'thank_you']),
      title: z.string().trim().min(3).max(160),
      description: z.string().trim().min(5).max(1000),
      proofUrl: z.string().trim().url().max(500).optional().or(z.literal('')),
    })
    .optional(),
});

export const adminUpdateSponsorshipSchema = z.object({
  status: z.enum(['pledged', 'active', 'paused', 'completed', 'cancelled']).optional(),
  assignedFamilyCode: z
    .string()
    .trim()
    .regex(/^TSF-FAM-[A-Z0-9-]{2,20}$/, 'Family code must follow TSF-FAM-XXX format (never real names)')
    .optional()
    .or(z.literal('')),
  adminNotes: z.string().trim().max(1000).optional(),
});

export const adminReviewApplicationSchema = z.object({
  status: z.enum(['submitted', 'under_review', 'approved', 'rejected', 'waitlisted']),
  fieldSurveyNotes: z.string().trim().max(2000).optional(),
});

export const adminUpdateConcernSchema = z.object({
  status: z.enum(['open', 'investigating', 'resolved']),
  resolutionSummary: z.string().trim().max(2000).optional(),
});

export const adminUpdateContactSchema = z.object({
  status: z.enum(['new', 'in_progress', 'resolved']),
  adminNotes: z.string().trim().max(2000).optional(),
});

export const adminUpdateVolunteerSchema = z.object({
  status: z.enum(['pending', 'approved', 'active', 'inactive']),
  adminNotes: z.string().trim().max(2000).optional(),
});

export const adminCreateUserSchema = z.object({
  name: nameSchema,
  email: emailSchema,
  password: z
    .string()
    .min(8, 'Password must be at least 8 characters')
    .max(128, 'Password is too long'),
  phone: optionalPkPhoneSchema,
  role: z.enum(['admin', 'staff', 'volunteer', 'donor']).default('staff'),
});

export const adminUpdateUserSchema = z.object({
  role: z.enum(['admin', 'staff', 'volunteer', 'donor']).optional(),
  isActive: z.boolean().optional(),
  name: nameSchema.optional(),
});

export const adminMonthlyImpactSchema = z.object({
  monthKey: z.string().regex(/^\d{4}-\d{2}$/, 'monthKey must be YYYY-MM'),
  monthLabel: z.string().trim().min(3).max(40),
  mealsServed: z.number().int().min(0),
  rationBags: z.number().int().min(0),
  feesPaid: z.number().int().min(0),
  hunarEnrolled: z.number().int().min(0),
  hunarEarning: z.number().int().min(0),
  zakatInPkr: z.number().int().min(0),
  sadqaInPkr: z.number().int().min(0),
  generalInPkr: z.number().int().min(0),
  programmeSpendPkr: z.number().int().min(0),
  operationalSpendPkr: z.number().int().min(0),
  isPublished: z.boolean().default(true),
});

export const adminNisabSchema = z.object({
  goldPerTolaPkr: z.number().int().min(1000).max(10_000_000),
  silverPerTolaPkr: z.number().int().min(100).max(500_000),
  effectiveDate: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, 'effectiveDate must be YYYY-MM-DD'),
  source: z.string().trim().min(2).max(120).default('Karachi Sarafa Market'),
});

export type AdminUpdateDonationInput = z.infer<typeof adminUpdateDonationSchema>;
export type AdminUpdateSponsorshipInput = z.infer<typeof adminUpdateSponsorshipSchema>;
export type AdminReviewApplicationInput = z.infer<typeof adminReviewApplicationSchema>;
export type AdminUpdateConcernInput = z.infer<typeof adminUpdateConcernSchema>;
export type AdminUpdateContactInput = z.infer<typeof adminUpdateContactSchema>;
export type AdminUpdateVolunteerInput = z.infer<typeof adminUpdateVolunteerSchema>;
export type AdminCreateUserInput = z.infer<typeof adminCreateUserSchema>;
export type AdminUpdateUserInput = z.infer<typeof adminUpdateUserSchema>;
export type AdminMonthlyImpactInput = z.infer<typeof adminMonthlyImpactSchema>;
export type AdminNisabInput = z.infer<typeof adminNisabSchema>;
