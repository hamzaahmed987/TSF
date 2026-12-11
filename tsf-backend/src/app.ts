import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import morgan from 'morgan';
import cookieParser from 'cookie-parser';
import { config } from './lib/config';
import { ForbiddenError } from './lib/errors';
import { checkDatabaseHealth } from './lib/prisma';
import { generalRateLimiter } from './middleware/rateLimit';
import { errorHandler, notFoundHandler } from './middleware/error';
import apiRoutes from './routes';

export function createApp() {
  const app = express();

  app.set('trust proxy', 1);

  app.use(helmet());
  app.use(
    cors({
      origin: (origin, callback) => {
        // Allow server-to-server / curl / same-origin requests with no Origin header
        if (!origin) return callback(null, true);
        if (config.allowedOrigins.includes(origin)) {
          return callback(null, true);
        }
        return callback(new ForbiddenError(`Origin ${origin} not allowed by CORS`));
      },
      credentials: true,
    })
  );

  if (!config.isTest) {
    app.use(morgan(config.isProd ? 'combined' : 'dev'));
  }

  app.use(express.json({ limit: '1mb' }));
  app.use(express.urlencoded({ extended: true, limit: '1mb' }));
  app.use(cookieParser());
  app.use(generalRateLimiter);

  // Silence browser favicon 404s on API root
  app.get('/favicon.ico', (_req, res) => {
    res.status(204).end();
  });

  // Friendly API index at root
  app.get('/', (_req, res) => {
    res.json({
      service: 'Tarannum Saeed Foundation — Backend API',
      status: 'ok',
      health: '/api/health',
      endpoints: [
        '/api/health',
        '/api/programmes',
        '/api/campaigns',
        '/api/impact/monthly',
        '/api/transparency/summary',
        '/api/zakat/nisab',
        '/api/donations',
        '/api/track/:donationId',
        '/api/sponsorships',
        '/api/contact',
        '/api/concerns',
        '/api/newsletter',
      ],
    });
  });

  // Root health check (kept in addition to /api/health)
  app.get('/health', async (_req, res) => {
    const db = await checkDatabaseHealth();
    res.json({
      status: 'ok',
      service: 'tsf-backend',
      db,
      timestamp: new Date().toISOString(),
    });
  });

  app.use('/api', apiRoutes);

  app.use(notFoundHandler);
  app.use(errorHandler);

  return app;
}

export const app = createApp();
export default app;
