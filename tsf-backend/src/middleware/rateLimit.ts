import { rateLimit } from 'express-rate-limit';
import { config } from '../lib/config';

function createLimiter(windowMs: number, limit: number, message: string) {
  return rateLimit({
    windowMs,
    limit,
    standardHeaders: 'draft-8',
    legacyHeaders: false,
    skip: () => config.isTest,
    message: {
      error: {
        code: 'RATE_LIMITED',
        message,
      },
    },
  });
}

/** Strict limiter for auth endpoints (10 requests / 15 min) */
export const authRateLimiter = createLimiter(
  15 * 60 * 1000,
  10,
  'Too many authentication attempts. Please try again in 15 minutes.'
);

/** Limiter for public form submissions (20 requests / 15 min) */
export const publicFormRateLimiter = createLimiter(
  15 * 60 * 1000,
  20,
  'Too many submissions from this IP. Please try again shortly.'
);

/** Limiter for public tracking lookups (60 requests / 15 min) */
export const trackingRateLimiter = createLimiter(
  15 * 60 * 1000,
  60,
  'Too many tracking requests. Please try again shortly.'
);

/** General API baseline limiter (200 requests / 15 min) */
export const generalRateLimiter = createLimiter(
  15 * 60 * 1000,
  200,
  'Too many requests. Please slow down.'
);
