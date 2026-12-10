import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import morgan from 'morgan';
import cookieParser from 'cookie-parser';
import { errorHandler, asyncHandler } from '@/middleware/error';
import { logger } from '@/lib/logger';
import { PORT, NODE_ENV, FRONTEND_URL } from '@/lib/config';
import authRoutes from '@/routes/auth';
import chatRoutes from '@/routes/chat';

const app = express();

// Security middleware
app.use(helmet());
app.use(cors({
  origin: FRONTEND_URL,
  credentials: true,
}));
app.use(morgan('dev'));
app.use(express.json());
app.use(cookieParser());

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/chat', chatRoutes);

// Health check
app.get('/health', (_req, res) => {
  res.json({ status: 'ok', service: 'tsf-backend', env: NODE_ENV });
});

// 404 handler
app.use((_req, res) => {
  res.status(404).json({ error: 'Not found' });
});

// Error handler (must be last)
app.use(errorHandler);

app.listen(PORT, () => {
  logger.info(`TSF Backend running on port ${PORT} (${NODE_ENV})`);
});

export default app;
