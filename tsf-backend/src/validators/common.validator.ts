import { z } from 'zod';

/**
 * Accepts standard Pakistani phone inputs:
 * - +923001234567 / +92 300 1234567 / +92-300-1234567
 * - 923001234567
 * - 03001234567 / 0300-1234567
 * Normalizes to +92XXXXXXXXXX.
 */
export const pkPhoneSchema = z
  .string()
  .trim()
  .transform((val) => {
    const cleaned = val.replace(/[\s\-()]/g, '');
    if (/^03\d{9}$/.test(cleaned)) {
      return `+92${cleaned.slice(1)}`;
    }
    if (/^92\d{10}$/.test(cleaned)) {
      return `+${cleaned}`;
    }
    return cleaned;
  })
  .refine((val) => /^\+92\d{10}$/.test(val), {
    message: 'Enter a valid Pakistan phone number (e.g. +92 300 1234567 or 03001234567)',
  });

export const optionalPkPhoneSchema = z
  .string()
  .trim()
  .optional()
  .transform((val) => {
    if (!val) return '';
    const cleaned = val.replace(/[\s\-()]/g, '');
    if (/^03\d{9}$/.test(cleaned)) return `+92${cleaned.slice(1)}`;
    if (/^92\d{10}$/.test(cleaned)) return `+${cleaned}`;
    return cleaned;
  })
  .refine((val) => val === '' || /^\+92\d{10}$/.test(val), {
    message: 'Enter a valid Pakistan phone number (e.g. +92 300 1234567 or 03001234567)',
  });

export const emailSchema = z
  .string()
  .trim()
  .toLowerCase()
  .email('Invalid email address')
  .max(254, 'Email is too long');

export const optionalEmailSchema = z
  .string()
  .trim()
  .toLowerCase()
  .optional()
  .transform((val) => val ?? '')
  .refine((val) => val === '' || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val), {
    message: 'Invalid email address',
  });

export const nameSchema = z
  .string()
  .trim()
  .min(2, 'Name must be at least 2 characters')
  .max(100, 'Name is too long')
  .regex(/^[\p{L}\s.'-]+$/u, 'Name contains invalid characters');

export const cnicSchema = z
  .string()
  .trim()
  .regex(/^\d{5}-\d{7}-\d{1}$/, 'CNIC must be in format XXXXX-XXXXXXX-X');

export const donationIdSchema = z
  .string()
  .trim()
  .toUpperCase()
  .regex(/^TSF-\d{8}-[A-Z0-9]{4}$/, 'Invalid Donation ID format (TSF-YYYYMMDD-XXXX)');

export const applicationIdSchema = z
  .string()
  .trim()
  .toUpperCase()
  .regex(/^TSF-APP-\d{8}-[A-Z0-9]{4}$/, 'Invalid Application ID format (TSF-APP-YYYYMMDD-XXXX)');

export const paginationQuerySchema = z.object({
  page: z.coerce.number().int().min(1).default(1),
  limit: z.coerce.number().int().min(1).max(100).default(10),
});
