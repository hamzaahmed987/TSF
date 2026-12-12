# TSF AI Service — Architecture Summary

## Overview
The TSF AI service (port 8000) is a FastAPI-based agent service that powers the chatbot on tarannumsaeedfoundation.org. It follows an OpenAI Agent SDK pattern with strict user-scoped data isolation, guardrails, and tool-enabled responses.

## Architecture

### Components

1. **`src/main.py`** — FastAPI application
   - `POST /api/chat/simple` — non-streaming chat endpoint
   - `POST /api/chat/message` — SSE-streaming chat endpoint  
   - `GET /health` — health check
   - JWT auth extraction from `Authorization` / `X-User-ID` headers

2. **`src/agents/prompts.py`** — System prompt management
   - `SYSTEM_PROMPT` — 4-part structure: identity + knowledge block + rules + tone
   - Knowledge loaded once at import from `src/knowledge/trust.md`
   - `WELCOME_MESSAGE`, `PRIVACY_NOTICE`, `REFUSAL_MESSAGES`

3. **`src/agents/agent.py`** — Agent runtime
   - `TSFSupportAgent` class with `run()` and `run_stream()` methods
   - Input validation + off-topic guardrail
   - Tool calling loop (max 5 tool calls per turn)
   - Temperature 0.3, max 1500 tokens

4. **`src/guardrails.py`** — Security layer
   - `validate_input_text()` — length + prompt injection detection
   - `is_off_topic()` — blocks non-TSF entities + unknown topics
   - `sanitize_output()` — PII redaction
   - `check_rate_limit()` / `rate_limit_response()` — per-user rate limiting
   - `guardrails_middleware()` — security headers (X-Content-Type-Options, X-Frame-Options, X-XSS-Protection)

5. **`src/knowledge/trust.md`** — Single source of truth for trust data
   - Identity: TSF, Karachi, Najam Saeed
   - Programmes: Dastarkhwan (Rs 200/meal), Ration (Rs 9,000/month), Taleem (direct fee payment), Hunar (free courses)
   - Zakat/Sadqa separation, transparency rules, admin governance
   - Contact details (placeholders pending real data)

6. **`src/tools/`** — Tool registry
   - `lookup_donation`, `lookup_application`, `calculate_zakat`
   - `get_impact_stats`, `get_faqs`, `get_user_donations`

### Data Flow

```
User Message → validate_input_text → is_off_topic → build_messages
                                                    ↓
                              _complete_with_tools (model API)
                                                    ↓
                              tool call loop (max 5 iterations)
                                                    ↓
                              sanitize_output → response
```

### Key Design Decisions

- **Off-topic enforcement** lives in `is_off_topic()` guardrail + system prompt rules
- **Prompt injection** detected via regex patterns in `validate_input_text()`
- **User isolation** enforced at tool level — `lookup_*` tools always receive `user_id`
- **No hardcoded names** — system prompt loads from `trust.md` knowledge file
- **Greetings** handled by system prompt rules (no fixed template)
- **Temperature 0.3** for consistent responses
- **15-line final message limit** enforced by system prompt rule

### Files Changed

| File | Change |
|------|--------|
| `src/knowledge/trust.md` | New file — TSF identity & mission data |
| `src/agents/prompts.py` | Rewritten — knowledge loaded from trust.md, 4-part prompt structure |
| `src/agents/agent.py` | Removed inline identity reminder (now in system prompt) |
| `src/guardrails.py` | Removed OFF_TOPIC_PATTERNS / is_off_topic duplicates (single source in guardrails) |
