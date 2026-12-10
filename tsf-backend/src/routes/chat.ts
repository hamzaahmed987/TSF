import { Router } from 'express';
import { chat, getConversation } from '@/controllers/chatController';
import { authenticateToken } from '@/middleware/auth';

const router = Router();

router.post('/', authenticateToken, chat);
router.get('/:id', authenticateToken, getConversation);

export default router;
