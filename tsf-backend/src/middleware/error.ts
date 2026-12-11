import { Request, Response, NextFunction } from 'express';
import { ZodError } from 'zod';
import { AppError, ErrorDetails, NotFoundError } from '../lib/errors';
import { logger } from '../lib/logger';
import { config } from '../lib/config';

export function formatZodIssues(error: ZodError): ErrorDetails {
  const details: ErrorDetails = {};
  for (const issue of error.issues) {
    const key = issue.path.length > 0 ? issue.path.join('.') : '_root';
    if (!details[key]) {
      details[key] = [];
    }
    details[key].push(issue.message);
  }
  return details;
}

export function notFoundHandler(req: Request, _res: Response, next: NextFunction): void {
  next(new NotFoundError(`Route ${req.method} ${req.originalUrl} not found`));
}

export function errorHandler(
  err: unknown,
  req: Request,
  res: Response,
  _next: NextFunction
): void {
  // Known operational AppError
  if (err instanceof AppError) {
    if (err.statusCode >= 500) {
      logger.error('Operational server error', {
        code: err.code,
        statusCode: err.statusCode,
        path: req.originalUrl,
        method: req.method,
        message: err.message,
      });
    }

    res.status(err.statusCode).json({
      error: {
        code: err.code,
        message: err.message,
        ...(err.details ? { details: err.details } : {}),
      },
    });
    return;
  }

  // Raw ZodError thrown directly from a service/controller
  if (err instanceof ZodError) {
    res.status(400).json({
      error: {
        code: 'VALIDATION_ERROR',
        message: 'Validation failed',
        details: formatZodIssues(err),
      },
    });
    return;
  }

  // Malformed JSON body from express.json()
  if (
    err instanceof SyntaxError &&
    typeof (err as SyntaxError & { status?: number }).status === 'number' &&
    (err as SyntaxError & { status?: number }).status === 400 &&
    'body' in err
  ) {
    res.status(400).json({
      error: {
        code: 'BAD_REQUEST',
        message: 'Invalid JSON payload',
      },
    });
    return;
  }

  // Unknown unexpected error — never leak internals in production
  const errorMessage = err instanceof Error ? err.message : 'Unknown error';
  const errorStack = err instanceof Error ? err.stack : undefined;

  logger.error('Unhandled error', {
    path: req.originalUrl,
    method: req.method,
    message: errorMessage,
    ...(config.isDev && errorStack ? { stack: errorStack } : {}),
  });

  res.status(500).json({
    error: {
      code: 'INTERNAL_ERROR',
      message: config.isProd ? 'Internal server error' : errorMessage,
    },
  });
}
