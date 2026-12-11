import { Router } from 'express';
import { getDonationTracking } from '../controllers/donationController';
import { optionalAuth } from '../middleware/auth';
import { trackingRateLimiter } from '../middleware/rateLimit';
import { validate } from '../middleware/validate';
import { donationIdParamsSchema } from '../validators/donation.validator';

const router = Router();

router.get(
  '/:donationId',
  trackingRateLimiter,
  optionalAuth,
  validate({ params: donationIdParamsSchema }),
  getDonationTracking
);

export default router;
