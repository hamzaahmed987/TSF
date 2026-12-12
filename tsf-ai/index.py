"""Vercel serverless function entry point — TSF AI Service (FastAPI).

Vercel auto-detects the FastAPI application when an `app` variable is found
in a supported entrypoint file (index.py, app.py, main.py, etc.). This file
exposes the `app` instance from `src.main` so Vercel can wrap it as a
single serverless function. All routes (/api/chat/message, /health, etc.)
are dispatched by FastAPI internally.

Environment variables (OPENROUTER_API_KEY, JWT_SECRET, ENV, ALLOWED_ORIGINS,
PORT, etc.) must be set in the Vercel project dashboard. The .env file is
intentionally not committed (it is in .gitignore); copy .env.example locally
for development.

For production, set ENV=production to activate user-scoped CORS and the
JWT_SECRET validity check.
"""

import sys
from pathlib import Path

# Ensure the project root (this file's directory) is on sys.path so that
# `from src.config import settings` etc. resolve under Vercel's bundler.
_PROJECT_ROOT = str(Path(__file__).resolve().parent)
if _PROJECT_ROOT not in sys.path:
    sys.path.insert(0, _PROJECT_ROOT)

from src.main import app  # noqa: E402  (FastAPI application instance)

# Explicitly export `app` so Vercel's framework preset binds to it.
__all__ = ["app"]
