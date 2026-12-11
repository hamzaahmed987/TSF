import dotenv from 'dotenv';

dotenv.config();

const nodeEnv = process.env.NODE_ENV || 'development';
const isProd = nodeEnv === 'production';

const DEV_JWT_FALLBACK = 'tsf-dev-only-jwt-secret-change-before-production-32chars';
const rawJwtSecret = process.env.JWT_SECRET?.trim();

if (isProd && (!rawJwtSecret || rawJwtSecret.length < 32 || rawJwtSecret.includes('change-this'))) {
  throw new Error(
    'FATAL: JWT_SECRET must be set to a strong random string (min 32 characters) in production.'
  );
}

const rawDatabaseUrl = process.env.DATABASE_URL?.trim() || '';
if (isProd && !rawDatabaseUrl) {
  throw new Error('FATAL: DATABASE_URL must be configured in production.');
}

const allowedOrigins = (process.env.FRONTEND_URL || 'http://localhost:3000')
  .split(',')
  .map((origin) => origin.trim())
  .filter(Boolean);

const parsedPort = Number.parseInt(process.env.PORT || '3001', 10);
const parsedSaltRounds = Number.parseInt(process.env.BCRYPT_SALT_ROUNDS || '12', 10);
const parsedMaxUploadMb = Number.parseInt(process.env.MAX_UPLOAD_MB || '5', 10);

export const config = {
  port: Number.isFinite(parsedPort) ? parsedPort : 3001,
  nodeEnv,
  isProd,
  isDev: nodeEnv === 'development',
  isTest: nodeEnv === 'test',
  frontendUrl: allowedOrigins[0] || 'http://localhost:3000',
  allowedOrigins,
  aiServiceUrl: (process.env.AI_SERVICE_URL || 'http://localhost:8000').replace(/\/+$/, ''),
  databaseUrl: rawDatabaseUrl,
  directUrl: process.env.DIRECT_URL?.trim() || '',
  jwtSecret: rawJwtSecret || DEV_JWT_FALLBACK,
  jwtExpiresIn: process.env.JWT_EXPIRES_IN || '7d',
  bcryptSaltRounds: Number.isFinite(parsedSaltRounds) ? parsedSaltRounds : 12,
  uploadDir: process.env.UPLOAD_DIR || './uploads',
  maxUploadMb: Number.isFinite(parsedMaxUploadMb) ? parsedMaxUploadMb : 5,
} as const;
