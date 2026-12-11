import { Request, Response } from 'express';
import { UnauthorizedError } from '../lib/errors';
import { donationService } from '../services/donationService';
import type {
  AttachDonationProofInput,
  CreateDonationInput,
} from '../validators/donation.validator';

export async function createDonation(req: Request, res: Response): Promise<void> {
  const input = req.body as CreateDonationInput;
  const result = await donationService.createDonation(input, req.user?.id);
  res.status(201).json(result);
}

export async function getDonationTracking(req: Request, res: Response): Promise<void> {
  const validatedParams = res.locals.validated?.params as { donationId: string } | undefined;
  const donationId = validatedParams?.donationId ?? String(req.params.donationId);
  const tracking = await donationService.getDonationTracking(donationId, req.user);
  res.json(tracking);
}

export async function listMyDonations(req: Request, res: Response): Promise<void> {
  if (!req.user?.id) {
    throw new UnauthorizedError('Authentication required');
  }
  const query = (res.locals.validated?.query as { page: number; limit: number } | undefined) ?? {
    page: 1,
    limit: 10,
  };
  const result = await donationService.getDonorHistory(req.user.id, query.page, query.limit);
  res.json(result);
}

export async function attachDonationProof(req: Request, res: Response): Promise<void> {
  const validatedParams = res.locals.validated?.params as { donationId: string } | undefined;
  const donationId = validatedParams?.donationId ?? String(req.params.donationId);
  const input = req.body as AttachDonationProofInput;
  const result = await donationService.attachProof(donationId, input, req.user);
  res.json(result);
}
