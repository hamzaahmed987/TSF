# TSF — Tarannum Saeed Foundation
## Website Build Specification (A–Z) — Polyrepo Architecture

**Project:** Tarannum Saeed Foundation — Trust Website  
**Location:** Karachi, Pakistan  
**Founder/Settlor:** Najam Saeed  
**Programmes:** Dastarkhwan (free food) · Ration (monthly ration) · Taleem (college/university fees) · Hunar (earning/skill courses)  
**Source Roadmap:** `tarannum-saeed-foundation-website-roadmap-2026-12-09.md`  
**Status:** BUILDING — Polyrepo architecture  
**Version:** 2.0

---

## 1. PROJECT OVERVIEW

### 1.1 Mission
Karachi's dignity-to-earning trust — we feed today, we pay the fee tomorrow, we teach the skill that pays next month. And we show you every step.

### 1.2 Core Brand Journey
```
Hungry today     →  Dastarkhwan meal
Hungry monthly   →  Ration bag
Child cannot pay →  Taleem — fee paid DIRECT to college/university
Adult cannot earn →  Hunar — free course → first income
```

### 1.3 The 7 Differentiators
1. Track Your Donation — Donation ID → status timeline → proof photo/challan
2. Fee paid direct to institution — Taleem proof (challan, receipt, result)
3. Hunar Graduate Income Tracker — graduates earning, not just enrolled
4. Family Adoption with monthly update — Rs 9,000/month proposed
5. Public Zakat Ledger — separate, monthly, transparent
6. Urdu-first, Karachi-first — real Urdu, not Google Translate
7. Apply for Help portal — beneficiary applies, gets Application ID, 7-day decision

### 1.4 What NOT to Build
- No PayPal promise (not available in Pakistan for receiving)
- No fake impact counters (dated, small, true numbers only)
- No beneficiary CNICs/full names/addresses published
- No children's photos without written consent
- No stock photos of African/generic poverty
- No 40-page bloated site — launch with 18 done well

---

## 2. POLYREPO ARCHITECTURE

### 2.1 Repository Structure (Three Separate Repos)

```
TSF/                          # Parent project directory
├── tsf-frontend/             # Next.js + TypeScript + Tailwind CSS
│   ├── src/
│   │   ├── app/              # App Router pages
│   │   ├── components/       # shadcn/ui + custom components
│   │   ├── lib/              # API client, SSE, utils
│   │   └── ...
│   ├── package.json
│   ├── next.config.ts
│   ├── tailwind.config.ts
│   └── tsconfig.json
├── tsf-backend/              # Node.js + Express + TypeScript
│   ├── src/
│   │   ├── controllers/      # Request handlers
│   │   ├── middleware/       # Auth, error handling
│   │   ├── routes/           # API route definitions
│   │   ├── lib/              # Config, logger
│   │   └── server.ts         # Entry point
│   ├── package.json
│   ├── tsconfig.json
│   └── .env
└── tsf-ai/                   # Python + FastAPI
    ├── src/
    │   ├── agents/           # AI agent layer
    │   ├── main.py           # FastAPI entry point
    │   ├── config.py         # Settings
    │   └── logging.py        # Structured logging
    ├── requirements.txt
    └── .env.example
```

### 2.2 Tech Stack Per Service

| Service | Technology | Version | Purpose |
|---------|-----------|---------|---------|
| **Frontend** | Next.js (App Router) | 16.x | React 19, SSR, SEO |
| **Frontend** | TypeScript | 5.x | Type safety (strict) |
| **Frontend** | Tailwind CSS | v4 | Utility-first styling |
| **Frontend** | shadcn/ui | Latest | Accessible UI components |
| **Backend** | Node.js | 24.x | Runtime |
| **Backend** | Express.js | 4.x | Web framework |
| **Backend** | TypeScript | 5.x | Type safety |
| **Backend** | Zod | Latest | Request validation |
| **Backend** | JWT + bcrypt | — | Auth & password hashing |
| **AI Service** | FastAPI | 0.115 | Python web framework |
| **AI Service** | Python | 3.14 | Runtime |
| **AI Service** | Pydantic | — | Data validation |
| **AI Service** | OpenAI Agents SDK | — | Agent orchestration |

### 2.3 Communication Flow

```
Frontend (Next.js:3000)
    │
    ├─► POST /api/auth/login    → Backend (Express:3001)
    ├─► POST /api/chat          → Backend (Express:3001)
    │                              │
    │                              └─► POST /chat → AI Service (FastAPI:8000)
    │                                                                │
    │                                                                └─► Agent → LLM → Response
    │
    └─► Static assets served directly
```

**Architecture Rules:**
1. Frontend never calls AI service directly — only calls Backend API
2. Backend forwards chat requests to AI service
3. AI service handles all LLM/tool logic
4. JWT auth handled by Backend only

---

## 3. BUILD STATUS

### 3.1 Completed ✅

| Component | Status | Notes |
|-----------|--------|-------|
| tsf-frontend scaffold | ✅ Done | Next.js 16 + React 19 + TypeScript + Tailwind v4 |
| **Classic Trust JDC + Saylani UI/UX Overhaul** | ✅ Done 2026-12-11 | Migrated to Classic Trust Navy (`#0A2540`) + Sky Blue (`#4A93C7`) + White, **English-only** (`Poppins` + `Plus Jakarta Sans` + `JetBrains Mono`), Chrome visual QA passed with 0 404s |
| tsf-frontend landing page (`/`) | ✅ Done 2026-12-11 | 10-section JDC-grade landing page: Centered Hero (`HERO_FULL_IMAGE_MODE` ready), Overlapping 3-Step Quick-Donate + Live Impact Translator, 12-Icon Services Strip, Full-Viewport About Mission Band, 4×2 Animated Photo Counter Grid, Active Campaigns, Partners Marquee, Layered Pop-Out Founder Spotlight, Media Updates, Community Voices, Flush Hanging-Logo Header & 3-Col Footer |
| tsf-frontend Programmes (`/programmes` & `/programmes/[id]`) | ✅ Done 2026-12-11 | Filterable split showcase, overlapping 4-stage pathway bar, 4 statically generated detail pages (`dastarkhwan`, `ration`, `taleem`, `hunar`) with interactive Cost Breakdown Calculator, connected 4-step timeline, count-up impact & gallery |
| tsf-frontend About Us (`/about`) | ✅ Done 2026-12-11 | Documentary hero + 4-pillar trust strip, Founder's Story (Najam Saeed), Mission/Vision/Values, Board of Trustees, Milestone Timeline, What We Will Not Do pledges |
| tsf-frontend Impact Dashboard (`/impact`) | ✅ Done 2026-12-11 | Overlapping 5-KPI count-up strip, Hunar Graduate Income Tracker + 85/10/5 allocation, interactive filterable Stories of Change, Monthly Field Ledger Table with **live CSV export** + 5-month totals, Transparency documents |
| tsf-frontend Transparency (`/transparency`) | ✅ Done 2026-12-11 | Credential strip, compliance grid, 1-click Copy Verified Bank Accounts (HBL General, Meezan Zakat, Meezan Sadqa), fixed SVG 85/10/5 donut, separate ledgers, audit progress ring, interactive Accountability Desk concern form |
| tsf-frontend Contact Us (`/contact`) | ✅ Done 2026-12-11 | Overlapping 4-channel quick strip, split Contact Form (topic chips + `TSF-MSG-XXXXXX`) + live FAQ accordion, embedded Bahadurabad Karachi Google Map + Donor Visit Guide |
| tsf-frontend Sponsor a Family (`/sponsor-family`) | ✅ Done 2026-12-11 | Saylani + JDC fusion: overlapping Quick-Sponsor bar, 6 modular "Be a Sponsor" package cards + sticky live Sponsorship Cart (2-step checkout, IBAN copy, `TSF-SPN-XXXXXX`, WhatsApp slip confirm), Rs 9,000 Ration bag breakdown, 4-step verification timeline, Sponsorship FAQ |
| tsf-frontend Donate Portal & Zakat Calculator (`/donate`) | ✅ Done 2026-12-11 | Full Express Donation Portal (`?cause=&amount=&frequency=&fund=` prefill inside `<Suspense>`), live Impact Translator, instant `TSF-20261211-XXXX` receipt + WhatsApp slip confirm, interactive **2.5% Zakat Calculator** with 1-click prefill, verified bank accounts |
| tsf-frontend login & chat pages | ✅ Done | JWT auth form (`/login`), SSE streaming chat (`/chat`) |
| tsf-backend scaffold & routes | ✅ Done | Express + TypeScript + Zod + JWT (`/auth/*`, `/chat/*`) |
| tsf-ai scaffold & donation agent | ✅ Done | FastAPI + Python 3.14, keyword routing, 3 tools |
| Frontend production build | ✅ Passes | `npm run build` succeeds cleanly (**18/18** routes, 0 TS/CSS errors) |
| Backend typecheck | ✅ Passes | `npx tsc --noEmit` succeeds |

### 3.2 Remaining / Next Up

- Frontend utility pages: `/track` (Donation ID timeline), `/apply` (Apply for Help portal), `/volunteer` (Volunteer signup)
- Replace placeholder phone (`+92 300 0000000`) & sample bank account/IBAN numbers in `tsf-frontend/src/lib/constants.ts` + swap custom photos via `tsf-frontend/src/lib/landing-images.ts`
- RAG implementation — `tsf-ai/src/rag/` stubs with TODO comments
- Multiple agents & `OPENAI_API_KEY` — wire live LLM agent responses
- Database — replace in-memory store in backend with PostgreSQL + Prisma (production)
- Payments — PayFast/JazzCash/Easypaisa live gateway integration (Phase 2)
- Admin dashboard — not implemented

---

## 4. ALL FILES CREATED — COMPLETE CODE INVENTORY

Every file created during the build, with its full path and purpose:

### 4.1 TSF-FRONTEND (Next.js + TypeScript + Tailwind)

#### Root Config Files
| File | Path | Purpose |
|------|------|---------|
| Package config | `tsf-frontend/package.json` | Dependencies: next, react, react-dom, tailwindcss, typescript, eslint |
| Next.js config | `tsf-frontend/next.config.ts` | Next.js 16 config with Turbopack, cacheComponents enabled |
| TypeScript config | `tsf-frontend/tsconfig.json` | Strict TypeScript, path alias `@/*` → `./src/*` |
| Tailwind config | `tsf-frontend/tailwind.config.ts` | Tailwind v4 with TSF design tokens |
| Components registry | `tsf-frontend/components.json` | shadcn/ui configuration |
| Git ignore | `tsf-frontend/.gitignore` | node_modules, .next, .env, etc. |

#### App Router Pages
| File | Path | Purpose |
|------|------|---------|
| Root layout | `tsf-frontend/src/app/layout.tsx` | Root HTML shell, LanguageProvider wrapper, Header/Footer/StickyMobileBar |
| Home page | `tsf-frontend/src/app/page.tsx` | Landing page — imports and renders all 9 homepage sections |
| Login page | `tsf-frontend/src/app/login/page.tsx` | Login form with email/password, calls backend `/auth/login`, stores JWT in localStorage |
| Chat page | `tsf-frontend/src/app/chat/page.tsx` | SSE streaming chat, message list, input field, sign-out button |

#### Components — Layout
| File | Path | Purpose |
|------|------|---------|
| Header | `tsf-frontend/src/components/layout/header.tsx` | Logo, navigation menu, Urdu/English toggle, Donate button, WhatsApp/Phone links, mobile hamburger menu |
| Footer | `tsf-frontend/src/components/layout/footer.tsx` | Logo, tagline, contact info, bank details, quick links, social media icons, legal links |
| StickyMobileBar | `tsf-frontend/src/components/layout/sticky-mobile-bar.tsx` | Mobile-only bottom bar: Donate (amber) · WhatsApp · Call |
| LanguageSwitcher | `tsf-frontend/src/components/layout/language-switcher.tsx` | EN/UR toggle button |
| LanguageProvider | `tsf-frontend/src/components/layout/language-provider.tsx` | Context provider for EN/UR language switching, RTL direction |
| AuthGuard | `tsf-frontend/src/components/layout/auth-guard.tsx` | Redirects to login if not authenticated |

#### Components — UI (shadcn/ui wrappers)
| File | Path | Purpose |
|------|------|---------|
| Button | `tsf-frontend/src/components/ui/button.tsx` | Amber/teal/outline/ghost button variants with cva |
| Card | `tsf-frontend/src/components/ui/card.tsx` | Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter |
| Input | `tsf-frontend/src/components/ui/input.tsx` | Text input with focus states |
| Label | `tsf-frontend/src/components/ui/label.tsx` | Form field label |
| Select | `tsf-frontend/src/components/ui/select.tsx` | Native select dropdown |
| Checkbox | `tsf-frontend/src/components/ui/checkbox.tsx` | Checkbox input |
| Textarea | `tsf-frontend/src/components/ui/textarea.tsx` | Multi-line text input |
| Switch | `tsf-frontend/src/components/ui/switch.tsx` | Toggle switch |
| Skeleton | `tsf-frontend/src/components/ui/skeleton.tsx` | Loading skeleton |
| Alert | `tsf-frontend/src/components/ui/alert.tsx` | Alert box with variants |

#### Components — Sections (Homepage)
| File | Path | Purpose |
|------|------|---------|
| Hero | `tsf-frontend/src/components/sections/hero.tsx` | Hero section with brand statement, 2 CTAs (Donate amber + Sponsor Family), real Karachi photo placeholder |
| QuickDonateBox | `tsf-frontend/src/components/sections/quick-donate-box.tsx` | Cause dropdown, amount chips (500/1000/5000/10000/Custom), frequency toggle (one-time/monthly), amber Donate button |
| ImpactStrip | `tsf-frontend/src/components/sections/impact-strip.tsx` | Dated impact numbers: 312 meals, 18 ration bags, 6 fees paid, 22 Hunar students |
| JourneyCards | `tsf-frontend/src/components/sections/journey-cards.tsx` | 4 cards: Meal → Ration → Fee → Income with icons |
| FeaturedCampaign | `tsf-frontend/src/components/sections/featured-campaign.tsx` | Progress bar, Raised/Goal/Supporters/Days left, Donate button |
| StoryCard | `tsf-frontend/src/components/sections/story-card.tsx` | Consent-led beneficiary story (Ayesha, Lyari, Karachi) |
| MoneyUsage | `tsf-frontend/src/components/sections/money-usage.tsx` | 85/10/5 spending breakdown bar chart |
| TrustStrip | `tsf-frontend/src/components/sections/trust-strip.tsx` | Trust badges: Registration, NTN, Charity Commission, Bank, Audit |
| Newsletter | `tsf-frontend/src/components/sections/newsletter.tsx` | Email/WhatsApp signup form |

#### Components — Chat UI
| File | Path | Purpose |
|------|------|---------|
| MessageList | `tsf-frontend/src/components/chat-ui/message-list.tsx` | Renders chat messages with user/assistant styling |
| MessageInput | `tsf-frontend/src/components/chat-ui/message-input.tsx` | Input field with send button, disabled during streaming |

#### Lib — Utilities
| File | Path | Purpose |
|------|------|---------|
| Utils | `tsf-frontend/src/lib/utils.ts` | `cn()` helper for Tailwind class merging |
| API Client | `tsf-frontend/src/lib/api.ts` | Fetch wrapper with JWT token injection, login/register/me/sendMessage/health methods |
| SSE Helper | `tsf-frontend/src/lib/sse.ts` | Server-sent events stream parser for chat responses |
| i18n | `tsf-frontend/src/lib/i18n.ts` | Full EN/UR translation dictionary (all UI strings in both languages) |

#### Styles
| File | Path | Purpose |
|------|------|---------|
| Globals CSS | `tsf-frontend/src/app/globals.css` | Tailwind v4 `@theme` tokens: teal-600, amber-500, off-white-50, charcoal-800, Inter font, Noto Nastaliq Urdu font, RTL rules |

---

### 4.2 TSF-BACKEND (Node.js + Express + TypeScript)

#### Root Config Files
| File | Path | Purpose |
|------|------|---------|
| Package config | `tsf-backend/package.json` | Scripts: dev (nodemon ts-node), build (tsc), start; Dependencies: express, cors, dotenv, helmet, morgan, zod, bcryptjs, jsonwebtoken, cookie-parser |
| TypeScript config | `tsf-backend/tsconfig.json` | Strict TypeScript, module Node16, paths `@/*` → `./src/*` |
| Env | `tsf-backend/.env` | PORT, NODE_ENV, FRONTEND_URL, AI_SERVICE_URL, JWT_SECRET, JWT_EXPIRES_IN, BCRYPT_SALT_ROUNDS |
| Git ignore | `tsf-backend/.gitignore` | node_modules, dist, .env, etc. |

#### Source Files
| File | Path | Purpose |
|------|------|---------|
| Server entry | `tsf-backend/src/server.ts` | Express app, CORS, helmet, morgan, cookie-parser, route mounting, health check, error handler, server listen |
| Config | `tsf-backend/src/lib/config.ts` | Environment variable parsing and export |
| Logger | `tsf-backend/src/lib/logger.ts` | Simple logger with info/error/warn/debug methods |
| Auth middleware | `tsf-backend/src/middleware/auth.ts` | `authenticateToken` (JWT verify), `optionalAuth`, `AuthRequest` interface |
| Error middleware | `tsf-backend/src/middleware/error.ts` | `errorHandler` (centralized error responses), `asyncHandler` (async route wrapper) |
| Auth controller | `tsf-backend/src/controllers/authController.ts` | `register` (bcrypt hash + JWT), `login` (bcrypt compare + JWT), `me` (get current user) |
| Chat controller | `tsf-backend/src/controllers/chatController.ts` | `chat` (forwards to AI service SSE), `getConversation` (fetch conversation history) |
| Auth routes | `tsf-backend/src/routes/auth.ts` | POST /register, POST /login, GET /me |
| Chat routes | `tsf-backend/src/routes/chat.ts` | POST /, GET /:id |

---

### 4.3 TSF-AI (Python + FastAPI)

#### Root Config Files
| File | Path | Purpose |
|------|------|---------|
| Requirements | `tsf-ai/requirements.txt` | fastapi, uvicorn, pydantic-settings, python-jose, python-dotenv, structlog, openai-agents |
| Env example | `tsf-ai/.env.example` | PORT, BACKEND_URL, OPENAI_API_KEY, OPENAI_MODEL, ENV, LOG_LEVEL |
| Git ignore | `tsf-ai/.gitignore` | __pycache__, .env, etc. |

#### Source Files
| File | Path | Purpose |
|------|------|---------|
| Main app | `tsf-ai/src/main.py` | FastAPI app, CORS middleware, GET /health, POST /chat (orchestrates agent), GET /conversations/{id} |
| Config | `tsf-ai/src/config.py` | Pydantic Settings from environment variables |
| Logging | `tsf-ai/src/logging.py` | Structured logging with structlog (JSON output) |
| Agents init | `tsf-ai/src/agents/__init__.py` | Package init |
| Base agent | `tsf-ai/src/agents/base.py` | `BaseAgent` ABC with logging hooks (log_run, log_run_complete, log_tool_call, log_error) |
| Donation agent | `tsf-ai/src/agents/agent.py` | `DonationAgent` — keyword-based routing, greeting, Zakat calc, knowledge search, donation intent, tracking intent |
| Prompts | `tsf-ai/src/agents/prompts.py` | `SYSTEM_PROMPT` (TSF rules, Zakat/Sadqa separation, no PayPal), `WELCOME_MESSAGE` |
| Tools | `tsf-ai/src/agents/tools.py` | `save_client_details` (requires human approval), `search_knowledge_base` (programme info), `calculate_zakat` (nisab calculation) |
| Orchestrator | `tsf-ai/src/agents/orchestrator.py` | `Orchestrator` class — routes messages to donation_agent |

---

## 5. KEY DESIGN DECISIONS MADE

| Decision | Rationale |
|----------|-----------|
| Polyrepo (3 separate directories) | Clean separation of concerns, independent deployment |
| Next.js App Router | SSR, SEO, fast performance on 4G networks |
| Tailwind v4 + Classic Trust tokens | Deep Navy `#0A2540`, Soft Sky Blue `#4A93C7`, Crisp White, Soft Surface `#F4F6F9` (migrated from earlier teal/green iterations) |
| SQLite/in-memory store | Python 3.14 has no pre-built wheels for asyncpg/psycopg2 on Windows |
| No SQLAlchemy | Windows App Control blocks C extension (.pyd) imports |
| Keyword-based agent routing | OpenAI Agents SDK not yet configured with API key; placeholder for LLM integration |
| SSE streaming | Real-time chat response from AI service through backend |
| English-only typography | Per client decision (2026-12-10): English-only using `Poppins` (display) + `Plus Jakarta Sans` (body) + `JetBrains Mono` (numbers/IDs); Urdu/RTL removed |
| JDC + Saylani UI/UX fusion | JDC visual craft (hanging logo ribbons, overlapping floating cards, gradient section ribbons, photo counter grid, pop-out founder card) + Saylani modular "Be a Sponsor" cart & instant impact translator |
| No PayPal | Not available in Pakistan for receiving donations |

---

## 6. LESSONS LEARNED & MISTAKES

| # | Mistake / Issue | Lesson | Fix Applied |
|---|----------------|--------|-------------|
| 1 | PowerShell `&&` and `||` not supported | Use separate commands | Split commands into individual calls |
| 2 | Monorepo instead of polyrepo | Keep frontend/backend/AI separate | Created 3 separate directories |
| 3 | `npx shadcn@latest init` interactive prompts hang | Skip interactive CLI | Created components manually |
| 4 | `React.useState` without importing React | Always import React in `.tsx` files | Added `import React` |
| 5 | Tailwind v4 uses `@theme` | Configure design tokens in `@theme` block | Updated globals.css with TSF color tokens |
| 6 | Radix UI shadcn/ui doesn't work with Base UI preset | Rewrite shadcn/ui as simple HTML wrappers | Simplified components, removed Radix dependencies |
| 7 | Lucide React icons missing (WhatsApp, Facebook, etc.) | Replace with available icons | Used Send icon + text |
| 8 | `useRouter` called as `React.useRouter()` | Use named import directly | Changed `React.useRouter()` to `useRouter()` |
| 9 | `htmlFor` prop on Label not accepted | Use `React.LabelHTMLAttributes` | Updated LabelProps interface |
| 10 | Python 3.14 has no pre-built wheels for asyncpg/psycopg2 | Use SQLite or raw sqlite3 | Backend uses in-memory store; AI service uses no DB |
| 11 | SQLAlchemy C extensions blocked by Windows App Control | Avoid SQLAlchemy entirely | Replaced with raw sqlite3 queries |
| 12 | uvicorn `--reload` spawns subprocess that fails | Run without `--reload` for development | `python -m uvicorn app.main:app` |
| 13 | `localStorage` in SSR causes prerender error | Guard with `typeof window !== "undefined"` | Added useEffect + loading state |

---

## 5. HOW TO TEST

### Backend (Node.js + Express)
```bash
cd tsf-backend
npm install
npm run dev
# Visit http://localhost:3001/health
```

### AI Service (Python + FastAPI)
```bash
cd tsf-ai
pip install -r requirements.txt
python -m uvicorn src.main:app --host 127.0.0.1 --port 8000
# Visit http://localhost:8000/docs
```

### Frontend (Next.js)
```bash
cd tsf-frontend
npm install
npm run dev
# Visit http://localhost:3000
```

### Full Flow Test
1. Start backend on port 3001
2. Start AI service on port 8000
3. Start frontend on port 3000
4. Register/login at http://localhost:3000/login
5. Send a chat message at http://localhost:3000/chat
6. Verify response comes through Backend → AI Service → Agent

---

## 7. TODAY'S CHANGES — SAYLANI-STYLE HOMEPAGE REDESIGN (2026-12-10)

### 7.1 Problem
The frontend homepage did not look like Saylani Welfare's website when run. Root causes:
- **Build crash**: `globals.css` had `@utility ...:hover` blocks — Tailwind v4 rejects pseudo-classes in utility names, producing a 500 error page with no styles.
- **Missing utility classes**: `bg-gradient-teal`, `bg-gradient-charcoal`, `charcoal-*` palette, shadcn `card`/`heading`/`btn` classes were referenced but never defined — sections rendered invisible or unstyled.
- **Missing React imports**: `newsletter.tsx`, `impact-strip.tsx`, `news-section.tsx` used `React.useState`/`React.ElementType` without `import * as React`.
- **Invalid JSX**: Footer treated SVG elements as JSX components (`<SocialIcons.facebook />`).
- **Broken responsive carousels**: Client-side JS-computed slide widths caused layout shift / hydration mismatch.

### 7.2 Files Changed

| File | Change |
|------|--------|
| `tsf-frontend/src/app/globals.css` | Rewrote Saylani design system: `#4CAF50` green palette, `#3D9722`→`#46BC22` gradients, shadows, all `@utility :hover` merged into `&:hover {}`, added `bg-gradient-teal`, `charcoal-*`, card/heading/badge/button/carousel utilities |
| `tsf-frontend/src/components/sections/hero.tsx` | Rebuilt: green tagline badge, journey flow chips, 2 Saylani CTAs, trust indicators, campaign badge on image |
| `tsf-frontend/src/components/sections/featured-campaigns-carousel.tsx` | Rebuilt: responsive campaign grid (1/2/4 cols), progress bars, green category badges, days-left tags |
| `tsf-frontend/src/components/sections/quick-donate-box.tsx` | Rebuilt: cause tabs, amount chips, frequency toggle, green donate button in Saylani card |
| `tsf-frontend/src/components/sections/impact-strip.tsx` | Rebuilt: green-gradient background, white stat numbers, backdrop-blur stat cards |
| `tsf-frontend/src/components/sections/programmes-grid.tsx` | Rebuilt: 4 programme cards with emoji icons, green/amber color badges, 2 CTAs per card |
| `tsf-frontend/src/components/sections/testimonials-carousel.tsx` | Rebuilt: CSS scroll-snap carousel (hydration-safe), prev/next arrows, mobile dots |
| `tsf-frontend/src/components/sections/news-section.tsx` | Rebuilt: featured article + recent grid, type badges, Saylani buttons |
| `tsf-frontend/src/components/sections/donation-options.tsx` | Rebuilt: 3 donation option cards with icons/features, trust indicators strip |
| `tsf-frontend/src/components/sections/newsletter.tsx` | Rebuilt: green-gradient background, email/WhatsApp signup, benefits grid, added React import |
| `tsf-frontend/src/components/layout/footer.tsx` | Rebuilt: charcoal background, green-gradient logo T, contact/bank/Zakat/Sadqa columns, link nav columns, trust strip, Saylani social buttons; fixed invalid JSX |
| `tsf-frontend/src/components/ui/button.tsx` | Default variant changed to `bg-saylani-600 text-white hover:bg-saylani-700` |
| `tsf-frontend/src/components/layout/language-provider.tsx` | `ur` cast to `Translations` to resolve TS type mismatch |
| `tsf-frontend/src/lib/i18n.ts` | Added missing translation keys (trust, quickDonate, impact, programmes, testimonials, newsletter, common welcome/privacy/subscribe) |

### 7.3 Lessons Added

| # | Mistake / Issue | Lesson | Fix Applied |
|---|----------------|--------|-------------|
| 18 | Tailwind v4 `@utility ...:hover` invalid | Pseudo-classes not allowed in `@utility` names | Merge hover styles into `&:hover {}` inside parent utility |
| 19 | `bg-gradient-teal`/`charcoal-*` undefined | Every referenced utility must be defined in `globals.css` | Added all missing utilities + Saylani design tokens |
| 20 | `React.useState` without `import React` | Always import `React` when using `React.` namespace in `.tsx` | Added `import * as React from "react"` to 3 section files |
| 21 | `<SVGElement />` as JSX component | SVG elements can't be used as component types | Reference element directly, not wrapped in `< />` |
| 22 | `cloneElement(LucideIcon, ...)` TS error | Lucide icons are `ForwardRefExoticComponent`, not `ReactElement` | Use `React.createElement(icon as ElementType, ...)` |

## 8. CLASSIC TRUST JDC + SAYLANI UI/UX OVERHAUL & FULL PAGES BUILD (2026-12-10 → 2026-12-11)

### 8.1 Scope Completed
- **Theme & Typography:** Retired Saylani green and Urdu/RTL rules; standardized on **Classic Trust Navy/Sky/White** with English-only `Poppins` + `Plus Jakarta Sans` + `JetBrains Mono`.
- **Visual Audit & Polish:** Inspected `https://jdcwelfare.org/` live in Chrome and verified our redesigned landing page (`http://localhost:3000`) visually with **0 network 404s**, **0 console errors**, fixed hanging logo hover seams in Header & Footer, and created `src/lib/landing-images.ts` with `HERO_FULL_IMAGE_MODE` toggle for future custom banner swap.
- **Animation & UI Primitives Added:** `reveal.tsx`, `section-ribbon.tsx`, `typewriter-text.tsx`, `count-up.tsx`, `smart-image.tsx`.
- **Full Multi-Page Upgrade (`18/18` routes passing `npm run build`):**
  - `/` (10-section landing page + upgraded 3-step `QuickDonateBox` with live Impact Translator & in-place Donation ID receipt)
  - `/programmes` + `/programmes/[id]` (`dastarkhwan`, `ration`, `taleem`, `hunar` — async `await params` + `generateStaticParams` + interactive Cost Breakdown Calculator)
  - `/about` (Founder Story, Mission/Vision/Values, Board of Trustees, rebuilt Milestone Timeline, Non-Negotiable Pledges)
  - `/impact` (5-KPI count-up strip, Hunar Graduate Income Tracker, filterable Stories of Change, Monthly Ledger Table with working **CSV export**)
  - `/transparency` (Compliance grid, 1-click Copy Bank Accounts, fixed SVG donut & audit ring, separate Zakat/Sadqa ledgers, working Accountability Concern Form)
  - `/contact` (4-channel quick strip, topic-chip Contact Form, interactive FAQ accordion, embedded Bahadurabad Karachi Google Map)
  - `/sponsor-family` (Saylani + JDC fusion: overlapping Quick-Sponsor bar, 6 modular "Be a Sponsor" cards, sticky live Sponsorship Cart with 2-step checkout & WhatsApp slip confirmation, Rs 9,000 Ration breakdown, verification steps & FAQ)
  - `/donate` (Express Donation Portal with URL query prefill inside `<Suspense>`, live Impact Translator, instant `TSF-20261211-XXXX` receipt, built-in **2.5% Zakat Calculator** with 1-click prefill, verified bank accounts)

### 8.2 Additional Lessons Learned
| # | Issue | Lesson | Fix Applied |
|---|-------|--------|-------------|
| 23 | Next.js 16 Cache Components fails prerender on `usePathname()` / `useSearchParams()` | Wrap client hooks accessing URL data in `<React.Suspense>` | Wrapped `HeaderInner` and `DonatePortalInner` in `<React.Suspense>` |
| 24 | Next.js 16 dynamic route `params` is async | Always type `params: Promise<{ id: string }>` and `await params` | Updated `/programmes/[id]/page.tsx` + added `generateStaticParams` |
| 25 | `as const` array narrowed CSV row union type in TS | Explicitly annotate mutable row array `Array<Array<string | number>>` | Fixed `impact-monthly-table.tsx` CSV builder |
| 26 | Invalid SVG `stroke="navy-100"` & kebab-case `stroke-width` | Use explicit hex strokes and camelCase `strokeWidth` in React SVG | Rebuilt donut & audit rings in `/transparency` |
| 27 | Hanging logo `hover:translate-y-0.5` detached from footer top seam | Keep hanging container fixed/flush (`overflow-hidden`), scale inner image only | Fixed `header.tsx` & `footer.tsx` hover states |

## 9. IMMEDIATE NEXT STEPS

1. **Build remaining utility pages** — `/track` (Donation ID timeline & proof viewer), `/apply` (Apply for Help portal), `/volunteer` (Volunteer signup)
2. **Swap placeholder data & custom photos** — Update real phone/bank IBANs in `tsf-frontend/src/lib/constants.ts` and drop custom high-res photos into `tsf-frontend/public/images/` (mapped via `src/lib/landing-images.ts`)
3. **Wire full backend & AI flow** — Start all three services, add `OPENAI_API_KEY` to `tsf-ai/.env`, replace in-memory backend store with PostgreSQL + Prisma
4. **Phase 2** — Integrate PayFast/JazzCash/Easypaisa live payment gateways & automated SMS/WhatsApp receipts
5. **Phase 3** — Add RAG implementation (`pgvector`), donor dashboard, and admin portal

---

**This document is the single source of truth for the polyrepo TSF project. Update it after every build step.**

*Prepared per the Tarannum Saeed Foundation website roadmap (9 Dec 2026). All payment gateway, legal, and Zakat points must be confirmed with your Karachi lawyer / Shariah adviser / bank before publishing.*