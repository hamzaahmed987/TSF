import { z } from 'zod';
import { emailSchema, nameSchema, pkPhoneSchema } from './common.validator';

export const registerSchema = z.object({
  email: emailSchema,
  password: z
    .string()
    .min(8, 'Password must be at least 8 characters')
    .max(128, 'Password is too long'),
  name: nameSchema.optional(),
  phone: pkPhoneSchema.optional(),
});

export const loginSchema = z.object({
  email: emailSchema,
  password: z.string().min(1, 'Password is required').max(128, 'Password is too long'),
});

export const bootstrapAdminSchema = z.object({
  name: nameSchema,
  email: emailSchema,
  password: z
    .string()
    .min(10, 'Admin password must be at least 10 characters')
    .max(128, 'Password is too long'),
  phone: pkPhoneSchema.optional(),
});

export const changePasswordSchema = z.object({
  currentPassword: z.string().min(1, 'Current password is required').max(128),
  newPassword: z
    .string()
    .min(8, 'New password must be at least 8 characters')
    .max(128, 'Password is too long'),
});

export type RegisterInput = z.infer<typeof registerSchema>;
export type LoginInput = z.infer<typeof loginSchema>;
export type BootstrapAdminInput = z.infer<typeof bootstrapAdminSchema>;
export type ChangePasswordInput = z.infer<typeof changePasswordSchema>;
