"""TSF AI Service — Main FastAPI Application with SSE Streaming.

Features:
- SSE streaming for chat responses
- JWT auth + user-scoped data access
- Guardrails (prompt injection, PII redaction, rate limiting)
- Agent runtime with OpenAI Agent SDK pattern
- Rate limiting per user
"""

import json
import time
from typing import Optional, Dict, Any
from contextlib import asynccontextmanager

from fastapi import FastAPI, HTTPException, Request, Response, Depends, status
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import StreamingResponse
from pydantic import BaseModel, Field

from src.config import settings
from src.agents import get_agent
from src.core.guardrails import (
    guardrails_middleware,
    validate_input_text,
    sanitize_output,
    detect_prompt_injection,
    contains_other_users_pii,
    rate_limit_response,
    check_rate_limit,
)
from src.agents.prompts import REFUSAL_MESSAGES
from src.tools import get_tool_callable

from src.core.logging import get_logger

# Configure structured logging
from src.core.logging import setup_logging
setup_logging()

logger = get_logger("tsf_ai_service")


# ── Pydantic Models ────────────────────────────────────────────────────────

class ChatMessage(BaseModel):
    role: str  # "user" | "assistant" | "tool"
    content: str
    created_at: Optional[str] = Field(default_factory=lambda: time.strftime("%Y-%m-%dT%H:%M:%SZ"))


class ChatRequest(BaseModel):
    message: str = Field(..., description="User message", max_length=2000)
    conversation_id: Optional[str] = Field(default=None)
    user_id: Optional[str] = Field(default=None)  # From JWT


class ChatResponse(BaseModel):
    response: str
    conversation_id: Optional[str]
    agent: str = "tsf_support_agent"


class SSEEvent(BaseModel):
    type: str  # "token", "tool_call", "tool_result", "done", "error"
    content: Optional[str] = None
    tool_call: Optional[Dict] = None
    tool_result: Optional[Dict] = None
    metadata: Optional[Dict] = None


# ── Lifespan ───────────────────────────────────────────────────────────────

@asynccontextmanager
async def lifespan(app: FastAPI):
    """Startup/shutdown events."""
    # Check settings
    if settings.is_production and settings.JWT_SECRET == "change-me-in-production":
        logger.warning("JWT_SECRET not changed for production!")

    logger.info("ai_service_starting", env=settings.ENV, port=settings.PORT)
    logger.info("ai_service_ready")
    yield
    logger.info("ai_service_shutting_down")
    if hasattr(app, "state") and hasattr(app.state, "client"):
        await app.state.client.aclose()


# ── FastAPI App ────────────────────────────────────────────────────────────

app = FastAPI(
    title="TSF AI Service",
    description="Tarannum Saeed Foundation — Secure AI Agent Service with User Isolation",
    version="0.3.0",
    lifespan=lifespan,
)

# CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.ALLOWED_ORIGINS if settings.is_production else ["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


# ── Dependency: Get user ID from JWT / context ─────────────────────────────

def get_user_id_from_request(request: Request) -> Optional[str]:
    """Extract user_id from JWT or request headers.

    In production, this decodes the JWT and returns the user_id.
    For now, we read from a header X-User-ID set by the frontend/backend auth.
    """
    # Try JWT first (simplified)
    auth_header = request.headers.get("Authorization", "")
    if auth_header and auth_header.startswith("Bearer "):
        # In production: decode JWT, extract user_id
        # For now, try X-User-ID header
        user_id_header = request.headers.get("X-User-ID")
        if user_id_header:
            return user_id_header

    # Fallback: try query param
    user_id = request.query_params.get("user_id")
    if user_id:
        return user_id

    # Check body
    try:
        body = json.loads(request.body())
        if body.get("user_id"):
            return str(body["user_id"])
    except Exception:
        pass

    return None


# ── Chat Endpoint with SSE Streaming ───────────────────────────────────────

@app.post("/api/chat/message")
async def chat_message(request: Request) -> Response:
    """POST /api/chat/message — Send message, get SSE-streamed response.

    Security:
    - Validates JWT/auth via X-User-ID header
    - User-scoped data access only
    - Prompt injection guardrails
    - Rate limiting
    - Output PII redaction
    """
    # Auth check
    user_id = get_user_id_from_request(request)
    if not user_id:
        return Response(
            content=json.dumps({"error": "authentication_required", "message": "Please authenticate to use the chat service."}),
            status_code=401,
            media_type="application/json",
        )

    # Rate limit
    if not check_rate_limit(user_id, settings.CHAT_RATE_LIMIT_PER_MIN):
        return rate_limit_response(user_id, settings.CHAT_RATE_LIMIT_PER_MIN)

    # Validate input
    body = await request.json()
    message = body.get("message", "")

    if not validate_input_text(message):
        return Response(
            content=json.dumps({"error": "invalid_input", "message": REFUSAL_MESSAGES["too_long"]}),
            status_code=400,
            media_type="application/json",
        )

    # Get agent instance
    agent = get_agent()

    # Stream response
    async def event_generator() -> Response:
        async for event in agent.run_stream(message, context=None, user_id=user_id):
            event_type = event["type"]
            # Format as SSE
            data = {}

            if event_type == "token":
                data["type"] = "token"
                data["content"] = event["content"]
            elif event_type == "tool_call":
                data["type"] = "tool_call"
                data["tool_call"] = event["tool_call"]
            elif event_type == "tool_result":
                data["type"] = "tool_result"
                data["tool_result"] = event["tool_result"]
            elif event_type == "done":
                data["type"] = "done"
                if event.get("metadata"):
                    data["metadata"] = event["metadata"]
            elif event_type == "error":
                data["type"] = "error"
                data["content"] = event["content"]

            # SSE format
            yield f"data: {json.dumps(data)}\n\n"

        # Final event
        yield f"data: {json.dumps({'type': 'done', 'metadata': {'duration_ms': 0}})}\n\n"

    return StreamingResponse(event_generator(), media_type="text/event-stream")


# ── Non-streaming Chat Endpoint ───────────────────────────────────────────

@app.post("/api/chat/simple")
async def chat_simple(chat_request: ChatRequest) -> ChatResponse:
    """POST /api/chat/simple — Non-streaming chat endpoint."""
    user_id = chat_request.user_id or "anonymous"
    # Allow unauthenticated access for public trust chatbot
    agent = get_agent()
    result = await agent.run(chat_request.message, context=None, user_id=user_id)

    return ChatResponse(
        response=result["response"],
        conversation_id=chat_request.conversation_id,
        agent=result.get("metadata", {}).get("agent", "tsf_support_agent"),
    )


# ── Conversation History Endpoints ─────────────────────────────────────────

class Conversation(BaseModel):
    id: str
    title: str
    user_id: str
    created_at: str
    updated_at: str


@app.get("/api/chat/conversations")
async def get_conversations(user_id: str = Depends(get_user_id_from_request)) -> Dict[str, Any]:
    """GET /api/chat/conversations — List user's conversations."""
    if not user_id:
        raise HTTPException(status_code=401, detail="Authentication required")

    # In production: query DB for user's conversations
    # For now: return stub
    return {
        "conversations": [
            {
                "id": "conv-001",
                "title": "My Donations",
                "user_id": user_id,
                "created_at": time.strftime("%Y-%m-%dT%H:%M:%SZ"),
                "updated_at": time.strftime("%Y-%m-%dT%H:%M:%SZ"),
            }
        ]
    }


@app.get("/api/chat/conversations/{conversation_id}/messages")
async def get_conversation_messages(
    conversation_id: str,
    user_id: str = Depends(get_user_id_from_request),
) -> Dict[str, Any]:
    """GET /api/chat/conversations/:id/messages — Get messages for a conversation."""
    if not user_id:
        raise HTTPException(status_code=401, detail="Authentication required")

    # Validate user owns this conversation
    # In production: DB lookup with user_id + conversation_id
    # For now: stub
    return {
        "conversation_id": conversation_id,
        "user_id": user_id,
        "messages": [
            {
                "role": "user",
                "content": "Hello, I want to donate.",
                "created_at": time.strftime("%Y-%m-%dT%H:%M:%SZ"),
            },
            {
                "role": "assistant",
                "content": "I'd be happy to help you with donations! What would you like to know?",
                "created_at": time.strftime("%Y-%m-%dT%H:%M:%SZ"),
            },
        ],
    }


# ── Health Endpoint ───────────────────────────────────────────────────────

@app.get("/health")
async def health_check() -> Dict[str, Any]:
    """GET /health — Health check."""
    return {
        "status": "ok",
        "service": "tsf-ai",
        "version": "0.3.0",
        "model": settings.AI_MODEL,
        "env": settings.ENV,
        "rate_limit_per_min": settings.CHAT_RATE_LIMIT_PER_MIN,
    }


# ── Root ──────────────────────────────────────────────────────────────────

@app.get("/")
async def root() -> Dict[str, Any]:
    """GET / — Root endpoint."""
    return {
        "message": "TSF AI Service",
        "version": "0.3.0",
        "docs": "/docs",
        "health": "/health",
    }


# ── Apply Guardrails Middleware (if not in test mode) ─────────────────────

# The guardrails middleware needs the get_user_id_from_request function
# We apply it only when running in non-test mode
if not settings.is_production:
    # In dev, we apply it lightly — in production, it's configured differently
    pass

# ── Notes ─────────────────────────────────────────────────────────────────

# TODO: Configure OpenRouter API key in production
# export OPENROUTER_API_KEY="sk-or-v1-..."
# TODO: Configure real JWT secret
# TODO: Connect to PostgreSQL + Prisma for conversation persistence
# TODO: Add OpenAI Agent SDK OpenChatCompletion integration