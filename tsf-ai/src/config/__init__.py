"""TSF AI Service Configuration.

All application settings are defined in settings.py and exposed here.
Never commit secrets — use environment variables for sensitive values.
"""

from src.config.settings import Settings, settings

__all__ = ["Settings", "settings"]
