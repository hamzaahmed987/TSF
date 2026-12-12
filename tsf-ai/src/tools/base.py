"""TSF AI Service Tools — base error type and lookup helpers."""

from typing import Any, Dict, Optional


class ToolError(Exception):
    """Raised when a tool call fails with a recoverable error code."""

    def __init__(self, code: str, message: str):
        self.code = code
        self.message = message
        super().__init__(message)


def get_tool_callable(tool_name: str):
    """Get the callable for a tool name, or None if not found."""
    from src.tools.schemas import TOOL_REGISTRY

    return TOOL_REGISTRY.get(tool_name)