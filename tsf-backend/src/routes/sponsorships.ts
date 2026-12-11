import { Router } from 'express';
import {
  createSponsorship,
  getSponsorship,
  listMySponsorships,
  updateSponsorshipStatus,
} from '../controllers/sponsorshipController';
import { authenticate, optionalAuth } from '../middleware/auth';
import { publicFormRateLimiter, trackingRateLimiter } from '../middleware/rateLimit';
import { validate } from '../middleware/validate';
import { paginationQuerySchema } from '../validators/common.validator';
import {
  createSponsorshipSchema,
  sponsorshipIdParamsSchema,
  updateSponsorshipActionSchema,
} from '../validators/sponsorship.validator';

const router = Router();

router.post(
  '/',
  publicFormRateLimiter,
  optionalAuth,
  validate({ body: createSponsorshipSchema }),
  createSponsorship
);

router.get(
  '/',
  authenticate,
  validate({ query: paginationQuerySchema }),
  listMySponsorships
);

router.get(
  '/:sponsorshipId',
  trackingRateLimiter,
  optionalAuth,
  validate({ params: sponsorshipIdParamsSchema }),
  getSponsorship
);

router.patch(
  '/:sponsorshipId',
  authenticate,
  validate({ params: sponsorshipIdParamsSchema, body: updateSponsorshipActionSchema }),
  updateSponsorshipStatus
);

export default router;
