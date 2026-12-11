import { z } from 'zod';
import {
  applicationIdSchema,
  cnicSchema,
  emailSchema,
  nameSchema,
  optionalEmailSchema,
  optionalPkPhoneSchema,
  pkPhoneSchema,
} from './common.validator';

export const contactSubjectSchema = z.enum([
  'general',
  'donations',
  'zakat',
  'programmes',
  'volunteer',
  'apply',
  'transparency',
  'complaint',
  'media',
  'other',
]);

export const contactFormSchema = z.object({
  name: nameSchema,
  phone: optionalPkPhoneSchema,
  email: optionalEmailSchema,
  subject: contactSubjectSchema,
  message: z
    .string()
    .trim()
    .min(5, 'Message must be at least 5 characters')
    .max(2000, 'Message is too long'),
});

export const concernCategorySchema = z.enum([
  'donation_tracking',
  'field_conduct',
  'financial_query',
  'beneficiary_fairness',
  'other',
]);

export const accountabilityConcernSchema = z
  .object({
    isAnonymous: z.boolean().default(false),
    reporterName: nameSchema.optional().or(z.literal('')),
    reporterContact: z.string().trim().max(150).optional().or(z.literal('')),
    category: concernCategorySchema,
    donationRef: z.string().trim().max(60).optional().or(z.literal('')),
    details: z
      .string()
      .trim()
      .min(10, 'Please provide at least 10 characters explaining your concern')
      .max(2000, 'Details are too long'),
  })
  .refine(
    (data) => data.isAnonymous || Boolean(data.reporterName || data.reporterContact),
    {
      message: 'Provide a name or contact unless submitting anonymously',
      path: ['reporterName'],
    }
  );

export const newsletterSchema = z.object({
  emailOrPhone: z
    .string()
    .trim()
    .min(5, 'Email or Pakistan phone number is required')
    .max(254)
    .refine(
      (val) =>
        /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val) || /^\+?92\d{10}$/.test(val.replace(/\s+/g, '')),
      'Enter a valid email address or Pakistan WhatsApp number (+92XXXXXXXXXX)'
    ),
  language: z.enum(['en', 'ur']).default('en'),
  source: z.string().trim().max(60).default('website'),
});

export const volunteerRoleSchema = z.enum([
  'kitchen',
  'distribution',
  'teaching',
  'verification',
  'fundraising',
  'media',
  'medical',
]);

export const volunteerFormSchema = z.object({
  fullName: nameSchema,
  phone: pkPhoneSchema,
  email: emailSchema,
  area: z.string().trim().min(2, 'Karachi area is required').max(100),
  skills: z.array(z.string().trim().min(1).max(60)).min(1, 'Select at least one skill').max(10),
  availability: z.enum(['weekday', 'weekend', 'both']),
  preferredRoles: z.array(volunteerRoleSchema).min(1, 'Select at least one role').max(7),
  motivation: z
    .string()
    .trim()
    .min(50, 'Please share why you want to volunteer (min 50 characters)')
    .max(1000),
  emergencyContact: pkPhoneSchema,
});

const baseApplicationSchema = z.object({
  fullName: nameSchema,
  cnic: cnicSchema,
  phone: pkPhoneSchema,
  email: emailSchema.optional().or(z.literal('')),
  address: z.string().trim().min(10, 'Complete Karachi address is required').max(500),
  area: z.string().trim().min(2, 'Area is required').max(100),
  familyMembers: z.coerce.number().int().min(1).max(50),
  monthlyIncome: z.coerce.number().int().min(0).max(10_000_000),
});

export const applicationFormSchema = z.discriminatedUnion('type', [
  baseApplicationSchema.extend({
    type: z.literal('ration'),
    rationReason: z.string().trim().min(10, 'Please explain why you need ration support').max(500),
  }),
  baseApplicationSchema.extend({
    type: z.literal('taleem'),
    studentName: nameSchema,
    institution: z.string().trim().min(2).max(200),
    course: z.string().trim().min(2).max(200),
    semester: z.string().trim().min(1).max(50),
    feeAmount: z.coerce.number().int().min(1000).max(5_000_000),
  }),
  baseApplicationSchema.extend({
    type: z.literal('hunar'),
    courseInterest: z.string().trim().min(2).max(200),
    educationLevel: z.string().trim().min(1).max(100),
    currentEmployment: z.string().trim().max(200).optional(),
  }),
]);

export const applicationIdParamsSchema = z.object({
  applicationId: applicationIdSchema,
});

export const zakatAssetsSchema = z.object({
  cash: z.number().min(0).max(10_000_000_000).default(0),
  goldTola: z.number().min(0).max(10_000).default(0),
  silverTola: z.number().min(0).max(1_000_000).default(0),
  businessAssets: z.number().min(0).max(10_000_000_000).default(0),
  investments: z.number().min(0).max(10_000_000_000).default(0),
  receivables: z.number().min(0).max(10_000_000_000).default(0),
  other: z.number().min(0).max(10_000_000_000).default(0),
  liabilities: z.number().min(0).max(10_000_000_000).default(0),
});

export type ContactFormInput = z.infer<typeof contactFormSchema>;
export type AccountabilityConcernInput = z.infer<typeof accountabilityConcernSchema>;
export type NewsletterInput = z.infer<typeof newsletterSchema>;
export type VolunteerFormInput = z.infer<typeof volunteerFormSchema>;
export type ApplicationFormInput = z.infer<typeof applicationFormSchema>;
export type ZakatAssetsInput = z.infer<typeof zakatAssetsSchema>;
