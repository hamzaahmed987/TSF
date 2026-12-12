"""TSF AI Service Logging — structured logging setup."""

import logging
import sys
import structlog


def setup_logging(level: int = logging.INFO) -> None:
    """Configure structured logging for the application."""
    structlog.configure(
        processors=[
            structlog.processors.TimeStamper(fmt="iso"),
            structlog.processors.add_log_level,
            structlog.processors.format_exc_info,
            structlog.processors.JSONRenderer(),
        ],
        wrapper_class=structlog.make_filtering_bound_logger(level),
        context_class=dict,
        logger_factory=structlog.PrintLoggerFactory(file=sys.stdout),
        cache_logger_on_first_use=True,
    )


setup_logging()


def get_logger(name: str = "tsf_ai") -> structlog.BoundLogger:
    """Get a configured logger instance."""
    return structlog.get_logger(name)
