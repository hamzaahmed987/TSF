import { PrismaClient } from '@prisma/client';
import { config } from './config';

const globalForPrisma = globalThis as unknown as {
  prisma?: PrismaClient;
};

export const prisma =
  globalForPrisma.prisma ??
  new PrismaClient({
    log: config.isDev ? ['warn', 'error'] : ['error'],
  });

if (!config.isProd) {
  globalForPrisma.prisma = prisma;
}

export async function checkDatabaseHealth(): Promise<'connected' | 'disconnected' | 'unconfigured'> {
  if (!config.databaseUrl) {
    return 'unconfigured';
  }
  try {
    await prisma.$queryRaw`SELECT 1`;
    return 'connected';
  } catch {
    return 'disconnected';
  }
}

export async function disconnectDatabase(): Promise<void> {
  await prisma.$disconnect();
}
