import { Router } from 'express';
import {
  bootstrapAdmin,
  changePassword,
  login,
  logout,
  me,
  register,
  setupStatus,
} from '../controllers/authController';
import { authenticate } from '../middleware/auth';
import { authRateLimiter } from '../middleware/rateLimit';
import { validate } from '../middleware/validate';
import {
  bootstrapAdminSchema,
  changePasswordSchema,
  loginSchema,
  registerSchema,
} from '../validators/auth.validator';

const router = Router();

router.get('/setup-status', setupStatus);
router.post(
  '/bootstrap-admin',
  authRateLimiter,
  validate({ body: bootstrapAdminSchema }),
  bootstrapAdmin
);
router.post('/register', authRateLimiter, validate({ body: registerSchema }), register);
router.post('/login', authRateLimiter, validate({ body: loginSchema }), login);
router.get('/me', authenticate, me);
router.patch(
  '/password',
  authenticate,
  authRateLimiter,
  validate({ body: changePasswordSchema }),
  changePassword
);
router.post('/logout', logout);

export default router;
