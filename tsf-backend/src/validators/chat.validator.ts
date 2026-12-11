import { z } from 'zod';

export const chatMessageSchema = z.object({
  message: z
    .string()
    .trim()
    .min(1, 'Message is required')
    .max(2000, 'Message is too long'),
  conversationId: z
    .string()
    .trim()
    .regex(/^[a-zA-Z0-9_-]{1,64}$/, 'Invalid conversation ID format')
    .optional(),
});

export const chatConversationParamsSchema = z.object({
  id: z
    .string()
    .trim()
    .regex(/^[a-zA-Z0-9_-]{1,64}$/, 'Invalid conversation ID format'),
});

export type ChatMessageInput = z.infer<typeof chatMessageSchema>;
