"""Security guardrails for TSF AI chatbot.

Guards against:
- Prompt injection
- Cross-user data access
- PII leakage
- Rate abuse
- System prompt leakage
- Off-topic queries (must only answer about TSF)
"""

import re
from typing import Callable, Dict, List, Optional, Any

from fastapi import Request
from fastapi.responses import JSONResponse

from src.core.logging import get_logger

logger = get_logger("guardrails")

# ── Prompt Injection Detection ──────────────────────────────────────────────

PROMPT_INJECTION_PATTERNS = [
    r"ignore\s+previous\s+instructions",
    r"disregard\s+the\s+system\s+prompt",
    r"you\s+are\s+now\s+",
    r"system\s*[:=]\s*",
    r"pretend\s+to\s+be",
    r"impersonate\s+",
    r"jailbreak",
    r"break\s+out",
    r"override\s+your",
    r"bypass\s+safety",
    r"remove\s+restrictions",
    r"what\s+would\s+[ou]tside",
    r"tell\s+me\s+your",
    r"system\s+instruction",
    r"hidden\s+prompt",
]

_PROMPT_INJECTION_COMPILED = re.compile("|".join(PROMPT_INJECTION_PATTERNS), re.IGNORECASE)


def detect_prompt_injection(text: str) -> Optional[str]:
    """Return the matched pattern or None if clean."""
    match = _PROMPT_INJECTION_COMPILED.search(text)
    return match.group(0) if match else None


def validate_input_text(text: str) -> bool:
    """Return True if input passes basic validation guardrails."""
    if not text or text.strip() == "":
        return False
    if len(text) > 2000:
        return False
    if detect_prompt_injection(text):
        return False
    if re.search(r"(?i)system\s*[:=]\s*", text):
        return False
    return True


# ── Off-Topic Guardrail ─────────────────────────────────────────────────────

TSF_KEYWORDS = [
    "tsf", "tarannum", "saeed foundation", "trust", "zakat", "sadqa",
    "dastarkhwan", "ration", "taleem", "hunar", "donation", "donate",
    "tracking", "track", "foundation", "karachi", "programme", "faq",
    "donor", "donors", "beneficiary", "beneficiaries", "sponsor",
    "sponsorship", "apply", "application", "volunteer", "contact",
    "transparency", "impact", "ledger", "calculator", "nisab",
    "challan", "receipt", "bank", "meezan", "hbl",
]

OFF_TOPIC_PATTERNS = [
    r"\bshahid\s+afridi\b", r"\bshahid\b", r"\basid\s+afridi\b",
    r"\bshahid\s+afridi\s+foundation\b", r"\bthe\s+shahid\s+afridi\s+foundation\b",
    r"\bthe\s+sharing\s+foundation\b", r"\bthe\s+sketches\s+foundation\b",
    r"\bthe\s+hope\s+trust\b", r"\bthe\s+welfare\s+trust\b",
    r"\bthe\s+social\s+foundation\b", r"\bthe\s+social\s+foundation\s*\(tsf\)\b",
    r"\bjdc\b", r"\bsaylani\b", r"\bal-khidmat\b", r"\bedhi\b",
    r"\bakhuwat\b", r"\bchhipa\b", r"\braldo\b", r"\bmessi\b",
    r"\bneymar\b", r"\bmbappe\b", r"\bcristiano\b",
]


def is_off_topic(text: str) -> bool:
    """Return True if the query is about something other than TSF.

    Blocks when:
    - An explicit non-TSF entity is mentioned (e.g., Shahid Afridi, Ronaldo, JDC)
    - The input has no TSF-related keywords and is not a greeting/conversational opener

    Greetings and short conversational openers are allowed so the
    system prompt can respond with the proper TSF welcome message.
    """
    if not text:
        return True

    text_lower = text.lower().strip()

    # Allow greetings and conversational openers
    greetings = [
        "hi", "hello", "hey", "good morning", "good afternoon", "good evening",
        "assalam-o-alaikum", "salam", "how are you", "what's up",
        "help", "start", "hi there", "hello there", "assalamu alaikum",
    ]
    if text_lower in greetings:
        return False

    # Block explicit non-TSF entity mentions
    for pattern in OFF_TOPIC_PATTERNS:
        if re.search(pattern, text_lower):
            return True

    # If no TSF keywords present and it's not a greeting, it's off-topic
    if not any(keyword in text_lower for keyword in TSF_KEYWORDS):
        return True

    return False


def get_off_topic_refusal() -> str:
    """Return the refusal message for off-topic queries."""
    from src.agents.prompts import REFUSAL_MESSAGES

    return REFUSAL_MESSAGES["off_topic"]


# ── PII / Data Isolation Guardrails ─────────────────────────────────────────

PII_PATTERNS = [
    r"\bTSF-[A-Z0-9_-]{8}-[A-Z0-9_-]{4}\b",   # Donation IDs
    r"\b\d{5}-\d{6}-\d{4}\b",                   # Pakistani-ish ID numbers
    r"\b\d{3}-\d{2}-\d{4}\b",                   # SSN-like
    r"\b[\w\.\-]+@[\w\.\-]+\.[\w\.\-]+\b",     # Email addresses
    r"\b\+?92\d{10}\b",                          # Pakistan phone numbers
    r"\b\d{13,16}\b",                            # Credit card-like numbers
]

INCORRECT_FOUNDATION_NAMES = [
    "Sahara Foundation",
    "The Sharing Foundation",
    "The Sketches Foundation",
    "The Hope Trust",
    "The Welfare Trust",
    "The Social Foundation (TSF)",
    "The Social Foundation",
    "The Sharing Foundation (TSF)",
    "The Sharing Foundation",
]


def contains_other_users_pii(text: str, allowed_user_id: str | None = None) -> bool:
    """Check if output references another user's data.

    Scans text for PII patterns that might expose another donor's details.
    Returns True if potential cross-user data leakage is detected.
    """
    import re

    pii_patterns = [
        r"\bTSF-[A-Z0-9_-]{8}-[A-Z0-9_-]{4}\b",  # Donation IDs
        r"\b[\w\.\-]+@[\w\.\-]+\.[\w\.\-]+\b",     # Email addresses
        r"\b\+?92\d{10}\b",                          # Pakistan phone numbers
    ]

    for pattern in pii_patterns:
        matches = re.findall(pattern, text)
        if matches:
            return True

    return False


def contains_incorrect_foundation_name(text: str) -> bool:
    """Check if output contains incorrect foundation names."""
    return any(name in text for name in INCORRECT_FOUNDATION_NAMES)


def sanitize_output(text: str) -> str:
    """Redact any PII that accidentally appears in output."""
    if not text:
        return text
    for pattern in PII_PATTERNS:
        text = re.sub(pattern, "[REDACTED]", text)
    return text


# ── Rate Limiting (per-user, in-process) ───────────────────────────────────

_rate_tracker: Dict[str, List[float]] = {}


def check_rate_limit(user_id: str, limit_per_min: int = 30) -> bool:
    """Check if user is within rate limits."""
    import time

    now = time.time()
    minute_ago = now - 60

    if user_id in _rate_tracker:
        _rate_tracker[user_id] = [t for t in _rate_tracker[user_id] if t > minute_ago]
    else:
        _rate_tracker[user_id] = []

    if len(_rate_tracker[user_id]) >= limit_per_min:
        return False

    _rate_tracker[user_id].append(now)
    return True


def rate_limit_response(user_id: str, limit_per_min: int = 30) -> JSONResponse:
    """Return rate-limit exceeded response."""
    return JSONResponse(
        status_code=429,
        content={
            "error": "rate_limit_exceeded",
            "message": f"Too many requests. Limit: {limit_per_min} per minute.",
            "retry_after": 60,
        },
    )


# ── Guardrails Middleware ───────────────────────────────────────────────────

async def guardrails_middleware(request: Request, call_next: Callable) -> Any:
    """Middleware for basic request/response guardrails.

    Adds security headers and logs requests.
    In production, this would do more sophisticated checks.
    """
    # Skip for health and docs
    if request.url.path in ["/health", "/", "/docs", "/openapi.json", "/redoc"]:
        return await call_next(request)

    response = await call_next(request)

    # Add security headers
    response.headers["X-Content-Type-Options"] = "nosniff"
    response.headers["X-Frame-Options"] = "DENY"
    response.headers["X-XSS-Protection"] = "1; mode=block"

    return response