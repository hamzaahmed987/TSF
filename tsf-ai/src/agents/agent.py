# Donation Agent (TSF Platform AI Service)
# First agent for the TSF platform. Handles donation-related queries.

from typing import Any, Dict, Optional
from agents.base import BaseAgent
from agents.prompts import SYSTEM_PROMPT, WELCOME_MESSAGE
from agents.tools import save_client_details, search_knowledge_base, calculate_zakat
import structlog
import time

logger = structlog.get_logger("donation_agent")


class DonationAgent(BaseAgent):
    name = "donation_agent"

    def __init__(self):
        super().__init__()
        self.tools = {
            "save_client_details": save_client_details,
            "search_knowledge_base": search_knowledge_base,
            "calculate_zakat": calculate_zakat,
        }

    async def run(
        self, message: str, context: Optional[Dict[str, Any]] = None
    ) -> str:
        self.log_run(message, context)
        start_time = time.time()

        try:
            response = await self._process_message(message, context or {})

            duration_ms = (time.time() - start_time) * 1000
            self.log_run_complete(message, response, duration_ms)
            return response

        except Exception as e:
            self.log_error(e, context or {})
            return "I'm sorry, I encountered an error. Please try again or contact TSF directly."

    async def _process_message(self, message: str, context: Dict[str, Any]) -> str:
        """Process the user message and return a response."""
        msg_lower = message.lower()

        # Greeting
        if any(word in msg_lower for word in ["hello", "hi", "salam", "assalam"]):
            return WELCOME_MESSAGE

        # Zakat calculation
        if "zakat" in msg_lower and (
            "calculate" in msg_lower or "how much" in msg_lower
        ):
            return (
                "To calculate your Zakat, I need: cash/bank balance, gold (tola), "
                "silver (tola), and business assets. Please provide these and I'll calculate."
            )

        # Knowledge search
        if any(
            word in msg_lower
            for word in [
                "what",
                "how",
                "programme",
                "dastarkhwan",
                "ration",
                "taleem",
                "hunar",
            ]
        ):
            result = search_knowledge_base(query=message)
            if result["results"]:
                info = result["results"][0]["info"]
                return info

        # Donation intent
        if any(word in msg_lower for word in ["donate", "give", "contribute"]):
            return (
                "You can donate at /donate on our website. We accept Zakat and Sadqa "
                "separately. Payment options: JazzCash, Easypaisa, card, or bank transfer."
            )

        # Tracking intent
        if any(
            word in msg_lower
            for word in ["track", "donation id", "where did my money"]
        ):
            return (
                "Please visit /track on our website and enter your Donation ID to see "
                "where your money went."
            )

        # Default fallback
        return (
            "I'm here to help with TSF donations, Zakat, Sadqa, and tracking. "
            "Ask me about our programmes or how to donate."
        )

    def get_welcome_message(self) -> str:
        return WELCOME_MESSAGE
