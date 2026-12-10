# Tarannum Saeed Foundation (TSF) — Official Trust Platform

Karachi's dignity-to-earning trust — **Dastarkhwan** (daily meals) · **Ration** (monthly family groceries) · **Taleem** (direct institution fees) · **Hunar** (free skill courses + toolkits leading to earning).

## Repository Structure (Single Repo, 3 Deployable Services)

```text
TSF/
├── tsf-frontend/     # Next.js 16 + React 19 + TypeScript + Tailwind CSS v4 (Port 3000)
├── tsf-backend/      # Node.js + Express + TypeScript + JWT + Zod (Port 3001)
├── tsf-ai/           # Python + FastAPI + AI Donation Agent (Port 8000)
├── TSF-BUILD-SPECIFICATION.md
├── IMPROVEMENT_PLAN.md
└── tarannum-saeed-foundation-website-roadmap-2026-12-09.md
```

---

## Local Setup

Each service keeps its own `.env.example` template. Copy the example file to create your local `.env` (gitignored):

### 1. Frontend (`tsf-frontend/`)
```bash
cd tsf-frontend
cp .env.example .env.local
npm install
npm run dev
# http://localhost:3000
```

### 2. Backend (`tsf-backend/`)
```bash
cd tsf-backend
cp .env.example .env
npm install
npm run dev
# http://localhost:3001/health
```

### 3. AI Service (`tsf-ai/`)
```bash
cd tsf-ai
cp .env.example .env
python -m venv .venv
# Windows: .venv\Scripts\activate  |  macOS/Linux: source .venv/bin/activate
pip install -r requirements.txt
python -m uvicorn src.main:app --host 127.0.0.1 --port 8000
# http://localhost:8000/docs
```

---

## Deploying All 3 Services from This Single GitHub Repo

Every major cloud host supports deploying multiple services from one repository by setting **Root Directory**:

| Service | Recommended Host | Root Directory | Build / Start Command | Required Env Vars |
|---------|------------------|----------------|-----------------------|-------------------|
| **Frontend** | Vercel | `tsf-frontend` | `npm run build` / `npm run start` | `NEXT_PUBLIC_API_URL` (point to deployed backend URL) |
| **Backend** | Railway / Render | `tsf-backend` | `npm run build` / `npm start` | `PORT`, `NODE_ENV=production`, `FRONTEND_URL`, `AI_SERVICE_URL`, `JWT_SECRET` |
| **AI Service** | Railway / Render | `tsf-ai` | `pip install -r requirements.txt` / `uvicorn src.main:app --host 0.0.0.0 --port $PORT` | `BACKEND_URL`, `OPENAI_API_KEY`, `OPENAI_MODEL`, `ENV=production` |

---

## Security Notice

- Real `.env` / `.env.local` files, `node_modules/`, `.next/`, and Python `__pycache__/` / `.venv/` are excluded via `.gitignore`.
- Never commit API keys, JWT secrets, or production credentials.
