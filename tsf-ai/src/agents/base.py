from abc import ABC, abstractmethod
from typing import Any, Dict, Optional
import structlog
import time


class BaseAgent(ABC):
    name: str = "base_agent"

    def __init__(self):
        self.logger = structlog.get_logger(f"agent.{self.name}")

    @abstractmethod
    async def run(self, message: str, context: Optional[Dict[str, Any]] = None) -> str:
        pass

    def log_run(self, message: str, context: Optional[Dict[str, Any]] = None) -> None:
        self.logger.info(
            "agent_run_started",
            agent=self.name,
            message_length=len(message),
            context=context or {},
        )

    def log_run_complete(
        self, message: str, response: str, duration_ms: float
    ) -> None:
        self.logger.info(
            "agent_run_completed",
            agent=self.name,
            response_length=len(response),
            duration_ms=duration_ms,
        )

    def log_tool_call(self, tool_name: str, args: Dict[str, Any]) -> None:
        self.logger.info(
            "agent_tool_called",
            agent=self.name,
            tool=tool_name,
            args=args,
        )

    def log_error(
        self, error: Exception, context: Optional[Dict[str, Any]] = None
    ) -> None:
        self.logger.error(
            "agent_error",
            agent=self.name,
            error=str(error),
            error_type=type(error).__name__,
            context=context or {},
        )
