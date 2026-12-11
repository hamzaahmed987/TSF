import { Request, Response, NextFunction, RequestHandler } from 'express';
import { z } from 'zod';
import { ValidationError } from '../lib/errors';
import { formatZodIssues } from './error';

export interface ValidateSchemas {
  body?: z.ZodType;
  query?: z.ZodType;
  params?: z.ZodType;
}

/**
 * Validates req.body, req.query, and/or req.params against Zod v4 schemas.
 * Stores validated copies in res.locals.validated (safe under Express 5 read-only req.query).
 */
export function validate(schemas: ValidateSchemas): RequestHandler {
  return (req: Request, res: Response, next: NextFunction): void => {
    const validated: {
      body?: unknown;
      query?: unknown;
      params?: unknown;
    } = {};

    if (schemas.body) {
      const result = schemas.body.safeParse(req.body);
      if (!result.success) {
        return next(new ValidationError('Please check the highlighted fields.', formatZodIssues(result.error)));
      }
      req.body = result.data;
      validated.body = result.data;
    }

    if (schemas.params) {
      const result = schemas.params.safeParse(req.params);
      if (!result.success) {
        return next(new ValidationError('Invalid URL parameters.', formatZodIssues(result.error)));
      }
      validated.params = result.data;
    }

    if (schemas.query) {
      const result = schemas.query.safeParse(req.query);
      if (!result.success) {
        return next(new ValidationError('Invalid query parameters.', formatZodIssues(result.error)));
      }
      validated.query = result.data;
    }

    res.locals.validated = validated;
    next();
  };
}
