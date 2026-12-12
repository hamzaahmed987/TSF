"""TSF AI Service Tools — FAQ and knowledge search tools."""

import structlog
import httpx
from typing import Any, Dict, List, Optional

logger = structlog.get_logger("faq_tools")


async def get_faqs(
    category: Optional[str] = None,
    backend_url: str = "http://localhost:3001",
) -> Dict[str, Any]:
    """Search TSF FAQs — read-only public information."""
    logger.info("tool_get_faqs", category=category)
    try:
        async with httpx.AsyncClient(timeout=10.0) as client:
            params = {"category": category} if category else {}
            resp = await client.get(f"{backend_url}/api/faq", params=params)
            if resp.status_code == 200:
                return {"status": "success", "faqs": resp.json(), "public": True}
            return {
                "status": "unavailable",
                "message": "FAQs temporarily unavailable.",
                "public": True,
            }
    except Exception as e:
        return {
            "status": "error",
            "message": f"Unable to fetch FAQs: {e}",
            "public": True,
        }