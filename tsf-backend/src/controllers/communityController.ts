import { Request, Response } from 'express';
import { communityService } from '../services/communityService';
import { zakatService } from '../services/zakatService';
import type {
  AccountabilityConcernInput,
  ApplicationFormInput,
  ContactFormInput,
  NewsletterInput,
  VolunteerFormInput,
  ZakatAssetsInput,
} from '../validators/community.validator';

export async function submitContact(req: Request, res: Response): Promise<void> {
  const result = await communityService.submitContact(req.body as ContactFormInput);
  res.status(201).json(result);
}

export async function submitConcern(req: Request, res: Response): Promise<void> {
  const result = await communityService.submitConcern(req.body as AccountabilityConcernInput);
  res.status(201).json(result);
}

export async function subscribeNewsletter(req: Request, res: Response): Promise<void> {
  const result = await communityService.subscribeNewsletter(req.body as NewsletterInput);
  res.status(result.alreadySubscribed ? 200 : 201).json(result);
}

export async function submitVolunteer(req: Request, res: Response): Promise<void> {
  const result = await communityService.submitVolunteer(req.body as VolunteerFormInput);
  res.status(201).json(result);
}

export async function submitApplication(req: Request, res: Response): Promise<void> {
  const result = await communityService.submitApplication(req.body as ApplicationFormInput);
  res.status(201).json(result);
}

export async function getApplication(req: Request, res: Response): Promise<void> {
  const validatedParams = res.locals.validated?.params as { applicationId: string } | undefined;
  const applicationId = validatedParams?.applicationId ?? String(req.params.applicationId);
  const result = await communityService.getApplication(applicationId, req.user);
  res.json(result);
}

export async function getNisab(_req: Request, res: Response): Promise<void> {
  const nisab = await zakatService.getLatestNisab();
  res.json(nisab);
}

export async function calculateZakat(req: Request, res: Response): Promise<void> {
  const result = await zakatService.calculateZakat(req.body as ZakatAssetsInput);
  res.json(result);
}
