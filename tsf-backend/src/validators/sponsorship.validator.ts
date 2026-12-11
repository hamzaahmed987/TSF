import { z } from 'zod';
import { nameSchema, optionalEmailSchema, pkPhoneSchema } from './common.validator';
import { frequencySchema, fundTypeSchema, paymentMethodSchema } from './donation.validator';

export const sponsorshipPackageCodeSchema = z.enum([
  'full_family',
  'ration_bag',
  'orphan_support',
  'taleem_student',
  'hunar_trainee',
  'dastarkhwan_table',
]);

export const sponsorshipIdSchema = z
  .string()
  .trim()
  .toUpperCase()
  .regex(/^TSF-SPN-\d{8}-[A-Z0-9]{4}$/, 'Invalid Sponsorship ID format (TSF-SPN-YYYYMMDD-XXXX)');

export const createSponsorshipSchema = z.object({
  items: z
    .array(
      z.object({
        packageCode: sponsorshipPackageCodeSchema,
        quantity: z.number().int().min(1, 'Quantity must be at least 1').max(50, 'Maximum 50 units per package'),
      })
    )
    .min(1, 'Select at least one sponsorship package')
    .max(6, 'Too many sponsorship items'),
  frequency: frequencySchema.default('monthly'),
  durationMonths: z
    .number()
    .int()
    .refine((v) => [1, 3, 6, 12].includes(v), 'Duration must be 1, 3, 6, or 12 months')
    .default(1),
  fundType: fundTypeSchema.default('general'),
  paymentMethod: paymentMethodSchema.default('bank_transfer'),
  donorName: nameSchema,
  donorPhone: pkPhoneSchema,
  donorEmail: optionalEmailSchema,
  isAnonymous: z.boolean().default(false),
});

export const sponsorshipIdParamsSchema = z.object({
  sponsorshipId: sponsorshipIdSchema,
});

export const updateSponsorshipActionSchema = z.object({
  action: z.enum(['pause', 'resume', 'cancel']),
});

export type CreateSponsorshipInput = z.infer<typeof createSponsorshipSchema>;
export type UpdateSponsorshipActionInput = z.infer<typeof updateSponsorshipActionSchema>;
