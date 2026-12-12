# Orchestrator (TSF Platform AI Service)
# Routes user input to the right agent.

from typing import Any, Dict, Optional
from src.agents.tsf_support_agent import TSFSupportAgent
from src.core.logging import get_logger

logger = get_logger("orchestrator")


class Orchestrator:
    def __init__(self):
        self.agents: Dict[str, Any] = {
            "donation": TSFSupportAgent(),
        }
        self.default_agent = "donation"

    async def route(
        self, message: str, context: Optional[Dict[str, Any]] = None
    ) -> str:
        """Route the message to the appropriate agent."""
        agent = self.agents[self.default_agent]
        logger.info(
            "message_routed", agent=agent.name, message_length=len(message)
        )
        return await agent.run(message, context)

    def get_available_agents(self) -> list[str]:
        return list(self.agents.keys())