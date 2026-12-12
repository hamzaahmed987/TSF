"""Backward-compatible guardrails module.

Delegates to src.core.guardrails for backward compatibility.
"""

from src.core.guardrails import (  # noqa: F401
    detect_prompt_injection,
    validate_input_text,
    is_off_topic,
    contains_incorrect_foundation_name,
    contains_other_users_pii,
    sanitize_output,
    check_rate_limit,
    rate_limit_response,
    guardrails_middleware,
    PROMPT_INJECTION_PATTERNS,
    _PROMPT_INJECTION_COMPILED,
    TSF_KEYWORDS,
    OFF_TOPIC_PATTERNS,
    PII_PATTERNS,
    INCORRECT_FOUNDATION_NAMES,
)

__all__ = [
    "detect_prompt_injection",
    "validate_input_text",
    "is_off_topic",
    "contains_incorrect_foundation_name",
    "contains_other_users_pii",
    "sanitize_output",
    "check_rate_limit",
    "rate_limit_response",
    "guardrails_middleware",
    "PROMPT_INJECTION_PATTERNS",
    "_PROMPT_INJECTION_COMPILED",
    "TSF_KEYWORDS",
    "OFF_TOPIC_PATTERNS",
    "PII_PATTERNS",
    "INCORRECT_FOUNDATION_NAMES",
]


def get_off_topic_refusal() -> str:
    """Return the refusal message for off-topic queries."""
    from src.agents.prompts import REFUSAL_MESSAGES

    return REFUSAL_MESSAGES["off_topic"]


# ── Deprecated / compatibility aliases ──────────────────────────────────────

contains_other_users_pii = None  # noqa: F841 (placeholder for compatibility)