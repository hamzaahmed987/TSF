import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { Prisma, UserRole as PrismaUserRole } from '@prisma/client';
import { config } from '../lib/config';
import { ConflictError, ForbiddenError, NotFoundError, UnauthorizedError } from '../lib/errors';
import { prisma } from '../lib/prisma';
import type { PublicUser, UserRole } from '../types/user';
import type {
  BootstrapAdminInput,
  ChangePasswordInput,
  LoginInput,
  RegisterInput,
} from '../validators/auth.validator';

function toApiRole(role: PrismaUserRole): UserRole {
  return role.toLowerCase() as UserRole;
}

interface UserRecord {
  id: string;
  email: string;
  name: string;
  phone: string | null;
  role: PrismaUserRole;
  createdAt: Date;
}

function toPublicUser(user: UserRecord): PublicUser {
  return {
    id: user.id,
    email: user.email,
    name: user.name,
    ...(user.phone ? { phone: user.phone } : {}),
    role: toApiRole(user.role),
    createdAt: user.createdAt.toISOString(),
  };
}

function signAccessToken(user: { id: string; email: string; role: PrismaUserRole }): string {
  return jwt.sign(
    { id: user.id, email: user.email, role: toApiRole(user.role) },
    config.jwtSecret,
    { expiresIn: config.jwtExpiresIn as jwt.SignOptions['expiresIn'] }
  );
}

export const authService = {
  async register(input: RegisterInput): Promise<{ user: PublicUser; token: string }> {
    const normalizedEmail = input.email.trim().toLowerCase();
    const passwordHash = await bcrypt.hash(input.password, config.bcryptSaltRounds);
    const fallbackName = normalizedEmail.split('@')[0] || 'Donor';

    try {
      // Security rule: public registration ALWAYS assigns DONOR role
      const newUser = await prisma.user.create({
        data: {
          email: normalizedEmail,
          name: input.name?.trim() || fallbackName,
          phone: input.phone?.trim() || null,
          passwordHash,
          role: PrismaUserRole.DONOR,
        },
        select: {
          id: true,
          email: true,
          name: true,
          phone: true,
          role: true,
          createdAt: true,
        },
      });

      const token = signAccessToken(newUser);
      return { user: toPublicUser(newUser), token };
    } catch (error) {
      if (error instanceof Prisma.PrismaClientKnownRequestError && error.code === 'P2002') {
        throw new ConflictError('An account with this email already exists');
      }
      throw error;
    }
  },

  async login(input: LoginInput): Promise<{ user: PublicUser; token: string }> {
    const normalizedEmail = input.email.trim().toLowerCase();

    const user = await prisma.user.findUnique({
      where: { email: normalizedEmail },
      select: {
        id: true,
        email: true,
        name: true,
        phone: true,
        passwordHash: true,
        role: true,
        isActive: true,
        createdAt: true,
      },
    });

    if (!user || !user.isActive) {
      throw new UnauthorizedError('Invalid email or password');
    }

    const isMatch = await bcrypt.compare(input.password, user.passwordHash);
    if (!isMatch) {
      throw new UnauthorizedError('Invalid email or password');
    }

    const token = signAccessToken(user);
    return { user: toPublicUser(user), token };
  },

  async getCurrentUser(userId: string): Promise<PublicUser> {
    const user = await prisma.user.findUnique({
      where: { id: userId },
      select: {
        id: true,
        email: true,
        name: true,
        phone: true,
        role: true,
        isActive: true,
        createdAt: true,
      },
    });

    if (!user || !user.isActive) {
      throw new NotFoundError('User not found');
    }

    return toPublicUser(user);
  },

  async getSetupStatus(): Promise<{ needsAdminSetup: boolean }> {
    const adminCount = await prisma.user.count({
      where: { role: PrismaUserRole.ADMIN, isActive: true },
    });
    return { needsAdminSetup: adminCount === 0 };
  },

  /**
   * One-time secure first-admin setup. Permanently disabled (403) once any ADMIN exists.
   */
  async bootstrapFirstAdmin(
    input: BootstrapAdminInput
  ): Promise<{ user: PublicUser; token: string }> {
    const existingAdminCount = await prisma.user.count({
      where: { role: PrismaUserRole.ADMIN },
    });
    if (existingAdminCount > 0) {
      throw new ForbiddenError('An administrator account is already configured. Please sign in.');
    }

    const normalizedEmail = input.email.trim().toLowerCase();
    const passwordHash = await bcrypt.hash(input.password, config.bcryptSaltRounds);

    try {
      const admin = await prisma.user.create({
        data: {
          email: normalizedEmail,
          name: input.name.trim(),
          phone: input.phone?.trim() || null,
          passwordHash,
          role: PrismaUserRole.ADMIN,
        },
        select: {
          id: true,
          email: true,
          name: true,
          phone: true,
          role: true,
          createdAt: true,
        },
      });

      const token = signAccessToken(admin);
      return { user: toPublicUser(admin), token };
    } catch (error) {
      if (error instanceof Prisma.PrismaClientKnownRequestError && error.code === 'P2002') {
        throw new ConflictError('An account with this email already exists');
      }
      throw error;
    }
  },

  async changePassword(userId: string, input: ChangePasswordInput): Promise<{ success: true }> {
    const user = await prisma.user.findUnique({
      where: { id: userId },
      select: { id: true, passwordHash: true, isActive: true },
    });

    if (!user || !user.isActive) {
      throw new NotFoundError('User not found');
    }

    const valid = await bcrypt.compare(input.currentPassword, user.passwordHash);
    if (!valid) {
      throw new UnauthorizedError('Current password is incorrect');
    }

    const newHash = await bcrypt.hash(input.newPassword, config.bcryptSaltRounds);
    await prisma.user.update({
      where: { id: user.id },
      data: { passwordHash: newHash },
    });

    return { success: true };
  },
};
