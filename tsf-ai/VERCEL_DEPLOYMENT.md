# TSF AI Service — Vercel Deployment Guide

This document explains how to deploy the TSF AI Service (FastAPI backend) to Vercel.

## Prerequisites

- Vercel account (free tier works)
- Git repository (GitHub/GitLab/Bitbucket) connected to Vercel
- OpenRouter API key for AI model access

---

## Project Structure for Vercel

```
tsf-ai/
├── index.py              # Vercel entrypoint — exposes FastAPI `app`
├── vercel.json           # Vercel configuration
├── .vercelignore         # Files to exclude from deployment
├── requirements.txt      # Python dependencies
├── .env.example          # Environment variable template
├── src/
│   ├── main.py           # FastAPI application (imported by index.py)
│   ├── config/           # Settings
│   ├── agents/           # AI agents
│   ├── tools/            # Tool implementations
│   ├── core/             # Guardrails, logging
│   └── knowledge/        # Trust knowledge (trust.md)
```

---

## Deployment Steps

### 1. Push to Git Repository

```bash
cd tsf-ai
git add .
git commit -m "Add Vercel deployment configuration"
git push origin main
```

### 2. Import Project in Vercel

1. Go to [vercel.com/new](https://vercel.com/new)
2. Import the Git repository
3. Vercel will auto-detect **Python** and the **FastAPI** framework preset
4. Click **Deploy**

### 3. Configure Environment Variables

In the Vercel project dashboard → **Settings** → **Environment Variables**, add:

| Variable | Value | Required | Notes |
|----------|-------|----------|-------|
| `OPENROUTER_API_KEY` | `sk-or-v1-...` | **Yes** | Your OpenRouter API key |
| `JWT_SECRET` | `strong-random-secret-32-chars-min` | **Yes** | **Must change from default!** |
| `ENV` | `production` | **Yes** | Enables production CORS & JWT validation |
| `ALLOWED_ORIGINS` | `https://your-app.vercel.app,https://tarannumsaeedfoundation.org` | **Yes** | Comma-separated; include Vercel URL |
| `AI_MODEL` | `nvidia/nemotron-3-ultra-550b-a55b:free` | No | Defaults to Nemotron free tier |
| `AI_API_BASE` | `https://openrouter.ai/api/v1` | No | Defaults to OpenRouter |
| `PORT` | `8000` | No | Used locally; Vercel manages port |
| `CHAT_RATE_LIMIT_PER_MIN` | `30` | No | Per-user rate limit |
| `CHAT_RATE_LIMIT_PER_DAY` | `500` | No | Daily rate limit |
| `BACKEND_URL` | `https://your-backend-api.com` | No | If backend is separate |

**Important:** Never commit `.env` to Git (it's in `.gitignore` and `.vercelignore`).

### 4. Verify Deployment

After deployment, visit:
- `https://your-project.vercel.app/health` — Health check
- `https://your-project.vercel.app/` — Root endpoint
- `https://your-project.vercel.app/docs` — Swagger UI (if enabled)

Test the chat endpoints:
```bash
# Non-streaming
curl -X POST https://your-project.vercel.app/api/chat/simple \
  -H "Content-Type: application/json" \
  -d '{"message": "Hello", "user_id": "test-user"}'

# Streaming (SSE)
curl -N -X POST https://your-project.vercel.app/api/chat/message \
  -H "Content-Type: application/json" \
  -d '{"message": "Hello", "user_id": "test-user"}'
```

---

## How It Works

### Entry Point (`index.py`)

```python
# Vercel auto-detects FastAPI when `app` is exported from
# an entrypoint file (index.py, app.py, main.py, etc.)
from src.main import app
```

- All HTTP requests route to this single serverless function
- FastAPI handles internal routing (`/api/chat/message`, `/health`, etc.)
- Streamed responses (SSE) work within Vercel's function timeout limits

### Configuration (`vercel.json`)

```json
{
  "version": 2,
  "builds": [{ "src": "index.py", "use": "@vercel/python" }],
  "routes": [{ "src": "/(.*)", "dest": "/index.py" }],
  "functions": { "index.py": { "maxDuration": 30, "memory": 1024 } }
}
```

- `maxDuration: 30` — 30-second timeout (Pro tier can increase to 60s/300s)
- `memory: 1024` — 1 GB RAM (adjust based on usage)

---

## Production Checklist

- [ ] `ENV=production` set in Vercel dashboard
- [ ] `JWT_SECRET` is a strong random string (≥32 chars), **not** the default
- [ ] `OPENROUTER_API_KEY` is valid and has credits
- [ ] `ALLOWED_ORIGINS` includes your frontend domain(s) and Vercel URL
- [ ] CORS works: test from your frontend origin
- [ ] `/health` returns `{"status": "ok"}`
- [ ] Chat endpoints respond correctly
- [ ] Rate limiting works (test burst requests)
- [ ] Guardrails block off-topic queries (e.g., "Who is Shahid Afridi?")

---

## Limitations & Notes

| Feature | Behavior on Vercel |
|---------|-------------------|
| SSE Streaming | Works within 30s timeout; long responses may be cut off |
| WebSockets | Not supported on Vercel serverless functions |
| Long-running tasks | Max 30s (Hobby) / 60s (Pro) / 300s (Enterprise) |
| Background jobs | Not supported; use Vercel Cron or external queue |
| File uploads | Limited by function payload size (4.5 MB) |
| Cold starts | ~1-3s first request after idle |

### Streaming Considerations

The `/api/chat/message` endpoint uses SSE streaming. On Vercel:
- Responses must complete within `maxDuration`
- For long responses, consider using the non-streaming `/api/chat/simple` endpoint
- The frontend should handle partial responses gracefully

### CORS Configuration

In `src/main.py`, CORS is configured via settings:

```python
app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.ALLOWED_ORIGINS if settings.is_production else ["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)
```

When `ENV=production`, `ALLOWED_ORIGINS` **must** include your frontend URL(s). The default `["*"]` is only used in development.

---

## Local Development

```bash
# 1. Create virtual environment
python -m venv venv
source venv/bin/activate  # or venv\Scripts\activate on Windows

# 2. Install dependencies
pip install -r requirements.txt

# 3. Copy and configure environment
cp .env.example .env
# Edit .env with your values

# 4. Run server
uvicorn src.main:app --host 0.0.0.0 --port 8000 --reload

# 5. Test
curl http://localhost:8000/health
```

---

## Troubleshooting

### "Application error" / 500 on deployment
- Check **Vercel Function Logs** in dashboard
- Common cause: missing `OPENROUTER_API_KEY` or invalid `JWT_SECRET`
- Verify `ENV=production` is set

### CORS errors from frontend
- Ensure `ALLOWED_ORIGINS` includes the exact frontend origin (protocol + domain + port)
- No trailing slashes in origins
- `ENV=production` must be set

### Import errors (`ModuleNotFoundError: No module named 'src'`)
- Vercel's Python bundler traces imports from the entrypoint
- `index.py` adds project root to `sys.path` — this should work
- If it fails, check Vercel build logs for import trace

### Streaming cuts off
- Increase `maxDuration` in `vercel.json` (requires Pro/Enterprise)
- Use non-streaming `/api/chat/simple` for longer responses
- Optimize model parameters (reduce `max_tokens`)

### Rate limiting not working
- In-process rate limiting (`src/core/guardrails.py`) resets on each cold start
- For production, consider Redis-based rate limiting via Vercel KV or Upstash

---

## Updating Deployment

Push to the connected Git branch — Vercel auto-deploys on every push.

```bash
git add .
git commit -m "Update AI prompt"
git push origin main
```

---

## Cost Considerations

- **Hobby tier**: Free, 30s max duration, 100 GB-hours/month
- **Pro tier**: $20/month, 60s max duration, more resources
- **Enterprise**: Custom limits

For production with significant traffic, upgrade to Pro for longer timeouts and better cold-start performance.

---

## Support

- Vercel Python docs: https://vercel.com/docs/python
- FastAPI on Vercel: https://vercel.com/docs/frameworks/python/fastapi
- OpenRouter API: https://openrouter.ai/docs
