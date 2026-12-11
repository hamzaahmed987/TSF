import { Request, Response } from 'express';
import { publicService } from '../services/publicService';

function parseOptionalBool(val: unknown): boolean | undefined {
  if (val === 'true' || val === true) return true;
  if (val === 'false' || val === false) return false;
  return undefined;
}

function parsePositiveInt(val: unknown, fallback: number, max = 100): number {
  const num = Number.parseInt(String(val ?? ''), 10);
  if (!Number.isFinite(num) || num < 1) return fallback;
  return Math.min(num, max);
}

export async function getProgrammes(_req: Request, res: Response): Promise<void> {
  const result = await publicService.getProgrammes();
  res.json(result);
}

export async function getProgramme(req: Request, res: Response): Promise<void> {
  const result = await publicService.getProgramme(String(req.params.id));
  res.json(result);
}

export async function getCampaigns(req: Request, res: Response): Promise<void> {
  const result = await publicService.getCampaigns({
    page: parsePositiveInt(req.query.page, 1, 1000),
    limit: parsePositiveInt(req.query.limit, 10, 50),
    active: parseOptionalBool(req.query.active),
    featured: parseOptionalBool(req.query.featured),
  });
  res.json(result);
}

export async function getCampaign(req: Request, res: Response): Promise<void> {
  const result = await publicService.getCampaign(String(req.params.slug));
  res.json(result);
}

export async function getImpactStats(_req: Request, res: Response): Promise<void> {
  const result = await publicService.getImpactStats();
  res.json(result);
}

export async function getMonthlyImpact(_req: Request, res: Response): Promise<void> {
  const result = await publicService.getMonthlyImpact();
  res.json(result);
}

export async function getTransparencySummary(_req: Request, res: Response): Promise<void> {
  const result = await publicService.getTransparencySummary();
  res.json(result);
}

export async function getStories(req: Request, res: Response): Promise<void> {
  const result = await publicService.getStories({
    page: parsePositiveInt(req.query.page, 1, 1000),
    limit: parsePositiveInt(req.query.limit, 10, 50),
    programmeId: typeof req.query.programmeId === 'string' ? req.query.programmeId : undefined,
    featured: parseOptionalBool(req.query.featured),
  });
  res.json(result);
}

export async function getStory(req: Request, res: Response): Promise<void> {
  const result = await publicService.getStory(String(req.params.slug));
  res.json(result);
}

export async function getFaqs(req: Request, res: Response): Promise<void> {
  const category = typeof req.query.category === 'string' ? req.query.category : undefined;
  const result = await publicService.getFaqs(category);
  res.json(result);
}
