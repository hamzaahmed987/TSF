import { Request, Response } from 'express';
import bcrypt from 'bcryptjs';
import jwt, { SignOptions } from 'jsonwebtoken';
import { logger } from '@/lib/logger';
import { JWT_SECRET, JWT_EXPIRES_IN, BCRYPT_SALT_ROUNDS } from '@/lib/config';

// In-memory user store (replace with database in production)
interface User {
  id: string;
  email: string;
  passwordHash: string;
  role: string;
  createdAt: Date;
}

const users: Map<string, User> = new Map();
const emailIndex: Map<string, string> = new Map();

const signOptions: SignOptions = { expiresIn: JWT_EXPIRES_IN as SignOptions['expiresIn'] };

export const register = async (req: Request, res: Response): Promise<void> => {
  try {
    const { email, password, role = 'donor' } = req.body;

    if (!email || !password) {
      res.status(400).json({ error: 'Email and password are required' });
      return;
    }

    if (emailIndex.has(email)) {
      res.status(409).json({ error: 'Email already registered' });
      return;
    }

    const passwordHash = await bcrypt.hash(password, BCRYPT_SALT_ROUNDS);
    const id = `user_${Date.now()}`;
    const user: User = {
      id,
      email,
      passwordHash,
      role,
      createdAt: new Date(),
    };

    users.set(id, user);
    emailIndex.set(email, id);

    logger.info(`User registered: ${email}`);

    const token = jwt.sign({ id, email, role }, JWT_SECRET, signOptions);

    res.status(201).json({
      message: 'User registered successfully',
      token,
      user: { id, email, role },
    });
  } catch (error) {
    logger.error('Registration error', error);
    res.status(500).json({ error: 'Registration failed' });
  }
};

export const login = async (req: Request, res: Response): Promise<void> => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      res.status(400).json({ error: 'Email and password are required' });
      return;
    }

    const userId = emailIndex.get(email);
    if (!userId) {
      res.status(401).json({ error: 'Invalid credentials' });
      return;
    }

    const user = users.get(userId);
    if (!user) {
      res.status(401).json({ error: 'Invalid credentials' });
      return;
    }

    const isValid = await bcrypt.compare(password, user.passwordHash);
    if (!isValid) {
      res.status(401).json({ error: 'Invalid credentials' });
      return;
    }

    const token = jwt.sign(
      { id: user.id, email: user.email, role: user.role },
      JWT_SECRET,
      signOptions
    );

    logger.info(`User logged in: ${email}`);

    res.json({
      message: 'Login successful',
      token,
      user: { id: user.id, email: user.email, role: user.role },
    });
  } catch (error) {
    logger.error('Login error', error);
    res.status(500).json({ error: 'Login failed' });
  }
};

export const me = (req: Request, res: Response): void => {
  const userId = (req as any).user?.id;
  const user = users.get(userId);
  if (!user) {
    res.status(404).json({ error: 'User not found' });
    return;
  }
  res.json({ user: { id: user.id, email: user.email, role: user.role } });
};
