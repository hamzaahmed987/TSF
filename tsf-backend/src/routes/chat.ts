import { Router } from 'express';
import { sendMessage, getConversation } from '../controllers/chatController';
import { authenticate } from '../middleware/auth';
import { validate } from '../middleware/validate';
import {
  chatConversationParamsSchema,
  chatMessageSchema,
} from '../validators/chat.validator';

const router = Router();

router.post('/', authenticate, validate({ body: chatMessageSchema }), sendMessage);
router.get(
  '/:id',
  authenticate,
  validate({ params: chatConversationParamsSchema }),
  getConversation
);

export default router;
