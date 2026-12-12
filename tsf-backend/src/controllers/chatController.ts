import { Request, Response } from 'express';
import { config } from '../lib/config';
import { ServiceUnavailableError, UnauthorizedError } from '../lib/errors';
import { logger } from '../lib/logger';
import type { ChatMessageInput } from '../validators/chat.validator';

const AI_TIMEOUT_MS = 30_000;

export async function sendMessage(req: Request, res: Response): Promise<void> {
  const { message, conversationId } = req.body as ChatMessageInput;

  try {
    const response = await fetch(`${config.aiServiceUrl}/api/chat/simple`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      signal: AbortSignal.timeout(AI_TIMEOUT_MS),
      body: JSON.stringify({
        message,
        conversation_id: conversationId ?? null,
        user_id: req.user?.id ?? "anonymous",
      }),
    });

    if (!response.ok) {
      logger.warn('AI service returned non-OK status', {
        status: response.status,
        endpoint: '/chat',
      });
      throw new ServiceUnavailableError('AI assistant is temporarily unavailable');
    }

    const data = await response.json();
    res.json(data);
  } catch (error) {
    if (error instanceof ServiceUnavailableError) {
      throw error;
    }
    logger.error('Failed to reach AI service', {
      endpoint: '/chat',
      reason: error instanceof Error ? error.message : 'Unknown error',
    });
    throw new ServiceUnavailableError('AI assistant is temporarily unavailable');
  }
}

export async function getConversation(req: Request, res: Response): Promise<void> {
  if (!req.user?.id) {
    throw new UnauthorizedError('Authentication required');
  }

  const validatedParams = res.locals.validated?.params as { id: string } | undefined;
  const id = validatedParams?.id ?? String(req.params.id);

  try {
    const url = new URL(`${config.aiServiceUrl}/api/chat/conversations/${encodeURIComponent(id)}/messages`);
    url.searchParams.set('userId', req.user?.id ?? "anonymous");

    const response = await fetch(url.toString(), {
      signal: AbortSignal.timeout(AI_TIMEOUT_MS),
    });

    if (!response.ok) {
      logger.warn('AI service returned non-OK status', {
        status: response.status,
        endpoint: '/conversations/:id',
      });
      throw new ServiceUnavailableError('Could not retrieve conversation history');
    }

    const data = await response.json();
    res.json(data);
  } catch (error) {
    if (error instanceof ServiceUnavailableError) {
      throw error;
    }
    logger.error('Failed to fetch conversation from AI service', {
      endpoint: '/conversations/:id',
      reason: error instanceof Error ? error.message : 'Unknown error',
    });
    throw new ServiceUnavailableError('AI assistant is temporarily unavailable');
  }
}
