import { Router } from 'express';
import {
  getCampaign,
  getCampaigns,
  getFaqs,
  getImpactStats,
  getMonthlyImpact,
  getProgramme,
  getProgrammes,
  getStories,
  getStory,
  getTransparencySummary,
} from '../controllers/publicController';

const router = Router();

router.get('/programmes', getProgrammes);
router.get('/programmes/:id', getProgramme);

router.get('/campaigns', getCampaigns);
router.get('/campaigns/:slug', getCampaign);

router.get('/impact/stats', getImpactStats);
router.get('/impact/monthly', getMonthlyImpact);

router.get('/transparency/summary', getTransparencySummary);

router.get('/stories', getStories);
router.get('/stories/:slug', getStory);

router.get('/faq', getFaqs);

export default router;
