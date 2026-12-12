# TSF Website — Code Quality & Architecture Improvement Plan

**Last Updated:** 2026-12-12  
**Build Verification:** `npm run build` passes cleanly across **18/18** routes (`0` TypeScript errors, `0` CSS errors).  
**AI Service Status:** tsf-ai running on port 8000 with Gemini 3.5 Flash Lite, system prompt + guardrails complete.

---

## Current State Analysis (Updated 2026-12-11)

### Completed Strengths
- **Modern Stack:** Next.js 16.5.1 (App Router, Turbopack, Cache Components), React 19.3.1, TypeScript strict mode, Tailwind CSS v4.
- **Unified Classic Trust Theme:** Deep Navy (`#0A2540`) + Soft Sky Blue (`#4A93C7`) + Crisp White + Soft Surface (`#F4F6F9`), **English-only** (`Poppins` display, `Plus Jakarta Sans` body, `JetBrains Mono` numbers/IDs).
- **JDC + Saylani UI/UX Polish:** Visual audit verified in Chrome (`0` 404s, `0` console errors) with scroll-reveal animations, typewriter headlines, count-up counters, gradient section ribbons, flush hanging logo ribbons, live impact translators, and sticky sponsorship/donation checkout panels.
- **Centralized Configuration:** `src/lib/constants.ts` (contact, bank accounts, programmes, campaigns, impact stats, stories, FAQs) and `src/lib/landing-images.ts` (verified photo registry + `HERO_FULL_IMAGE_MODE`).
- **Resilient UI Architecture:** Every major section wrapped in `ErrorBoundary`, `<React.Suspense>` around `usePathname()` / `useSearchParams()`, `SmartImage` fallback handling, and `lucide-react` icons throughout.
- **Core Pages Implemented (`10` flagship experiences):**
  - `/` (10-section Landing Page + 3-Step Quick-Donate)
  - `/programmes` + 4 static `/programmes/[id]` detail pages (`dastarkhwan`, `ration`, `taleem`, `hunar`)
  - `/about`
  - `/impact` (with Hunar Graduate Income Tracker + CSV Ledger Export)
  - `/transparency` (with 1-Click Bank IBAN Copy, 85/10/5 SVG Donut, Audit Ring & Accountability Form)
  - `/contact` (with Topic Chips, Interactive FAQ Accordion & Embedded Karachi Google Map)
  - `/sponsor-family` (Saylani-inspired "Be a Sponsor" modular cards + live interactive cart + Rs 9,000 ration breakdown)
  - `/donate` (Express Donation Portal + Interactive 2.5% Zakat Calculator)
  - `/login` & `/chat` (scaffolded for backend/AI integration)

### Remaining Gaps to Address Next
1. **Remaining Linked Utility Pages:** `/track` (Donation ID timeline & proof viewer), `/apply` (Apply for Help portal), and `/volunteer` (Karachi volunteer signup).
2. **Production Data & Real Photography:** Replace placeholder phone (`+92 300 0000000`) & sample bank account/IBAN values in `src/lib/constants.ts` before launch; drop final custom photography into `public/images/` and map in `src/lib/landing-images.ts`.
3. **Backend Persistence & Live Gateways:** Replace backend in-memory store with PostgreSQL + Prisma; integrate JazzCash / Easypaisa / PayFast live gateways & automated WhatsApp/SMS receipts.
4. **Automated Testing & QA:** Add unit/integration/E2E tests and run Lighthouse audit before production deployment.

---

## Improvement Plan — Progress Tracker

### Phase 1: Foundation & Code Quality
- [x] 1.1 Create proper TypeScript types and interfaces (`src/types/index.ts`, `constants.ts`)
- [x] 1.2 Set up centralized constants/config (`src/lib/constants.ts`, `src/lib/landing-images.ts`)
- [x] 1.3 Separate Server Component page shells (`metadata`, `generateStaticParams`) from interactive Client Component sections
- [x] 1.4 Add `ErrorBoundary` wrapping across all homepage & inner page sections + Next.js 16 `<Suspense>` boundaries
- [ ] 1.5 Wire live backend API persistence for donations, tracking, applications & contact submissions
- [x] 1.6 Add environment variable configuration (`API_CONFIG`, `FEATURES` in `constants.ts`)
- [x] 1.7 Standardize site to **English-only** (Urdu/RTL removed per client decision)
- [x] 1.8 Achieve zero TypeScript errors and clean `npm run build` (18/18 routes)
- [x] 1.9 **AI Service**: system prompt rewritten with complete trust identity, guardrails added for off-topic/prompt injection/PII/rate limiting (tsf-ai/src/agents/prompts.py, tsf-ai/src/guardrails.py)

### Phase 2: Design System & UI Components
- [x] 2.1 Complete custom Tailwind v4 Classic Trust UI component library (`ui/*`, `reveal`, `section-ribbon`, `typewriter-text`, `count-up`, `smart-image`)
- [ ] 2.2 Dark mode toggle *(deferred — Classic Trust light/navy institutional contrast is primary)*
- [x] 2.3 Accessibility foundations (semantic landmarks, ARIA tabs/radiogroups/labels, focus rings, `prefers-reduced-motion`)
- [x] 2.4 Classic Trust design token system in `src/app/globals.css`
- [x] 2.5 Suspense & error fallback loading states
- [x] 2.6 Mobile UX polish (sticky 5-action mobile bottom dock, responsive drawers, touch-friendly steppers)
- [x] 2.7 Graceful `SmartImage` handling with zero 404 console errors

### Phase 3: Core Pages Implementation
- [x] 3.1 Core navigation & conversion pages implemented (`/`, `/programmes`, `/programmes/[id]` ×4, `/about`, `/impact`, `/transparency`, `/contact`, `/sponsor-family`, `/donate`)
- [x] 3.2 Reusable page heroes, overlapping floating strips, and `<SectionRibbon>` headers
- [x] 3.3 Express multi-step donation flow (`QuickDonateBox` + `/donate` + `/sponsor-family` live cart)
- [ ] 3.4 Build `/track` (Track Donation ID timeline & proof viewer)
- [ ] 3.5 Build `/apply` (Apply for Help beneficiary form with `TSF-APP-*` ID)
- [x] 3.6 Build interactive **2.5% Zakat Calculator** (embedded on `/donate#zakat-calculator` with 1-click prefill)
- [x] 3.7 Active campaign progress cards on homepage (and dedicated campaign pages if needed)
- [ ] 3.8 Build `/volunteer` (Volunteer registration page)

### Phase 4: Data Layer & Backend Integration
- [ ] 4.1 Connect frontend forms (`/donate`, `/sponsor-family`, `/contact`, `/transparency`) to live backend endpoints
- [ ] 4.2 Replace in-memory backend store with PostgreSQL + Prisma
- [ ] 4.3 Live payment gateway integration (JazzCash, Easypaisa, PayFast / Card)
- [ ] 4.4 Backed Zakat/Sadqa ledger reconciliation & downloadable proof attachments
- [ ] 4.5 Automated SMS/WhatsApp & email receipt dispatch
- [ ] 4.6 Admin dashboard for monthly impact updates & Donation ID status transitions

### Phase 5: Chat / AI Assistant
- [x] 5.1 Configure `OPENAI_API_KEY` / `GEMINI_API_KEY` in `tsf-ai/.env` for live LLM responses (Gemini 3.5 Flash Lite)
- [x] 5.2 Implement RAG (`tsf-ai/src/rag/`) over verified TSF documents & FAQs — system prompt contains comprehensive trust data from roadmap & IMPROVEMENT_PLAN.md
- [x] 5.3 Verify end-to-end streaming flow (`tsf-frontend` → `tsf-backend` → `tsf-ai`) — `/api/chat/simple` and `/api/chat/message` endpoints working
- [x] 5.4 Complete **system prompt** with full trust identity (Settlor: Najam Saeed, programmes: Dastarkhwan/Ration/Taleem/Hunar, Zakat/Sadqa separation, transparency requirements)
- [x] 5.5 **Guardrails implemented**: prompt injection, PII redaction, rate limiting, off-topic filtering (refuses non-TSF queries), user-scoped data isolation

### Phase 6: Testing & Launch Preparation
- [ ] 6.1 Unit & integration tests for calculators, forms, and checkout flows
- [ ] 6.2 E2E tests for critical user journeys
- [ ] 6.3 Replace placeholder contact/bank details & drop custom high-res photography in `public/images/`
- [ ] 6.4 Final Lighthouse audit (Performance, Accessibility, SEO > 90)
- [ ] 6.5 Production deployment & GA4 / Search Console setup

---

## Immediate Next Priority Order

1. Build **`/track`**, **`/apply`**, and **`/volunteer`** pages in the same Classic Trust JDC/Saylani UI/UX so every single link on the site resolves with zero 404s.
2. Confirm real Karachi phone/WhatsApp, Trust registration/NTN numbers, and Meezan/HBL IBANs in `tsf-frontend/src/lib/constants.ts`.
3. Drop final custom photos into `tsf-frontend/public/images/` and update `tsf-frontend/src/lib/landing-images.ts`.
4. Wire live backend database (PostgreSQL + Prisma) and Phase 2 payment gateways (JazzCash / Easypaisa / PayFast).
