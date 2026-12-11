import { Router } from 'express';
import { checkDatabaseHealth } from '../lib/prisma';
import adminRoutes from './admin';
import authRoutes from './auth';
import chatRoutes from './chat';
import communityRoutes from './community';
import donationRoutes from './donations';
import publicRoutes from './public';
import sponsorshipRoutes from './sponsorships';
import trackRoutes from './track';
import zakatRoutes from './zakat';

const router = Router();

router.get('/health', async (_req, res) => {
  const db = await checkDatabaseHealth();
  res.json({
    status: 'ok',
    service: 'tsf-backend',
    db,
    timestamp: new Date().toISOString(),
  });
});

router.use('/auth', authRoutes);
router.use('/chat', chatRoutes);
router.use('/donations', donationRoutes);
router.use('/track', trackRoutes);
router.use('/sponsorships', sponsorshipRoutes);
router.use('/zakat', zakatRoutes);
router.use('/admin', adminRoutes);

// Community intake routes (/contact, /concerns, /newsletter, /volunteers, /applications)
router.use('/', communityRoutes);
// Public read-only routes (/programmes, /campaigns, /impact/*, /transparency/summary, /stories, /faq)
router.use('/', publicRoutes);

export default router;
