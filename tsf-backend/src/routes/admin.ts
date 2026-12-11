import { Router } from 'express';
import {
  createUser,
  getOverview,
  listApplications,
  listConcerns,
  listContacts,
  listDonations,
  listNewsletter,
  listSponsorships,
  listUsers,
  listVolunteers,
  reviewApplication,
  updateConcern,
  updateContact,
  updateDonationStatus,
  updateSponsorship,
  updateUser,
  updateVolunteer,
  upsertMonthlyImpact,
  upsertNisabRate,
} from '../controllers/adminController';
import { authenticate, requireRole } from '../middleware/auth';
import { validate } from '../middleware/validate';
import {
  adminCreateUserSchema,
  adminMonthlyImpactSchema,
  adminNisabSchema,
  adminReviewApplicationSchema,
  adminUpdateConcernSchema,
  adminUpdateContactSchema,
  adminUpdateDonationSchema,
  adminUpdateSponsorshipSchema,
  adminUpdateUserSchema,
  adminUpdateVolunteerSchema,
} from '../validators/admin.validator';

const router = Router();

// All dashboard endpoints require valid JWT + ADMIN or STAFF role
router.use(authenticate, requireRole('admin', 'staff'));

router.get('/overview', getOverview);

router.get('/donations', listDonations);
router.patch(
  '/donations/:donationId/status',
  validate({ body: adminUpdateDonationSchema }),
  updateDonationStatus
);

router.get('/sponsorships', listSponsorships);
router.patch(
  '/sponsorships/:sponsorshipId',
  validate({ body: adminUpdateSponsorshipSchema }),
  updateSponsorship
);

router.get('/applications', listApplications);
router.patch(
  '/applications/:applicationId',
  validate({ body: adminReviewApplicationSchema }),
  reviewApplication
);

router.get('/concerns', listConcerns);
router.patch(
  '/concerns/:referenceId',
  validate({ body: adminUpdateConcernSchema }),
  updateConcern
);

router.get('/contacts', listContacts);
router.patch(
  '/contacts/:referenceId',
  validate({ body: adminUpdateContactSchema }),
  updateContact
);

router.get('/volunteers', listVolunteers);
router.patch(
  '/volunteers/:volunteerId',
  validate({ body: adminUpdateVolunteerSchema }),
  updateVolunteer
);

router.get('/newsletter', listNewsletter);

// Strictly ADMIN-only: Team/Role Access Management + Ledger & Nisab Publishing
router.get('/users', requireRole('admin'), listUsers);
router.post(
  '/users',
  requireRole('admin'),
  validate({ body: adminCreateUserSchema }),
  createUser
);
router.patch(
  '/users/:userId',
  requireRole('admin'),
  validate({ body: adminUpdateUserSchema }),
  updateUser
);

router.post(
  '/impact/monthly',
  requireRole('admin'),
  validate({ body: adminMonthlyImpactSchema }),
  upsertMonthlyImpact
);

router.put(
  '/zakat/nisab',
  requireRole('admin'),
  validate({ body: adminNisabSchema }),
  upsertNisabRate
);

export default router;
