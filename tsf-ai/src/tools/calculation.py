"""TSF AI Service Tools — Zakat calculation and impact stats."""

import structlog
import httpx
from typing import Any, Dict, Optional

logger = structlog.get_logger("calculation_tools")


async def calculate_zakat(
    cash: float,
    gold_tola: float,
    silver_tola: float,
    business_assets: float,
) -> Dict[str, Any]:
    """Calculate Zakat due based on assets. Read-only calculation."""
    logger.info(
        "tool_calculate_zakat",
        cash=cash,
        gold_tola=gold_tola,
        silver_tola=silver_tola,
        business_assets=business_assets,
    )

    # Current approximate PKR rates (user should confirm with local jeweller)
    GOLD_PER_TOLA_PKR = 220_000  # ~11.66g per tola
    SILVER_PER_TOLA_PKR = 3_000   # ~11.66g per tola

    total_assets = (
        cash
        + (gold_tola * GOLD_PER_TOLA_PKR)
        + (silver_tola * SILVER_PER_TOLA_PKR)
        + business_assets
    )

    # Nisab: 87.48g gold equivalent
    NISAB_THRESHOLD_PKR = 87.48 * GOLD_PER_TOLA_PKR

    zakat_due = total_assets * 0.025 if total_assets > NISAB_THRESHOLD_PKR else 0

    return {
        "status": "success",
        "total_assets": round(total_assets, 2),
        "nisab_threshold_pkr": round(NISAB_THRESHOLD_PKR, 2),
        "above_nisab": total_assets > NISAB_THRESHOLD_PKR,
        "zakat_due_pkr": round(zakat_due, 2),
        "note": "Confirm current Nisab value with a Shariah adviser before paying.",
        "currency": "PKR",
    }


async def get_impact_stats(
    backend_url: str = "http://localhost:3001",
) -> Dict[str, Any]:
    """Get public TSF impact statistics (no user auth required)."""
    logger.info("tool_get_impact_stats")
    try:
        async with httpx.AsyncClient(timeout=10.0) as client:
            resp = await client.get(f"{backend_url}/api/impact/stats")
            if resp.status_code == 200:
                return {"status": "success", "stats": resp.json(), "public": True}
            return {
                "status": "unavailable",
                "message": "Impact stats temporarily unavailable.",
                "public": True,
            }
    except Exception as e:
        return {
            "status": "error",
            "message": f"Unable to fetch impact stats: {e}",
            "public": True,
        }