import { Request, Response } from 'express';
import { UnauthorizedError } from '../lib/errors';
import { authService } from '../services/authService';
import type {
  BootstrapAdminInput,
  ChangePasswordInput,
  LoginInput,
  RegisterInput,
} from '../validators/auth.validator';

export async function register(req: Request, res: Response): Promise<void> {
  const input = req.body as RegisterInput;
  const result = await authService.register(input);
  res.status(201).json(result);
}

export async function login(req: Request, res: Response): Promise<void> {
  const input = req.body as LoginInput;
  const result = await authService.login(input);
  res.json(result);
}

export async function me(req: Request, res: Response): Promise<void> {
  if (!req.user?.id) {
    throw new UnauthorizedError('Authentication required');
  }
  const user = await authService.getCurrentUser(req.user.id);
  res.json({ user });
}

export async function logout(_req: Request, res: Response): Promise<void> {
  res.clearCookie('tsf_token');
  res.status(204).send();
}

export async function setupStatus(_req: Request, res: Response): Promise<void> {
  const status = await authService.getSetupStatus();
  res.json(status);
}

export async function bootstrapAdmin(req: Request, res: Response): Promise<void> {
  const result = await authService.bootstrapFirstAdmin(req.body as BootstrapAdminInput);
  res.status(201).json(result);
}

export async function changePassword(req: Request, res: Response): Promise<void> {
  if (!req.user?.id) {
    throw new UnauthorizedError('Authentication required');
  }
  const result = await authService.changePassword(req.user.id, req.body as ChangePasswordInput);
  res.json(result);
}
