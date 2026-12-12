import { Router } from 'express';
import { sendMessage, getConversation } from '../controllers/chatController';
import { optionalAuth } from '../middleware/auth';
import { validate } from '../middleware/validate';
import {
  chatConversationParamsSchema,
  chatMessageSchema,
} from '../validators/chat.validator';

const router = Router();

router.post('/', optionalAuth, validate({ body: chatMessageSchema }), sendMessage);
router.get(
  '/:id',
  optionalAuth,
  validate({ params: chatConversationParamsSchema }),
  getConversation
);

export default router;
