import { Router } from 'express';
import { calculateZakat, getNisab } from '../controllers/communityController';
import { validate } from '../middleware/validate';
import { zakatAssetsSchema } from '../validators/community.validator';

const router = Router();

router.get('/nisab', getNisab);
router.post('/calculate', validate({ body: zakatAssetsSchema }), calculateZakat);

export default router;
