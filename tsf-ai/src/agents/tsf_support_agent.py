"""TSF Support Agent — professional AI agent for Tarannum Saeed Foundation.

Features:
- OpenRouter-compatible model API (Nemotron, etc.)
- Structured tool calling with streaming
- User-scoped data access (strict isolation)
- Guardrail enforcement
- SSE streaming support
"""

import json
import time
from typing import Any, Dict, List, Optional, AsyncGenerator

import httpx

from src.agents.base import BaseAgent
from src.agents.prompts import (
    SYSTEM_PROMPT,
    WELCOME_MESSAGE,
    REFUSAL_MESSAGES,
    PRIVACY_NOTICE,
)
from src.core.guardrails import (
    contains_incorrect_foundation_name,
    is_off_topic,
    validate_input_text,
)
from src.core.logging import get_logger
from src.tools import TOOL_SCHEMAS, TOOL_REGISTRY

logger = get_logger("tsf_support_agent")


class TSFSupportAgent(BaseAgent):
    """Main TSF Support Agent for Tarannum Saeed Foundation, Karachi.

    Implements an OpenAI Agent SDK pattern:
    - Structured tool calling via function schemas
    - Streaming responses (SSE-compatible)
    - User-scoped data access (strict isolation)
    - Prompt injection guardrails
    """

    name = "tsf_support_agent"

    def __init__(
        self,
        model: Optional[str] = None,
        instructions: str = SYSTEM_PROMPT,
        backend_url: str = "http://localhost:3001",
        tools: Optional[List[str]] = None,
    ):
        self.instructions = instructions
        self.tool_names = tools or []
        self.backend_url = backend_url
        self._http_client: Optional[httpx.AsyncClient] = None
        self.tool_schemas = TOOL_SCHEMAS
        super().__init__(model=model, instructions=instructions, tools=tools)

    async def _get_http_client(self) -> httpx.AsyncClient:
        """Get or create an HTTP client for the OpenRouter-compatible model API."""
        from src.config.settings import settings

        api_key = settings.OPENROUTER_API_KEY
        if self._http_client is None:
            self._http_client = httpx.AsyncClient(
                timeout=60.0,
                base_url=settings.AI_API_BASE,
                headers={
                    "Authorization": f"Bearer {api_key}",
                    "HTTP-Referer": "https://tarannumsaeedfoundation.org",
                    "X-Title": "TSF Support Agent",
                },
            )
        return self._http_client

    async def close(self) -> None:
        """Close the HTTP client cleanly."""
        if self._http_client is not None:
            await self._http_client.aclose()
            self._http_client = None

    # ── Public API ───────────────────────────────────────────────────────

    async def run(
        self,
        input: str,
        context: Optional[Dict[str, Any]] = None,
        user_id: Optional[str] = None,
    ) -> Dict[str, Any]:
        """Non-streaming completion with tool calling support."""
        start = time.time()

        try:
            # Input validation
            if not validate_input_text(input):
                return self._refusal_response("too_long", user_id)

            # Off-topic guardrail
            if is_off_topic(input):
                return self._refusal_response("off_topic", user_id=user_id)

            # Build conversation messages
            messages = self._build_messages(input, context, user_id)

            # Call model with tool calling
            response_text, tool_calls = await self._complete_with_tools(messages, user_id)

            duration_ms = (time.time() - start) * 1000

            logger.info(
                "agent_run_completed",
                agent=self.name,
                response_length=len(response_text),
                tool_calls=len(tool_calls),
                duration_ms=duration_ms,
                user_id=user_id,
            )

            # Response guardrail: block incorrect foundation names
            if contains_incorrect_foundation_name(response_text):
                response_text = REFUSAL_MESSAGES["off_topic"]

            return {
                "response": response_text,
                "tool_calls": tool_calls,
                "metadata": {
                    "agent": self.name,
                    "model": self.model,
                    "duration_ms": duration_ms,
                    "user_scoped": user_id is not None,
                },
            }

        except Exception as exc:
            logger.error("agent_run_failed", agent=self.name, error=str(exc), user_id=user_id)
            return {
                "response": REFUSAL_MESSAGES["general_error"],
                "tool_calls": [],
                "metadata": {"error": str(exc)},
            }

    async def run_stream(
        self,
        input: str,
        context: Optional[Dict[str, Any]] = None,
        user_id: Optional[str] = None,
    ) -> AsyncGenerator[Dict[str, Any], None]:
        """Streaming completion with tool calling support (SSE-compatible)."""
        start = time.time()

        try:
            if not validate_input_text(input):
                yield {"type": "error", "content": REFUSAL_MESSAGES["too_long"]}
                return

            if is_off_topic(input):
                yield {"type": "error", "content": REFUSAL_MESSAGES["off_topic"]}
                return

            messages = self._build_messages(input, context, user_id)

            full_response = ""
            tool_calls: List[Dict] = []

            async for chunk in self._stream_with_tools(messages, user_id):
                if chunk["type"] == "token":
                    full_response += chunk["content"]
                    yield chunk
                elif chunk["type"] == "tool_call":
                    tool_calls.append(chunk["tool_call"])
                    yield chunk
                elif chunk["type"] == "tool_result":
                    yield chunk

            duration_ms = (time.time() - start) * 1000

            # Response guardrail: block incorrect foundation names
            if contains_incorrect_foundation_name(full_response):
                full_response = REFUSAL_MESSAGES["off_topic"]

            logger.info(
                "agent_stream_completed",
                agent=self.name,
                response_length=len(full_response),
                tool_calls=len(tool_calls),
                duration_ms=duration_ms,
                user_id=user_id,
            )

            yield {"type": "done", "metadata": {"duration_ms": duration_ms}}

        except Exception as exc:
            logger.error("agent_stream_failed", agent=self.name, error=str(exc), user_id=user_id)
            yield {"type": "error", "content": REFUSAL_MESSAGES["general_error"]}

    # ── Internal Helpers ─────────────────────────────────────────────────

    def _build_messages(
        self,
        input: str,
        context: Optional[Dict[str, Any]],
        user_id: Optional[str],
    ) -> List[Dict[str, Any]]:
        """Build message array for the model with system prompt and context."""
        messages: List[Dict[str, Any]] = [
            {"role": "system", "content": self.instructions},
        ]

        # Add strong trust identity reminder as system message
        messages.append({
            "role": "system",
            "content": "TRUST IDENTITY REMINDER: You are the TSF Support Agent for Tarannum Saeed Foundation, Karachi. NEVER say 'Tarannum Saeed Foundation', 'The Sharing Foundation', 'The Sketches Foundation', 'Thehope Trust', 'Tarannum Social Foundation', 'The Welfare Trust', 'The Social Foundation (TSF)', or any name other than 'Tarannum Saeed Foundation' or 'TSF'. If asked about your name, say 'I am the support agent for Tarannum Saeed Foundation (TSF), Karachi.'",
        })

        # Add privacy notice if user is authenticated
        if user_id:
            messages.append({
                "role": "system",
                "content": f"{PRIVACY_NOTICE}\nUser ID: {user_id}",
            })

        # Add conversation history from context
        if context and context.get("history"):
            for msg in context["history"][-10:]:
                messages.append({"role": msg["role"], "content": msg["content"]})

        # Add current user input
        messages.append({"role": "user", "content": input})

        return messages

    async def _complete_with_tools(
        self,
        messages: List[Dict[str, Any]],
        user_id: Optional[str],
    ) -> tuple[str, List[Dict]]:
        """Non-streaming completion with tool calling (multi-turn loop)."""
        client = await self._get_http_client()
        tool_calls: List[Dict] = []

        for _ in range(5):  # Max 5 tool calls per turn
            resp = await client.post(
                "/chat/completions",
                json={
                    "model": self.model,
                    "messages": messages,
                    "tools": self.tool_schemas,
                    "tool_choice": "auto",
                    "stream": False,
                    "temperature": 0.3,
                    "max_tokens": 1500,
                },
            )
            resp.raise_for_status()
            data = resp.json()

            choice = data["choices"][0]
            message = choice["message"]

            if message.get("tool_calls"):
                for tool_call in message["tool_calls"]:
                    tool_name = tool_call["function"]["name"]
                    tool_args = json.loads(tool_call["function"]["arguments"])

                    result = await self._execute_tool(tool_name, tool_args, user_id)

                    messages.append(message)
                    messages.append({
                        "role": "tool",
                        "tool_call_id": tool_call["id"],
                        "content": json.dumps(result),
                    })
                    tool_calls.append({"name": tool_name, "args": tool_args, "result": result})
                continue

            return message.get("content", ""), tool_calls

        return "I apologize, but I couldn't complete that request. Please try again.", tool_calls

    async def _stream_with_tools(
        self,
        messages: List[Dict[str, Any]],
        user_id: Optional[str],
    ) -> AsyncGenerator[Dict[str, Any], None]:
        """Streaming completion with tool calling."""
        client = await self._get_http_client()

        for _ in range(5):
            async with client.stream(
                "POST",
                "/chat/completions",
                json={
                    "model": self.model,
                    "messages": messages,
                    "tools": self.tool_schemas,
                    "tool_choice": "auto",
                    "stream": True,
                    "temperature": 0.3,
                    "max_tokens": 1500,
                },
            ) as response:
                response.raise_for_status()

                tool_calls_buffer: List[Dict] = []
                content_buffer = ""

                async for line in response.aiter_lines():
                    if not line.startswith("data: "):
                        continue
                    if line.strip() == "data: [DONE]":
                        break

                    try:
                        chunk = json.loads(line[6:])
                        delta = chunk["choices"][0]["delta"]

                        if delta.get("tool_calls"):
                            for tc in delta["tool_calls"]:
                                if tc["index"] >= len(tool_calls_buffer):
                                    tool_calls_buffer.append({
                                        "id": tc["id"],
                                        "name": tc["function"]["name"],
                                        "arguments": "",
                                    })
                                tool_calls_buffer[tc["index"]]["arguments"] += tc["function"]["arguments"] or ""

                        if delta.get("content"):
                            content_buffer += delta["content"]
                            yield {"type": "token", "content": delta["content"]}

                    except json.JSONDecodeError:
                        continue

                # Process tool calls if any
                if tool_calls_buffer:
                    for tc in tool_calls_buffer:
                        if tc["arguments"]:
                            try:
                                args = json.loads(tc["arguments"])
                            except json.JSONDecodeError:
                                args = {}
                            yield {
                                "type": "tool_call",
                                "tool_call": {"name": tc["name"], "args": args},
                            }
                            result = await self._execute_tool(tc["name"], args, user_id)
                            yield {"type": "tool_result", "tool_name": tc["name"], "result": result}

                    messages.append({
                        "role": "assistant",
                        "content": content_buffer,
                        "tool_calls": tool_calls_buffer,
                    })
                    for tc in tool_calls_buffer:
                        if tc["arguments"]:
                            try:
                                args = json.loads(tc["arguments"])
                            except json.JSONDecodeError:
                                args = {}
                            result = await self._execute_tool(tc["name"], args, user_id)
                            messages.append({
                                "role": "tool",
                                "tool_call_id": tc["id"],
                                "content": json.dumps(result),
                            })
                    continue

                return

        yield {"type": "error", "content": REFUSAL_MESSAGES["general_error"]}

    async def _execute_tool(
        self,
        tool_name: str,
        args: Dict[str, Any],
        user_id: Optional[str],
    ) -> Dict[str, Any]:
        """Execute a tool with user-scoped context."""
        if tool_name not in TOOL_REGISTRY:
            return {"status": "error", "message": f"Tool '{tool_name}' not found"}

        if user_id and tool_name in ["lookup_donation", "lookup_application", "get_user_donations"]:
            args["user_id"] = user_id
        elif not user_id and tool_name in ["lookup_donation", "lookup_application", "get_user_donations"]:
            return {
                "status": "error",
                "message": "Authentication required to access your data.",
                "code": "NOT_AUTHENTICATED",
            }

        logger.info("tool_called", tool=tool_name, args=args, user_id=user_id)
        try:
            tool = TOOL_REGISTRY[tool_name]
            result = await tool(**args)
            logger.info("tool_completed", tool=tool_name, user_id=user_id)
            return result
        except Exception as exc:
            logger.error("tool_failed", tool=tool_name, error=str(exc))
            return {"status": "error", "message": str(exc)}

    # ── Private ──────────────────────────────────────────────────────────

    def _refusal_response(
        self,
        reason: str,
        user_id: Optional[str] = None,
    ) -> Dict[str, Any]:
        """Return a refusal result for invalid input."""
        logger.info(
            "input_refused",
            agent=self.name,
            reason=reason,
            user_id=user_id,
        )
        return {
            "response": REFUSAL_MESSAGES.get(reason, REFUSAL_MESSAGES["general_error"]),
            "tool_calls": [],
            "metadata": {
                "agent": self.name,
                "refusal": reason,
                "user_scoped": user_id is not None,
            },
        }


# ── Factory ──────────────────────────────────────────────────────────────

def get_agent(
    model: Optional[str] = None,
    instructions: str = SYSTEM_PROMPT,
    backend_url: str = "http://localhost:3001",
) -> TSFSupportAgent:
    """Create and return a TSF Support Agent instance."""
    return TSFSupportAgent(
        model=model,
        instructions=instructions,
        backend_url=backend_url,
    )