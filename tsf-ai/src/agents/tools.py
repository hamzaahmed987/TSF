# Donation Agent Tools (TSF Platform AI Service)
# Plain functions with typed schemas. Reusable by multiple agents.
# Risky tools must have a clear "requires human approval" hook.

from typing import Any, Dict
import structlog
import time

logger = structlog.get_logger("donation_tools")


def save_client_details(
    client_name: str,
    client_phone: str,
    donation_amount: float,
    fund_type: str,  # "zakat" or "sadqa"
    requires_human_approval: bool = True,
) -> Dict[str, Any]:
    """
    Save client donation details to the system.
    
    REQUIRES HUMAN APPROVAL: This tool handles financial data and donor details.
    A human must review before any record is finalized.
    """
    logger.info(
        "tool_save_client_details_called",
        client_name=client_name,
        client_phone=client_phone,
        donation_amount=donation_amount,
        fund_type=fund_type,
        requires_human_approval=requires_human_approval,
    )

    if requires_human_approval:
        return {
            "status": "pending_human_approval",
            "message": "Client details saved pending human review. A team member will verify and confirm.",
            "client_name": client_name,
            "fund_type": fund_type,
            "amount": donation_amount,
        }

    return {
        "status": "saved",
        "message": "Client details saved successfully.",
        "client_name": client_name,
        "fund_type": fund_type,
    }


def search_knowledge_base(
    query: str,
    category: str | None = None,
) -> Dict[str, Any]:
    """
    Search TSF knowledge base for information about programmes, policies, or procedures.
    
    This is a read-only tool — no human approval needed.
    """
    logger.info(
        "tool_search_knowledge_base_called",
        query=query,
        category=category,
    )

    # Stub implementation — replace with real RAG later
    knowledge = {
        "zakat": "Zakat is for eligible recipients only (poor, needy, etc.). Separate bank account and ledger. Written Shariah note required.",
        "sadqa": "Sadqa can be used for any programme. Separate ledger from Zakat.",
        "dastarkhwan": "Free daily cooked meals. Rs 200 per meal (proposed).",
        "ration": "Monthly ration bag for a family. Rs 9,000/month (proposed).",
        "taleem": "College/university fees paid directly to institution.",
        "hunar": "Free skill courses. Graduate income tracked.",
        "tracking": "Use Donation ID at /track to see where your money went.",
    }

    results = []
    for key, value in knowledge.items():
        if query.lower() in key.lower() or query.lower() in value.lower():
            if category is None or key == category:
                results.append({"topic": key, "info": value})

    if not results:
        results.append(
            {
                "topic": "general",
                "info": "I don't have specific information about that. Please contact TSF directly.",
            }
        )

    return {
        "status": "success",
        "results": results,
    }


def calculate_zakat(
    cash: float,
    gold_tola: float,
    silver_tola: float,
    business_assets: float,
) -> Dict[str, Any]:
    """
    Calculate Zakat due based on cash, gold, silver, and business assets.
    
    Read-only calculation — no human approval needed.
    """
    nisab_cash_equivalent = 87.48  # grams of gold approx, simplified
    total_assets = cash + (gold_tola * 2200) + (silver_tola * 2800) + business_assets  # simplified PKR rates

    # Simplified: 2.5% if above nisab
    zakat_due = (
        total_assets * 0.025 if total_assets > nisab_cash_equivalent * 2200 else 0
    )

    logger.info(
        "tool_calculate_zakat_called",
        total_assets=total_assets,
        zakat_due=zakat_due,
    )

    return {
        "status": "success",
        "total_assets": total_assets,
        "nisab_threshold": nisab_cash_equivalent * 2200,
        "zakat_due": zakat_due,
        "note": "Confirm current Nisab value with a Shariah adviser before paying.",
    }
