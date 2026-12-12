"""TSF AI Service Tools — user-scoped donation tools.

Each tool requires a `user_id` and only returns data scoped to that user.
This ensures strict user isolation — User A can NEVER see User B's donations.
"""

import structlog
import httpx
import time

from typing import Any, Dict, List, Optional

logger = structlog.get_logger("donation_tools")


async def lookup_donation(
    donation_id: str,
    user_id: str,
    backend_url: str = "http://localhost:3001",
) -> Dict[str, Any]:
    """Look up a donation by ID — ONLY for the authenticated user."""
    logger.info("tool_lookup_donation", donation_id=donation_id, user_id=user_id)
    try:
        async with httpx.AsyncClient(timeout=10.0) as client:
            resp = await client.get(
                f"{backend_url}/api/donations/{donation_id}",
                headers={"X-User-ID": user_id},
            )
            if resp.status_code == 404:
                return {
                    "status": "not_found",
                    "message": "Donation ID not found.",
                    "donation_id": donation_id,
                }
            if resp.status_code == 403:
                return {
                    "status": "access_denied",
                    "message": "You do not have access to this donation.",
                    "donation_id": donation_id,
                }
            if resp.status_code != 200:
                return {
                    "status": "backend_error",
                    "message": f"Backend returned status {resp.status_code}.",
                    "donation_id": donation_id,
                }
            data = resp.json()
            data["access"] = "user_verified"
            return data
    except httpx.TimeoutException:
        return {"status": "timeout", "message": "Backend request timed out. Please try again."}
    except httpx.RequestError as e:
        return {"status": "connection_error", "message": f"Unable to reach backend: {e}"}


async def lookup_application(
    application_id: str,
    user_id: str,
    backend_url: str = "http://localhost:3001",
) -> Dict[str, Any]:
    """Look up an aid application — ONLY for the authenticated user."""
    logger.info("tool_lookup_application", application_id=application_id, user_id=user_id)
    try:
        async with httpx.AsyncClient(timeout=10.0) as client:
            resp = await client.get(
                f"{backend_url}/api/applications/{application_id}",
                headers={"X-User-ID": user_id},
            )
            if resp.status_code == 404:
                return {
                    "status": "not_found",
                    "message": "Application ID not found.",
                    "application_id": application_id,
                }
            if resp.status_code == 403:
                return {
                    "status": "access_denied",
                    "message": "You do not have access to this application.",
                    "application_id": application_id,
                }
            if resp.status_code != 200:
                return {
                    "status": "backend_error",
                    "message": f"Backend returned status {resp.status_code}.",
                    "application_id": application_id,
                }
            data = resp.json()
            data["access"] = "user_verified"
            return data
    except httpx.TimeoutException:
        return {"status": "timeout", "message": "Backend request timed out. Please try again."}
    except httpx.RequestError as e:
        return {"status": "connection_error", "message": f"Unable to reach backend: {e}"}


async def get_user_donations(
    user_id: str,
    page: int = 1,
    limit: int = 10,
    backend_url: str = "http://localhost:3001",
) -> Dict[str, Any]:
    """Get the current user's donation history — user-scoped."""
    logger.info("tool_get_user_donations", user_id=user_id, page=page)
    try:
        async with httpx.AsyncClient(timeout=10.0) as client:
            resp = await client.get(
                f"{backend_url}/api/donations",
                params={"page": page, "limit": limit},
                headers={"X-User-ID": user_id},
            )
            if resp.status_code == 200:
                return {
                    "status": "success",
                    "donations": resp.json(),
                    "user_scoped": True,
                }
            return {
                "status": "unavailable",
                "message": "Donation history temporarily unavailable.",
                "user_scoped": True,
            }
    except Exception as e:
        return {
            "status": "error",
            "message": f"Unable to fetch donations: {e}",
            "user_scoped": True,
        }