"""Base Agent — TSF AI Service.

Defines the abstract contract every agent must implement:
- Strict user data isolation (only scoped to user_id)
- Structured tool calling support
- Consistent return shape (response + tool_calls + metadata)
"""

from abc import ABC, abstractmethod
from typing import Any, Dict, List, Optional

from src.core.logging import get_logger


class BaseAgent(ABC):
    """Abstract base class for TSF AI agents.

    User Data Isolation: Every agent run receives a `user_id` parameter.
    The agent must ONLY access data scoped to that user_id. Cross-user access
    must be blocked at the tool level and the agent logic level.

    Returns dict with:
    - response: str (final assistant message)
    - tool_calls: List[Dict] (tools used, if any)
    - metadata: Dict (agent info, tokens, etc.)
    """

    name: str = "base_agent"

    def __init__(
        self,
        instructions: str = "",
        tools: Optional[List[str]] = None,
        model: Optional[str] = None,
    ):
        from src.config.settings import settings

        self.instructions = instructions
        self.tool_names = tools or []
        self.model = model or settings.AI_MODEL
        self.logger = get_logger(f"agent.{self.name}")

    @abstractmethod
    async def run(
        self,
        input: str,
        context: Optional[Dict[str, Any]] = None,
        user_id: Optional[str] = None,
    ) -> Dict[str, Any]:
        """Run the agent with user input and context.

        The agent MUST ONLY access data scoped to user_id.
        Cross-user data access will result in a security violation.
        """
        ...

    async def call_tool(
        self,
        tool_name: str,
        args: Dict[str, Any],
        user_id: Optional[str] = None,
    ) -> Dict[str, Any]:
        """Execute a tool by name with user-scoped context."""
        from src.tools import get_tool_callable

        tool = get_tool_callable(tool_name)
        if not tool:
            return {"status": "error", "message": f"Tool '{tool_name}' not found"}

        if user_id and tool_name in ["lookup_donation", "lookup_application", "get_user_donations"]:
            args["user_id"] = user_id
        elif not user_id and tool_name in ["lookup_donation", "lookup_application", "get_user_donations"]:
            return {
                "status": "error",
                "message": "Authentication required to access your data.",
                "code": "NOT_AUTHENTICATED",
            }

        self.logger.info("tool_called", tool=tool_name, args=args, user_id=user_id)
        try:
            result = await tool(**args)
            self.logger.info("tool_completed", tool=tool_name, user_id=user_id)
            return result
        except Exception as exc:
            self.logger.error("tool_failed", tool=tool_name, error=str(exc))
            return {"status": "error", "message": str(exc)}