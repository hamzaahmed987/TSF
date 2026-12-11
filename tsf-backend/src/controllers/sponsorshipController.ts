import { Request, Response } from 'express';
import { UnauthorizedError } from '../lib/errors';
import { sponsorshipService } from '../services/sponsorshipService';
import type {
  CreateSponsorshipInput,
  UpdateSponsorshipActionInput,
} from '../validators/sponsorship.validator';

export async function createSponsorship(req: Request, res: Response): Promise<void> {
  const input = req.body as CreateSponsorshipInput;
  const result = await sponsorshipService.createSponsorship(input, req.user?.id);
  res.status(201).json(result);
}

export async function getSponsorship(req: Request, res: Response): Promise<void> {
  const validatedParams = res.locals.validated?.params as { sponsorshipId: string } | undefined;
  const sponsorshipId = validatedParams?.sponsorshipId ?? String(req.params.sponsorshipId);
  const result = await sponsorshipService.getSponsorship(sponsorshipId, req.user);
  res.json(result);
}

export async function listMySponsorships(req: Request, res: Response): Promise<void> {
  if (!req.user?.id) {
    throw new UnauthorizedError('Authentication required');
  }
  const query = (res.locals.validated?.query as { page: number; limit: number } | undefined) ?? {
    page: 1,
    limit: 10,
  };
  const result = await sponsorshipService.getDonorSponsorships(req.user.id, query.page, query.limit);
  res.json(result);
}

export async function updateSponsorshipStatus(req: Request, res: Response): Promise<void> {
  if (!req.user) {
    throw new UnauthorizedError('Authentication required');
  }
  const validatedParams = res.locals.validated?.params as { sponsorshipId: string } | undefined;
  const sponsorshipId = validatedParams?.sponsorshipId ?? String(req.params.sponsorshipId);
  const input = req.body as UpdateSponsorshipActionInput;
  const result = await sponsorshipService.updateStatus(sponsorshipId, input, req.user);
  res.json(result);
}
