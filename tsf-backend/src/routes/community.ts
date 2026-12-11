import { Router } from 'express';
import {
  getApplication,
  submitApplication,
  submitConcern,
  submitContact,
  submitVolunteer,
  subscribeNewsletter,
} from '../controllers/communityController';
import { optionalAuth } from '../middleware/auth';
import { publicFormRateLimiter, trackingRateLimiter } from '../middleware/rateLimit';
import { validate } from '../middleware/validate';
import {
  accountabilityConcernSchema,
  applicationFormSchema,
  applicationIdParamsSchema,
  contactFormSchema,
  newsletterSchema,
  volunteerFormSchema,
} from '../validators/community.validator';

const router = Router();

router.post('/contact', publicFormRateLimiter, validate({ body: contactFormSchema }), submitContact);
router.post('/concerns', publicFormRateLimiter, validate({ body: accountabilityConcernSchema }), submitConcern);
router.post('/newsletter', publicFormRateLimiter, validate({ body: newsletterSchema }), subscribeNewsletter);
router.post('/volunteers', publicFormRateLimiter, validate({ body: volunteerFormSchema }), submitVolunteer);

router.post(
  '/applications',
  publicFormRateLimiter,
  validate({ body: applicationFormSchema }),
  submitApplication
);
router.get(
  '/applications/:applicationId',
  trackingRateLimiter,
  optionalAuth,
  validate({ params: applicationIdParamsSchema }),
  getApplication
);

export default router;
