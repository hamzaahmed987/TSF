import { Request, Response } from 'express';
import { UnauthorizedError } from '../lib/errors';
import { adminService } from '../services/adminService';
import type {
  AdminCreateUserInput,
  AdminMonthlyImpactInput,
  AdminNisabInput,
  AdminReviewApplicationInput,
  AdminUpdateConcernInput,
  AdminUpdateContactInput,
  AdminUpdateDonationInput,
  AdminUpdateSponsorshipInput,
  AdminUpdateUserInput,
  AdminUpdateVolunteerInput,
} from '../validators/admin.validator';

function getPageLimit(req: Request): { page: number; limit: number } {
  const page = Math.max(1, Number.parseInt(String(req.query.page ?? '1'), 10) || 1);
  const limit = Math.min(100, Math.max(1, Number.parseInt(String(req.query.limit ?? '25'), 10) || 25));
  return { page, limit };
}

export async function getOverview(_req: Request, res: Response): Promise<void> {
  res.json(await adminService.getOverview());
}

export async function listDonations(req: Request, res: Response): Promise<void> {
  const { page, limit } = getPageLimit(req);
  const status = typeof req.query.status === 'string' && req.query.status ? req.query.status : undefined;
  const fundType =
    typeof req.query.fundType === 'string' && req.query.fundType ? req.query.fundType : undefined;
  const search = typeof req.query.search === 'string' && req.query.search ? req.query.search : undefined;
  res.json(await adminService.listDonations(page, limit, status, fundType, search));
}

export async function updateDonationStatus(req: Request, res: Response): Promise<void> {
  if (!req.user?.id) throw new UnauthorizedError();
  const result = await adminService.updateDonationStatus(
    String(req.params.donationId),
    req.body as AdminUpdateDonationInput,
    req.user.id
  );
  res.json(result);
}

export async function listSponsorships(req: Request, res: Response): Promise<void> {
  const { page, limit } = getPageLimit(req);
  res.json(await adminService.listSponsorships(page, limit));
}

export async function updateSponsorship(req: Request, res: Response): Promise<void> {
  const result = await adminService.updateSponsorship(
    String(req.params.sponsorshipId),
    req.body as AdminUpdateSponsorshipInput
  );
  res.json(result);
}

export async function listApplications(req: Request, res: Response): Promise<void> {
  const { page, limit } = getPageLimit(req);
  res.json(await adminService.listApplications(page, limit));
}

export async function reviewApplication(req: Request, res: Response): Promise<void> {
  if (!req.user?.id) throw new UnauthorizedError();
  const result = await adminService.reviewApplication(
    String(req.params.applicationId),
    req.body as AdminReviewApplicationInput,
    req.user.id
  );
  res.json(result);
}

export async function listConcerns(req: Request, res: Response): Promise<void> {
  const { page, limit } = getPageLimit(req);
  res.json(await adminService.listConcerns(page, limit));
}

export async function updateConcern(req: Request, res: Response): Promise<void> {
  const result = await adminService.updateConcern(
    String(req.params.referenceId),
    req.body as AdminUpdateConcernInput
  );
  res.json(result);
}

export async function listContacts(req: Request, res: Response): Promise<void> {
  const { page, limit } = getPageLimit(req);
  res.json(await adminService.listContacts(page, limit));
}

export async function updateContact(req: Request, res: Response): Promise<void> {
  const result = await adminService.updateContact(
    String(req.params.referenceId),
    req.body as AdminUpdateContactInput
  );
  res.json(result);
}

export async function listVolunteers(req: Request, res: Response): Promise<void> {
  const { page, limit } = getPageLimit(req);
  res.json(await adminService.listVolunteers(page, limit));
}

export async function updateVolunteer(req: Request, res: Response): Promise<void> {
  const result = await adminService.updateVolunteer(
    String(req.params.volunteerId),
    req.body as AdminUpdateVolunteerInput
  );
  res.json(result);
}

export async function listNewsletter(req: Request, res: Response): Promise<void> {
  const { page, limit } = getPageLimit(req);
  res.json(await adminService.listNewsletter(page, limit));
}

export async function listUsers(_req: Request, res: Response): Promise<void> {
  res.json(await adminService.listUsers());
}

export async function createUser(req: Request, res: Response): Promise<void> {
  res.status(201).json(await adminService.createUser(req.body as AdminCreateUserInput));
}

export async function updateUser(req: Request, res: Response): Promise<void> {
  if (!req.user?.id) throw new UnauthorizedError();
  res.json(
    await adminService.updateUser(
      String(req.params.userId),
      req.body as AdminUpdateUserInput,
      req.user.id
    )
  );
}

export async function upsertMonthlyImpact(req: Request, res: Response): Promise<void> {
  res.json(await adminService.upsertMonthlyImpact(req.body as AdminMonthlyImpactInput));
}

export async function upsertNisabRate(req: Request, res: Response): Promise<void> {
  if (!req.user?.id) throw new UnauthorizedError();
  res.json(await adminService.upsertNisabRate(req.body as AdminNisabInput, req.user.id));
}
