/**
 * TSF Website - Zod Validation Schemas
 * All form and API input validation in one place
 */

import { z } from "zod";
import {
  DONATION_AMOUNTS,
  VALIDATION,
  DONATION_CAUSES,
  FUND_TYPES,
  PAYMENT_METHODS,
} from "@/lib/constants";
import type {
  DonationFormData,
  VolunteerFormData,
  ZakatAssets,
  ContactFormData,
  NewsletterSubscriptionInput,
} from "@/types";

// ============================================
// COMMON VALIDATIONS
// ============================================

export const phoneSchema = z
  .string()
  .min(1, "Phone number is required")
  .regex(VALIDATION.phonePattern, "Invalid Pakistan phone number format (+92XXXXXXXXXX)");

export const emailSchema = z
  .string()
  .min(1, "Email is required")
  .email("Invalid email address");

export const nameSchema = z
  .string()
  .min(2, "Name must be at least 2 characters")
  .max(100, "Name is too long")
  .regex(/^[\p{L}\s.'-]+$/u, "Name contains invalid characters");

export const optionalEmailSchema = z
  .string()
  .email("Invalid email address")
  .optional()
  .or(z.literal(""));

export const optionalPhoneSchema = z
  .string()
  .regex(VALIDATION.phonePattern, "Invalid phone number format")
  .optional()
  .or(z.literal(""));

// ============================================
// DONATION VALIDATIONS
// ============================================

export const donationCauseSchema = z.enum(
  DONATION_CAUSES.map((c) => c.value) as [string, ...string[]]
);

export const fundTypeSchema = z.enum(
  FUND_TYPES.map((f) => f.value) as [string, ...string[]]
);

export const frequencySchema = z.enum(["one-time", "monthly"]);

export const paymentMethodSchema = z.enum(
  PAYMENT_METHODS.map((p) => p.value) as [string, ...string[]]
);

export const donationAmountSchema = z
  .number()
  .int("Amount must be a whole number")
  .min(VALIDATION.minDonationAmount, `Minimum donation is Rs ${VALIDATION.minDonationAmount.toLocaleString()}`)
  .max(VALIDATION.maxDonationAmount, `Maximum donation is Rs ${VALIDATION.maxDonationAmount.toLocaleString()}`);

export const donationFormSchema = z.object({
  cause: donationCauseSchema,
  amount: donationAmountSchema,
  frequency: frequencySchema.default("one-time"),
  fundType: fundTypeSchema.default("general"),
  donorName: nameSchema,
  donorPhone: phoneSchema,
  donorEmail: emailSchema,
  isAnonymous: z.boolean().default(false),
  paymentMethod: paymentMethodSchema.default("card"),
});

export const quickDonateSchema = z.object({
  cause: donationCauseSchema.default("dastarkhwan"),
  amount: donationAmountSchema.default(1000),
  frequency: frequencySchema.default("one-time"),
});

// ============================================
// APPLICATION VALIDATIONS
// ============================================

export const applicationTypeSchema = z.enum(["ration", "taleem", "hunar"]);

export const cnicSchema = z
  .string()
  .min(1, "CNIC is required")
  .regex(/^\d{5}-\d{7}-\d{1}$/, "CNIC must be in format XXXXX-XXXXXXX-X");

export const addressSchema = z
  .string()
  .min(10, "Please provide a complete address")
  .max(500, "Address is too long");

export const areaSchema = z
  .string()
  .min(2, "Area is required")
  .max(100, "Area name is too long");

export const familyMembersSchema = z
  .number()
  .int("Must be a whole number")
  .min(1, "At least 1 family member")
  .max(50, "Invalid number");

export const monthlyIncomeSchema = z
  .number()
  .int("Must be a whole number")
  .min(0, "Income cannot be negative")
  .max(10000000, "Invalid amount");

export const baseApplicationSchema = z.object({
  type: applicationTypeSchema,
  fullName: nameSchema,
  cnic: cnicSchema,
  phone: phoneSchema,
  email: optionalEmailSchema,
  address: addressSchema,
  area: areaSchema,
  familyMembers: familyMembersSchema,
  monthlyIncome: monthlyIncomeSchema,
});

export const rationApplicationSchema = baseApplicationSchema.extend({
  type: z.literal("ration"),
  rationReason: z.string().min(10, "Please explain why you need ration support").max(500),
});

export const taleemApplicationSchema = baseApplicationSchema.extend({
  type: z.literal("taleem"),
  studentName: nameSchema,
  institution: z.string().min(2, "Institution name is required").max(200),
  course: z.string().min(2, "Course name is required").max(200),
  semester: z.string().min(1, "Semester is required").max(50),
  feeAmount: z.number().int().min(1000, "Fee amount seems too low").max(5000000, "Fee amount seems too high"),
  // feeChallan handled separately as File
});

export const hunarApplicationSchema = baseApplicationSchema.extend({
  type: z.literal("hunar"),
  courseInterest: z.string().min(2, "Course interest is required").max(200),
  educationLevel: z.string().min(1, "Education level is required").max(100),
  currentEmployment: z.string().max(200).optional(),
});

export const applicationFormSchema = z.discriminatedUnion("type", [
  rationApplicationSchema,
  taleemApplicationSchema,
  hunarApplicationSchema,
]);

// ============================================
// VOLUNTEER VALIDATIONS
// ============================================

export const volunteerRoleSchema = z.enum([
  "kitchen",
  "distribution",
  "teaching",
  "verification",
  "fundraising",
  "media",
  "medical",
]);

export const availabilitySchema = z.enum(["weekday", "weekend", "both"]);

export const volunteerFormSchema = z.object({
  fullName: nameSchema,
  phone: phoneSchema,
  email: emailSchema,
  area: areaSchema,
  skills: z.array(z.string()).min(1, "Select at least one skill").max(10),
  availability: availabilitySchema,
  preferredRoles: z.array(volunteerRoleSchema).min(1, "Select at least one role").max(7),
  motivation: z.string().min(50, "Please tell us why you want to volunteer (min 50 characters)").max(1000),
  emergencyContact: phoneSchema,
});

// ============================================
// ZAKAT CALCULATOR VALIDATIONS
// ============================================

export const zakatAssetsSchema = z.object({
  cash: z.number().min(0).default(0),
  goldTola: z.number().min(0).default(0),
  silverTola: z.number().min(0).default(0),
  businessAssets: z.number().min(0).default(0),
  investments: z.number().min(0).default(0),
  receivables: z.number().min(0).default(0),
  other: z.number().min(0).default(0),
});

// ============================================
// CONTACT VALIDATIONS
// ============================================

export const contactSubjectSchema = z.enum([
  "general",
  "donations",
  "zakat",
  "programmes",
  "volunteer",
  "apply",
  "transparency",
  "complaint",
  "media",
  "other",
]);

export const contactFormSchema = z.object({
  name: nameSchema,
  phone: phoneSchema,
  email: emailSchema,
  subject: contactSubjectSchema,
  message: z.string().min(20, "Message must be at least 20 characters").max(2000),
});

// ============================================
// NEWSLETTER VALIDATIONS
// ============================================

export const newsletterSchema = z.object({
  emailOrPhone: z.string().min(1, "Email or phone is required"),
  language: z.enum(["en", "ur"]).default("en"),
  source: z.string().default("website"),
});

// ============================================
// TRACKING VALIDATIONS
// ============================================

export const donationIdSchema = z
  .string()
  .min(1, "Donation ID is required")
  .regex(VALIDATION.donationIdPattern, "Invalid Donation ID format (TSF-YYYYMMDD-XXXX)");

export const applicationIdSchema = z
  .string()
  .min(1, "Application ID is required")
  .regex(VALIDATION.applicationIdPattern, "Invalid Application ID format (TSF-APP-YYYYMMDD-XXXX)");

// ============================================
// SEARCH/PAGINATION VALIDATIONS
// ============================================

export const paginationSchema = z.object({
  page: z.number().int().min(1).default(1),
  limit: z.number().int().min(1).max(100).default(10),
});

export const searchSchema = z.object({
  q: z.string().max(200).optional(),
  ...paginationSchema.shape,
});

// ============================================
// TYPE EXPORTS
// ============================================

export type DonationFormInput = z.infer<typeof donationFormSchema>;
export type QuickDonateInput = z.infer<typeof quickDonateSchema>;
export type ApplicationFormInput = z.infer<typeof applicationFormSchema>;
export type VolunteerFormInput = z.infer<typeof volunteerFormSchema>;
export type ZakatAssetsInput = z.infer<typeof zakatAssetsSchema>;
export type ContactFormInput = z.infer<typeof contactFormSchema>;
export type NewsletterInput = z.infer<typeof newsletterSchema>;
export type DonationIdInput = z.infer<typeof donationIdSchema>;
export type ApplicationIdInput = z.infer<typeof applicationIdSchema>;
export type PaginationInput = z.infer<typeof paginationSchema>;
export type SearchInput = z.infer<typeof searchSchema>;

// ============================================
// VALIDATION HELPERS
// ============================================

export function validateDonationForm(data: unknown) {
  return donationFormSchema.safeParse(data);
}

export function validateApplicationForm(data: unknown) {
  return applicationFormSchema.safeParse(data);
}

export function validateVolunteerForm(data: unknown) {
  return volunteerFormSchema.safeParse(data);
}

export function validateZakatAssets(data: unknown) {
  return zakatAssetsSchema.safeParse(data);
}

export function validateContactForm(data: unknown) {
  return contactFormSchema.safeParse(data);
}

export function validateNewsletter(data: unknown) {
  return newsletterSchema.safeParse(data);
}

export function validateDonationId(data: unknown) {
  return donationIdSchema.safeParse(data);
}

export function validateApplicationId(data: unknown) {
  return applicationIdSchema.safeParse(data);
}

// ============================================
// FORMAT ERRORS FOR DISPLAY
// ============================================

export function formatZodError(error: z.ZodError): Array<{ field: string; message: string }> {
  return error.issues.map((err) => ({
    field: err.path.join("."),
    message: err.message,
  }));
}

export function getFieldError(errors: Array<{ field: string; message: string }>, field: string): string | undefined {
  return errors.find((e) => e.field === field)?.message;
}