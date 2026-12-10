import { Request, Response } from 'express';
import { AI_SERVICE_URL } from '@/lib/config';
import { logger } from '@/lib/logger';

export const chat = async (req: Request, res: Response): Promise<void> => {
  try {
    const { message, conversationId } = req.body;
    const userId = (req as any).user?.id;

    if (!message) {
      res.status(400).json({ error: 'Message is required' });
      return;
    }

    logger.info(`Chat request from user ${userId}: ${message.substring(0, 50)}...`);

    // Forward to AI service
    const response = await fetch(`${AI_SERVICE_URL}/chat`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        message,
        conversationId,
        userId,
      }),
    });

    if (!response.ok) {
      const errorText = await response.text();
      logger.error(`AI service error: ${response.status} ${errorText}`);
      res.status(502).json({ error: 'AI service unavailable' });
      return;
    }

    const data = await response.json();
    res.json(data);
  } catch (error) {
    logger.error('Chat error', error);
    res.status(500).json({ error: 'Chat failed' });
  }
};

export const getConversation = async (
  req: Request,
  res: Response
): Promise<void> => {
  try {
    const { id } = req.params;
    const userId = (req as any).user?.id;

    const response = await fetch(
      `${AI_SERVICE_URL}/conversations/${id}?userId=${userId}`
    );

    if (!response.ok) {
      res.status(404).json({ error: 'Conversation not found' });
      return;
    }

    const data = await response.json();
    res.json(data);
  } catch (error) {
    logger.error('Get conversation error', error);
    res.status(500).json({ error: 'Failed to get conversation' });
  }
};
