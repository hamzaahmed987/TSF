import { app } from './app';
import { config } from './lib/config';
import { logger } from './lib/logger';
import { disconnectDatabase } from './lib/prisma';

// On Vercel Serverless, export the Express app without calling app.listen()
if (!process.env.VERCEL) {
  const server = app.listen(config.port, () => {
    logger.info('TSF Backend started', {
      port: config.port,
      env: config.nodeEnv,
      allowedOrigins: config.allowedOrigins,
    });
  });

  function shutdown(signal: string): void {
    logger.info('Graceful shutdown initiated', { signal });
    server.close(async () => {
      try {
        await disconnectDatabase();
        logger.info('Database disconnected and HTTP server closed');
        process.exit(0);
      } catch (error) {
        logger.error('Error disconnecting database during shutdown', {
          reason: error instanceof Error ? error.message : 'Unknown error',
        });
        process.exit(1);
      }
    });

    setTimeout(() => {
      logger.error('Forced shutdown after timeout');
      process.exit(1);
    }, 10_000).unref();
  }

  process.on('SIGINT', () => shutdown('SIGINT'));
  process.on('SIGTERM', () => shutdown('SIGTERM'));
}

export default app;
