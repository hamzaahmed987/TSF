import { z } from 'zod';
import {
  donationIdSchema,
  emailSchema,
  nameSchema,
  optionalEmailSchema,
  pkPhoneSchema,
} from './common.validator';

export const donationCauseSchema = z.enum([
  'dastarkhwan',
  'ration',
  'taleem',
  'hunar',
  'zakat',
]);

export const fundTypeSchema = z.enum(['zakat', 'sadqa', 'general']);

export const frequencySchema = z.enum(['one-time', 'monthly']);

export const paymentMethodSchema = z.enum([
  'card',
  'jazzcash',
  'easypaisa',
  'bank_transfer',
  'cash',
]);

export const createDonationSchema = z.object({
  cause: donationCauseSchema,
  amount: z
    .number()
    .int('Amount must be a whole number in PKR')
    .min(100, 'Minimum donation is Rs 100')
    .max(10_000_000, 'Maximum single online pledge is Rs 10,000,000'),
  frequency: frequencySchema.default('one-time'),
  fundType: fundTypeSchema.default('general'),
  donorName: nameSchema,
  donorPhone: pkPhoneSchema,
  donorEmail: optionalEmailSchema,
  isAnonymous: z.boolean().default(false),
  paymentMethod: paymentMethodSchema.default('bank_transfer'),
  transactionRef: z.string().trim().max(120).optional(),
});

export const donationIdParamsSchema = z.object({
  donationId: donationIdSchema,
});

export const attachDonationProofSchema = z
  .object({
    transactionRef: z.string().trim().min(3).max(120).optional(),
    slipProofUrl: z.string().trim().url('Proof URL must be a valid URL').max(500).optional(),
    donorEmail: emailSchema.optional(),
    donorPhone: pkPhoneSchema.optional(),
  })
  .refine((data) => Boolean(data.transactionRef || data.slipProofUrl), {
    message: 'Provide either a transaction reference or a slip proof URL',
  });

export type CreateDonationInput = z.infer<typeof createDonationSchema>;
export type AttachDonationProofInput = z.infer<typeof attachDonationProofSchema>;
