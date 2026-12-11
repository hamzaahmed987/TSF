import { Router } from 'express';
import {
  attachDonationProof,
  createDonation,
  getDonationTracking,
  listMyDonations,
} from '../controllers/donationController';
import { authenticate, optionalAuth } from '../middleware/auth';
import { publicFormRateLimiter, trackingRateLimiter } from '../middleware/rateLimit';
import { validate } from '../middleware/validate';
import { paginationQuerySchema } from '../validators/common.validator';
import {
  attachDonationProofSchema,
  createDonationSchema,
  donationIdParamsSchema,
} from '../validators/donation.validator';

const router = Router();

router.post(
  '/',
  publicFormRateLimiter,
  optionalAuth,
  validate({ body: createDonationSchema }),
  createDonation
);

router.get(
  '/',
  authenticate,
  validate({ query: paginationQuerySchema }),
  listMyDonations
);

router.get(
  '/:donationId',
  trackingRateLimiter,
  optionalAuth,
  validate({ params: donationIdParamsSchema }),
  getDonationTracking
);

router.post(
  '/:donationId/proof',
  publicFormRateLimiter,
  optionalAuth,
  validate({ params: donationIdParamsSchema, body: attachDonationProofSchema }),
  attachDonationProof
);

export default router;
