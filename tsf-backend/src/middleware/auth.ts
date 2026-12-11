import { Request, Response, NextFunction, RequestHandler } from 'express';
import jwt from 'jsonwebtoken';
import { config } from '../lib/config';
import { ForbiddenError, UnauthorizedError } from '../lib/errors';
import type { AuthUser, UserRole } from '../types/user';

const VALID_ROLES = new Set<UserRole>(['donor', 'volunteer', 'staff', 'admin']);

function extractToken(req: Request): string | null {
  const authHeader = req.headers.authorization;
  if (authHeader && authHeader.startsWith('Bearer ')) {
    const token = authHeader.slice(7).trim();
    if (token) return token;
  }

  const cookieToken = req.cookies?.tsf_token;
  if (typeof cookieToken === 'string' && cookieToken.trim()) {
    return cookieToken.trim();
  }

  return null;
}

function verifyToken(token: string): AuthUser | null {
  try {
    const decoded = jwt.verify(token, config.jwtSecret);
    if (typeof decoded !== 'object' || decoded === null) return null;

    const { id, email, role } = decoded as Partial<AuthUser>;
    if (
      typeof id !== 'string' ||
      typeof email !== 'string' ||
      typeof role !== 'string' ||
      !VALID_ROLES.has(role as UserRole)
    ) {
      return null;
    }

    return { id, email, role: role as UserRole };
  } catch {
    return null;
  }
}

/** Strict JWT authentication middleware */
export function authenticate(req: Request, _res: Response, next: NextFunction): void {
  const token = extractToken(req);
  if (!token) {
    return next(new UnauthorizedError('Authentication required'));
  }

  const user = verifyToken(token);
  if (!user) {
    return next(new UnauthorizedError('Invalid or expired token'));
  }

  req.user = user;
  next();
}

/** Attaches req.user when a valid token is present; silently continues as guest otherwise */
export function optionalAuth(req: Request, _res: Response, next: NextFunction): void {
  const token = extractToken(req);
  if (token) {
    const user = verifyToken(token);
    if (user) {
      req.user = user;
    }
  }
  next();
}

/** Role-based access control guard (must be used after authenticate) */
export function requireRole(...allowedRoles: UserRole[]): RequestHandler {
  return (req: Request, _res: Response, next: NextFunction): void => {
    if (!req.user) {
      return next(new UnauthorizedError('Authentication required'));
    }

    if (!allowedRoles.includes(req.user.role)) {
      return next(new ForbiddenError('You do not have permission to perform this action'));
    }

    next();
  };
}
