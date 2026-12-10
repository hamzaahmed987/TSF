# Main FastAPI Application (TSF AI Service)

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from src.config import settings
from src.logging import setup_logging
import structlog

# Setup logging
setup_logging()
logger = structlog.get_logger("main")

# Create FastAPI app
app = FastAPI(
    title="TSF AI Service",
    description="Tarannum Saeed Foundation — AI Agent Service",
    version="0.1.0",
)

# CORS middleware
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000", "http://localhost:3001"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.on_event("startup")
def startup():
    """Initialize on startup."""
    logger.info("ai_service_starting")
    logger.info("ai_service_ready")


@app.get("/")
def root():
    return {
        "message": "TSF AI Service",
        "version": "0.1.0",
        "docs": "/docs",
    }


@app.get("/health")
def health():
    return {"status": "ok", "service": "tsf-ai"}


@app.post("/chat")
async def chat(request: dict):
    """
    Chat endpoint — routes message to agent layer.
    
    Flow: Frontend -> Backend -> AI Service -> Agent -> LLM/tools -> Response
    """
    from agents.orchestrator import Orchestrator

    message = request.get("message", "")
    conversation_id = request.get("conversation_id")
    user_id = request.get("user_id")

    orchestrator = Orchestrator()
    response = await orchestrator.route(
        message=message,
        context={
            "conversation_id": conversation_id,
            "user_id": user_id,
        },
    )

    return {
        "response": response,
        "conversation_id": conversation_id,
        "agent": "donation_agent",
    }


@app.get("/conversations/{conversation_id}")
async def get_conversation(conversation_id: str, userId: str = ""):
    """Get conversation history (stub — replace with DB lookup)."""
    return {
        "conversation_id": conversation_id,
        "messages": [],
        "user_id": userId,
    }
