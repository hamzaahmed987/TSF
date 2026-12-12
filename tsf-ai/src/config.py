"""Backward-compatible config module.

Delegates to src.config.settings for backward compatibility.
"""

from src.config.settings import Settings, settings  # noqa: F401

__all__ = ["Settings", "settings"]