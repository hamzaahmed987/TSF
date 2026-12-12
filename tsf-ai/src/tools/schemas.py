"""TSF AI Service Tools — OpenAI function schemas and registry.

All tool schemas for the agent's function calling capability.
"""

from typing import Any, Dict, List

from src.tools.donation import (
    lookup_donation,
    lookup_application,
    get_user_donations,
)
from src.tools.calculation import calculate_zakat, get_impact_stats
from src.tools.faq import get_faqs


TOOL_SCHEMAS: List[Dict[str, Any]] = [
    {
        "type": "function",
        "function": {
            "name": "lookup_donation",
            "description": "Look up a donation by ID for the current user only. Returns donation status, amount, cause, and disbursement proof.",
            "parameters": {
                "type": "object",
                "properties": {
                    "donation_id": {
                        "type": "string",
                        "description": "The donation ID (e.g., TSF-20261211-ABCD)",
                    },
                },
                "required": ["donation_id"],
            },
        },
    },
    {
        "type": "function",
        "function": {
            "name": "lookup_application",
            "description": "Look up an aid application by ID for the current user only.",
            "parameters": {
                "type": "object",
                "properties": {
                    "application_id": {
                        "type": "string",
                        "description": "The application ID",
                    },
                },
                "required": ["application_id"],
            },
        },
    },
    {
        "type": "function",
        "function": {
            "name": "calculate_zakat",
            "description": "Calculate Zakat due based on cash, gold, silver, and business assets.",
            "parameters": {
                "type": "object",
                "properties": {
                    "cash": {"type": "number", "description": "Cash/bank balance in PKR"},
                    "gold_tola": {"type": "number", "description": "Gold weight in tola"},
                    "silver_tola": {"type": "number", "description": "Silver weight in tola"},
                    "business_assets": {"type": "number", "description": "Business assets value in PKR"},
                },
                "required": ["cash", "gold_tola", "silver_tola", "business_assets"],
            },
        },
    },
    {
        "type": "function",
        "function": {
            "name": "get_impact_stats",
            "description": "Get public TSF impact statistics (meals served, ration bags, etc.).",
            "parameters": {"type": "object", "properties": {}, "required": []},
        },
    },
    {
        "type": "function",
        "function": {
            "name": "get_faqs",
            "description": "Search TSF FAQs about programmes, donations, zakat, etc.",
            "parameters": {
                "type": "object",
                "properties": {
                    "category": {
                        "type": "string",
                        "description": "FAQ category (e.g., donations, programmes, transparency)",
                    },
                },
                "required": [],
            },
        },
    },
    {
        "type": "function",
        "function": {
            "name": "get_user_donations",
            "description": "Get the current user's donation history (all donations for this user).",
            "parameters": {
                "type": "object",
                "properties": {
                    "page": {"type": "integer", "description": "Page number", "default": 1},
                    "limit": {"type": "integer", "description": "Items per page", "default": 10},
                },
                "required": [],
            },
        },
    },
]


# Map tool name to callable implementation
TOOL_REGISTRY: Dict[str, Any] = {
    "lookup_donation": lookup_donation,
    "lookup_application": lookup_application,
    "calculate_zakat": calculate_zakat,
    "get_impact_stats": get_impact_stats,
    "get_faqs": get_faqs,
    "get_user_donations": get_user_donations,
}