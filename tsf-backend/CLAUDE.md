# TSF Backend — CLAUDE.md

This file is the single source of truth for the **Tarannum Saeed Foundation (TSF)** backend API (`tsf-backend/`). Read it first in every session before writing code. It replaces informal memory so every session starts with exact architecture, schema, API contracts, security rules, and roadmap context.

**Last Updated:** 2026-12-11

---

## 1. Project Overview & Polyrepo Architecture

**Name:** Tarannum Saeed Foundation — Backend API  
**Location:** Karachi, Pakistan  
**Founder / Settlor:** Najam Saeed  
**Mission:** "Karachi's dignity-to-earning trust — we feed today, we pay the fee tomorrow, we teach the skill that pays next month. And we show you every step."

**Core programmes:**
- **Dastarkhwan** (`dastarkhwan`) — Free daily meals (Rs 250 / meal)
- **Ration** (`ration`) — Monthly family groceries (Rs 9,000 / family/month)
- **Taleem** (`taleem`) — College & university fees paid directly to institutions via fee challan (Rs 30,000 / semester)
- **Hunar** (`hunar`) — Free 3-month vocational skill courses + toolkit → tracked monthly income (Rs 25,000 / course)

**Polyrepo Architecture (`TSF/`):**
```
┌──────────────────────┐       HTTP/JSON (JWT)        ┌──────────────────────┐       Internal HTTP        ┌──────────────────────┐
│    tsf-frontend/     │ ───────────────────────────► │     tsf-backend/     │ ─────────────────────────► │       tsf-ai/        │
│  Next.js 16 (:3000)  │ ◄─────────────────────────── │  Express 5 + TS      │ ◄───────────────────────── │   FastAPI (:8000)    │
│                      │                              │       (:3001)        │                            │   (OpenAI Agents)    │
└──────────────────────┘                              └──────────┬───────────┘                            └──────────────────────┘
                                                                 │ Prisma ORM
                                                                 ▼
                                                      ┌──────────────────────┐
                                                      │     PostgreSQL       │
                                                      │  (Separate Ledgers)  │
                                                      └──────────────────────┘
```

**Non-Negotiable Service Boundaries:**
1. **Frontend never calls `tsf-ai` directly** — all browser requests go through `tsf-backend` (`:3001`).
2. **JWT auth lives in `tsf-backend` only** — `tsf-backend` verifies tokens, extracts `userId`/`role`, and forwards trusted user context to `tsf-ai`.
3. **Database ownership lives in `tsf-backend` only** — Prisma schema, migrations, financial ledgers, and PII protection are strictly managed here.

**Repo root:** `C:\Users\Supreme_Traders\Desktop\sir najam project\TSF\tsf-backend`

---

## 2. Tech Stack & Runtime Rules

| Layer | Technology | Version / Notes |
|-------|------------|-----------------|
| Runtime | Node.js (LTS 20+) | CommonJS output (`dist/`) |
| Framework | Express | `^5.3.0` (native async error rejection forwarding) |
| Language | TypeScript (`strict: true`) | `^7.0.2`, target `ES2022` |
| Validation | Zod | `^4.6.7` (matches `tsf-frontend` Zod v4) |
| ORM & Database | Prisma + PostgreSQL | Canonical persistence layer (Phase 2) |
| Auth | `bcryptjs` + `jsonwebtoken` | JWT access tokens + HTTP-only refresh cookie (optional) |
| Security | `helmet`, `cors`, `express-rate-limit` | Strict allowlist + rate limits on auth & public forms |
| File Uploads | `multer` + S3/Cloudflare R2 (or local `/uploads` in dev) | Bank transfer slips, Taleem fee challans, field proof photos |
| Logging | `morgan` + structured `logger` (`src/lib/logger.ts`) | Never log passwords, JWTs, CNICs, or full donor PII |
| Testing | Vitest + Supertest | Unit (services/validators) + HTTP integration tests |

### Critical TypeScript / Runtime Rule — Path Aliases (`@/*`)
`tsconfig.json` currently maps `@/* -> ./src/*`, **but** neither `ts-node` (dev) nor `node dist/server.js` (prod) resolves `@/*` at runtime out of the box.
- **Required Fix (Phase 1):** Either install `tsconfig-paths` (dev) + `tsc-alias` (build) OR standardize on clean relative imports (`../lib/config`, `../middleware/auth`). **Do not ship unresolved `@/*` imports in `dist/`.**

---

## 3. Target Directory Structure

Follow strict layered architecture: **Route → Middleware (Auth + Zod Validate + Rate Limit) → Controller (HTTP only) → Service (Business Rules + Ledger Logic) → Prisma Repository**. Controllers must never contain raw SQL/Prisma queries or business logic.

```
tsf-backend/
├── CLAUDE.md                        # This file — backend single source of truth
├── .env.example                     # Safe template (committed); real .env is gitignored
├── .gitignore
├── package.json
├── tsconfig.json
├── prisma/
│   ├── schema.prisma                # Canonical PostgreSQL schema
│   ├── migrations/                  # Versioned Prisma migrations
│   └── seed.ts                      # Seeds programmes, campaigns, FAQs, Nisab, baseline impact, admin user
└── src/
    ├── server.ts                    # Process bootstrap, graceful shutdown, port binding
    ├── app.ts                       # Express app factory (exported separately for Supertest!)
    ├── lib/
    │   ├── config.ts                # Validated env config (fail-fast in production)
    │   ├── prisma.ts                # Singleton PrismaClient instance
    │   ├── logger.ts                # Structured logger (PII-safe)
    │   ├── errors.ts                # Typed AppError subclasses & error codes
    │   ├── id-generator.ts          # TSF-YYYYMMDD-XXXX, TSF-SPN-XXXXXX, TSF-APP-..., TSF-MSG-..., TSF-CON-...
    │   └── storage.ts               # Upload abstraction (local dev / R2 or S3 prod)
    ├── middleware/
    │   ├── auth.ts                  # authenticate (strict), optionalAuth, requireRole('admin' | 'staff')
    │   ├── validate.ts              # Generic Zod request validator (body, query, params)
    │   ├── rateLimit.ts             # Auth limiter, public form limiter, tracking limiter
    │   ├── upload.ts                # Multer config (size & MIME whitelist: jpg/png/webp/pdf)
    │   └── error.ts                 # Standard frontend-compatible JSON error envelope
    ├── validators/                  # Zod v4 schemas aligned with tsf-frontend/src/lib/validations.ts
    │   ├── auth.validator.ts
    │   ├── donation.validator.ts
    │   ├── sponsorship.validator.ts
    │   ├── application.validator.ts
    │   ├── volunteer.validator.ts
    │   ├── contact.validator.ts
    │   ├── concern.validator.ts
    │   ├── zakat.validator.ts
    │   └── common.validator.ts      # Pagination, PK phone, CNIC, Donation/App IDs
    ├── routes/
    │   ├── index.ts                 # Mounts all /api/* routes + /api/health
    │   ├── auth.routes.ts
    │   ├── donation.routes.ts
    │   ├── track.routes.ts
    │   ├── sponsorship.routes.ts
    │   ├── application.routes.ts
    │   ├── volunteer.routes.ts
    │   ├── contact.routes.ts
    │   ├── concern.routes.ts
    │   ├── newsletter.routes.ts
    │   ├── zakat.routes.ts
    │   ├── public.routes.ts         # programmes, campaigns, impact, transparency, stories, news, faq
    │   ├── chat.routes.ts           # Proxies to tsf-ai
    │   └── admin.routes.ts          # Protected admin verification & ledger management
    ├── controllers/                 # Thin HTTP adapters (parse validated input → call service → send JSON)
    ├── services/                    # Pure domain logic (separate ledgers, Zakat math, timeline state machine)
    └── types/
        └── express.d.ts             # Typed req.user augmentation (removes `(req as any)`)
```

---

## 4. Standard Response & Error Contracts (Aligned with `tsf-frontend/src/lib/api.ts`)

`tsf-frontend/src/lib/api.ts` already enforces a specific JSON error contract. **Every error returned by `tsf-backend` MUST follow this exact shape:**

```json
{
  "error": {
    "code": "VALIDATION_ERROR",
    "message": "Please check the highlighted fields.",
    "details": {
      "amount": ["Minimum donation is Rs 100"],
      "donorPhone": ["Invalid Pakistan phone number format (+92XXXXXXXXXX)"]
    }
  }
}
```

**Standard Error Codes:**
| HTTP Status | `error.code` | When Used |
|-------------|--------------|-----------|
| `400` | `VALIDATION_ERROR` | Zod schema validation failure (`details` maps field → string[]) |
| `400` | `BAD_REQUEST` | Malformed request, invalid file type, invalid status transition |
| `401` | `UNAUTHORIZED` | Missing, expired, or invalid JWT |
| `403` | `FORBIDDEN` | Authenticated user lacks required role (e.g. non-admin hitting `/api/admin/*`) |
| `404` | `NOT_FOUND` | Donation ID, Application ID, Campaign slug, or route not found |
| `409` | `CONFLICT` | Duplicate email on register, duplicate newsletter subscription |
| `429` | `RATE_LIMITED` | Rate limit exceeded |
| `502` | `AI_SERVICE_UNAVAILABLE` | `tsf-ai` unreachable or timed out |
| `500` | `INTERNAL_ERROR` | Unexpected server error (never leak stack trace in production) |

**Paginated List Envelope (matches `PaginatedResponse<T>` in `tsf-frontend/src/types/index.ts`):**
```json
{
  "data": [],
  "pagination": {
    "page": 1,
    "limit": 10,
    "total": 42,
    "totalPages": 5
  }
}
```

---

## 5. Database Schema Plan (PostgreSQL + Prisma)

### Core Domain Models

1. **`User`**
   - `id` (UUID), `email` (unique, normalized lowercase), `passwordHash`, `name`, `phone?`, `role` (`DONOR | VOLUNTEER | STAFF | ADMIN` — **default `DONOR`**), `isActive`, `createdAt`, `updatedAt`.

2. **`Donation`** (Strict Separate Ledger Tracking)
   - `id` (UUID), `donationId` (unique string: `TSF-YYYYMMDD-XXXX`)
   - `userId?` (FK → `User`, nullable for guest donations)
   - `cause` (`DASTARKHWAN | RATION | TALEEM | HUNAR | ZAKAT`)
   - `fundType` (`ZAKAT | SADQA | GENERAL`) — **immutable once verified; drives separate accounting ledgers**
   - `frequency` (`ONE_TIME | MONTHLY`)
   - `amountPkr` (Int — whole PKR rupees, min 100, max 10,000,000)
   - `paymentMethod` (`BANK_TRANSFER | JAZZCASH | EASYPAISA | CARD | CASH`)
   - `status` (`PENDING | PROCESSING | COMPLETED | FAILED | REFUNDED`)
   - `donorName`, `donorPhone`, `donorEmail`, `isAnonymous` (Boolean)
   - `bankAccountTag` (`HBL_GENERAL | MEEZAN_ZAKAT | MEEZAN_SADQA`) — auto-assigned from `fundType`!
   - `transactionRef?`, `slipProofUrl?` (donor-uploaded transfer screenshot)
   - `receiptNumber?`, `receiptUrl?`
   - `allocatedProgramme?`, `allocatedAt?`, `distributedAt?`, `fieldProofUrl?` (sanitized photo/challan)
   - `verifiedById?` (FK → `User`), `verifiedAt?`, `adminNotes?`
   - `createdAt`, `updatedAt`

3. **`DonationTimelineEvent`** (1-to-many with `Donation`, powers `/track`)
   - `id`, `donationId` (FK), `stage` (`RECEIVED | ALLOCATED | DISTRIBUTED | PROOF | THANK_YOU`), `title`, `description`, `proofUrl?`, `isCompleted`, `occurredAt`, `createdById?`

4. **`Sponsorship` & `SponsorshipItem`** (Powers `/sponsor-family` modular cart)
   - `Sponsorship`: `id`, `sponsorshipId` (unique: `TSF-SPN-YYYYMMDD-XXXX`), `userId?`, `donorName`, `donorPhone`, `donorEmail`, `isAnonymous`, `frequency` (`MONTHLY | ONE_TIME`), `durationMonths` (Int: `1 | 3 | 6 | 12`), `fundType` (`ZAKAT | SADQA | GENERAL`), `totalAmountPkr` (Int), `paymentMethod`, `status` (`PLEDGED | ACTIVE | PAUSED | COMPLETED | CANCELLED`), `assignedFamilyCode?` (anonymized code e.g. `TSF-FAM-042`, never real name/address), `slipProofUrl?`, `nextDueDate?`, `createdAt`, `updatedAt`.
   - `SponsorshipItem`: `id`, `sponsorshipId` (FK), `packageCode` (`FULL_FAMILY | RATION_BAG | ORPHAN_SUPPORT | TALEEM_STUDENT | HUNAR_TRAINEE | DASTARKHWAN_TABLE`), `packageLabel`, `unitPricePkr`, `quantity`, `subtotalPkr`.

5. **`BeneficiaryApplication`** (Powers `/apply` — HIGH SENSITIVITY PII)
   - `id`, `applicationId` (unique: `TSF-APP-YYYYMMDD-XXXX`)
   - `type` (`RATION | TALEEM | HUNAR`)
   - `status` (`SUBMITTED | UNDER_REVIEW | APPROVED | REJECTED | WAITLISTED`)
   - **Private Fields (ADMIN/STAFF ONLY — NEVER returned publicly):** `fullName`, `cnic` (encrypted or strictly masked outside admin), `phone`, `email?`, `address`, `area`, `familyMembers`, `monthlyIncome`, `rationReason?`, `studentName?`, `institution?`, `course?`, `semester?`, `feeAmountPkr?`, `courseInterest?`, `educationLevel?`, `currentEmployment?`, `feeChallanUrl?`, `cnicDocUrl?`, `incomeProofUrl?`, `utilityBillUrl?`
   - `assignedToId?`, `fieldSurveyNotes?`, `reviewedAt?`, `decidedAt?`, `createdAt`, `updatedAt`

6. **`Volunteer`** (Powers `/volunteer`)
   - `id`, `volunteerId` (unique: `TSF-VOL-YYYYMMDD-XXXX`), `fullName`, `phone`, `email`, `area`, `skills` (`String[]`), `availability` (`WEEKDAY | WEEKEND | BOTH`), `preferredRoles` (`String[]`), `motivation`, `emergencyContact`, `status` (`PENDING | APPROVED | ACTIVE | INACTIVE`), `createdAt`, `updatedAt`.

7. **`ContactMessage`** (Powers `/contact`)
   - `id`, `referenceId` (unique: `TSF-MSG-YYYYMMDD-XXXX`), `name`, `phone`, `email`, `subject` (enum), `message`, `status` (`NEW | IN_PROGRESS | RESOLVED`), `repliedAt?`, `createdAt`.

8. **`AccountabilityConcern`** (Powers `/transparency` Accountability Desk)
   - `id`, `referenceId` (unique: `TSF-CON-YYYYMMDD-XXXX`), `isAnonymous` (Boolean), `reporterName?`, `reporterContact?`, `category` (`DONATION_TRACKING | FIELD_CONDUCT | FINANCIAL_QUERY | BENEFICIARY_FAIRNESS | OTHER`), `donationRef?`, `details`, `status` (`OPEN | INVESTIGATING | RESOLVED`), `resolutionSummary?`, `createdAt`, `updatedAt`.

9. **`NewsletterSubscriber`** (Powers Footer subscription)
   - `id`, `emailOrPhone` (unique normalized), `channel` (`EMAIL | WHATSAPP`), `language` (`en` default), `source`, `isActive`, `subscribedAt`.

10. **Public Content & Ledger Tables (Read-Only Public API, Admin-Editable):**
    - `Programme` (`id`, `slug`, `name`, `shortName`, `costPerUnitPkr`, `unitLabel`, `description`, `eligibility`, `documentsRequired`, `processSteps`, `isActive`)
    - `Campaign` (`id`, `slug`, `title`, `shortDescription`, `description`, `raisedPkr`, `goalPkr`, `supportersCount`, `startDate`, `endDate`, `fundType`, `programmeId?`, `imageUrl`, `isActive`, `isFeatured`)
    - `MonthlyImpactRecord` (`id`, `monthKey` e.g. `"2026-11"`, `monthLabel`, `mealsServed`, `rationBags`, `feesPaid`, `hunarEnrolled`, `hunarEarning`, `zakatInPkr`, `sadqaInPkr`, `generalInPkr`, `programmeSpendPkr`, `operationalSpendPkr`, `isPublished`)
    - `Story` (`id`, `slug`, `displayName` — first name/alias only, `area`, `programmeId`, `beforeText`, `afterText`, `fullStory`, `imageUrl`, `writtenConsentVerified` Boolean, `isPublished`, `publishedAt`)
    - `FaqItem` (`id`, `category`, `question`, `answer`, `sortOrder`, `isPublished`)
    - `NisabRate` (`id`, `goldPerTolaPkr`, `silverPerTolaPkr`, `effectiveDate`, `source`, `updatedById?`)

---

## 6. Complete REST API Specification

### A. System & Health
- `GET /health` AND `GET /api/health` → `{ status: "ok", service: "tsf-backend", db: "connected" | "disconnected", timestamp }`

### B. Authentication (`/api/auth`)
- `POST /api/auth/register` — Zod validated; **always forces `role = 'DONOR'`** (never trusts `req.body.role`); normalizes `email = email.trim().toLowerCase()`; returns `{ user, token }`.
- `POST /api/auth/login` — Rate-limited; verifies bcrypt hash; returns `{ user, token }`.
- `GET /api/auth/me` — `authenticate` middleware; returns current user profile (no `passwordHash`).
- `POST /api/auth/logout` — Clears cookie if used; returns `204`.

### C. Donations & Public Tracking (`/api/donations`, `/api/track`)
- `POST /api/donations` (`optionalAuth`) — Creates pledge/donation; auto-maps `fundType` → verified bank account (`zakat → Meezan Zakat`, `sadqa → Meezan Sadqa`, `general → HBL General`); generates `TSF-YYYYMMDD-XXXX`; seeds initial `RECEIVED` timeline event; returns `{ success: true, donationId, bankAccount, receiptSummary }`.
- `GET /api/donations` (`authenticate`) — Paginated list of authenticated donor's own donations (`?page=1&limit=10`).
- `GET /api/donations/:donationId` (`optionalAuth`) AND `GET /api/track/:donationId` (public, rate-limited) — Returns **sanitized** `DonationTracking` (status, amount, cause, fundType, timeline, sanitized field proof URL). **Never returns donor phone/email unless caller is owner or admin; never returns beneficiary PII.**
- `POST /api/donations/:donationId/proof` (`optionalAuth`, multipart upload) — Attaches bank transfer / JazzCash / Easypaisa slip screenshot (`jpg/png/webp/pdf`, max 5 MB) so admin can verify faster.

### D. Family Sponsorship (`/api/sponsorships`)
- `POST /api/sponsorships` (`optionalAuth`) — Accepts modular cart items (`packageCode`, `quantity`), `durationMonths`, `frequency`, `fundType`, donor details; computes authoritative totals **server-side** (never trust client-sent total!); generates `TSF-SPN-YYYYMMDD-XXXX`; returns bank transfer instructions + WhatsApp confirm payload.
- `GET /api/sponsorships` (`authenticate`) — Lists authenticated sponsor's active/past sponsorships.
- `GET /api/sponsorships/:sponsorshipId` (`optionalAuth`) — Sanitized sponsorship status & assigned anonymized family code (`TSF-FAM-XXX`).
- `PATCH /api/sponsorships/:sponsorshipId` (`authenticate`) — Pause or cancel own recurring sponsorship.

### E. Beneficiary Applications (`/api/applications`)
- `POST /api/applications` (public, rate-limited, multipart `FormData`) — Validates discriminated union (`ration | taleem | hunar`) + optional file uploads (`feeChallan`, `cnicCopy`, `incomeProof`, `utilityBill`); generates `TSF-APP-YYYYMMDD-XXXX`; returns `{ applicationId, status: "submitted", decisionWindowDays: 7 }`.
- `GET /api/applications/:applicationId` (public, rate-limited) — Returns **status & non-PII summary ONLY** (`applicationId`, `type`, `status`, `submittedAt`, `reviewedAt`, `decidedAt`). **Never leaks CNIC, full address, income, or documents publicly.** Full record requires `authenticate + requireRole('STAFF', 'ADMIN')`.

### F. Volunteers, Contact, Accountability Concerns & Newsletter
- `POST /api/volunteers` — Validates Karachi volunteer form; returns `{ volunteerId }`.
- `POST /api/contact` — Validates contact form; returns `{ id: "TSF-MSG-..." }`.
- `POST /api/concerns` — Validates `/transparency` Accountability Concern form (supports `isAnonymous: true`); returns `{ id: "TSF-CON-..." }`.
- `POST /api/newsletter` — Upserts email or WhatsApp number idempotently; returns `201` (or `200` if already subscribed).

### G. Zakat Calculator (`/api/zakat`)
- `GET /api/zakat/nisab` — Returns latest verified `goldPerTola`, `silverPerTola`, `goldNisabPkr` (`7.5 * gold`), `silverNisabPkr` (`52.5 * silver`), `date`.
- `POST /api/zakat/calculate` — Server-side 2.5% Zakat calculation against latest Nisab (`cash + gold + silver + businessAssets + investments + receivables + other - liabilities`).

### H. Public Data & Transparency (`/api/programmes`, `/api/campaigns`, `/api/impact`, `/api/transparency`, `/api/stories`, `/api/faq`)
- `GET /api/programmes` & `GET /api/programmes/:id`
- `GET /api/campaigns?page=&limit=&active=&featured=` & `GET /api/campaigns/:slug`
- `GET /api/impact/stats`, `GET /api/impact/monthly`, `GET /api/impact/annual-report/:year`, `GET /api/impact/annual-report/latest`
- `GET /api/transparency/summary` — Live separate ledger totals (`zakat`, `sadqa`, `general`), programme vs operational % split, Hunar graduate earning ratio, verified bank accounts.
- `GET /api/stories?page=&limit=&programmeId=&featured=` & `GET /api/stories/:slug` (only where `isPublished = true && writtenConsentVerified = true`)
- `GET /api/faq?category=`

### I. AI Chat Proxy (`/api/chat`)
- `POST /api/chat` (`optionalAuth` or `authenticate` — configure per UX; currently `authenticate`) — Validates `{ message, conversationId? }` with Zod; forwards to `AI_SERVICE_URL/chat` with `AbortSignal.timeout(30_000)` and verified `user_id`; returns `{ response, conversation_id, agent }` (and ready to pass through SSE `text/event-stream` once `tsf-ai` adds streaming).
- `GET /api/chat/:id` (`authenticate`) — Proxies to `AI_SERVICE_URL/conversations/:id?userId=...` after validating `:id` format to prevent path traversal/SSRF.

### J. Admin & Trust Governance (`/api/admin/*` — `authenticate` + `requireRole('ADMIN')`)
- `GET /api/admin/donations` & `PATCH /api/admin/donations/:donationId/status` — Verify bank slip, transition status (`PENDING → COMPLETED`), append `DonationTimelineEvent` (`ALLOCATED`, `DISTRIBUTED`, `PROOF`), attach sanitized proof URL.
- `GET /api/admin/sponsorships` & `PATCH /api/admin/sponsorships/:sponsorshipId` — Assign anonymized family code (`TSF-FAM-XXX`), activate/update status.
- `GET /api/admin/applications` & `PATCH /api/admin/applications/:applicationId` — Review full application + documents, approve/reject/waitlist within 7-day SLA.
- `GET /api/admin/concerns` & `PATCH /api/admin/concerns/:id` — Investigate & resolve accountability concerns.
- `POST /api/admin/impact/monthly` — Publish monthly field-verified ledger record.
- `PUT /api/admin/zakat/nisab` — Update gold/silver per-tola PKR rates.

---

## 7. Security, Privacy & TSF Trust Guardrails

1. **Zero Beneficiary PII Leakage:** Public endpoints (`/api/track/*`, `/api/donations/:id`, `/api/applications/:id`, `/api/stories`) MUST NEVER return CNICs, full private addresses, phone numbers, or unconsented names. Use explicit Prisma `select` allowlists — never `res.json(record)` blindly.
2. **Strict Zakat / Sadqa / General Separation:**
   - Zakat donations MUST be tagged `fundType: 'ZAKAT'` and routed exclusively to `MEEZAN_ZAKAT`.
   - Operational/admin overhead expenses MUST NEVER be drawn from the Zakat ledger (only General/Sadqa as permitted by Shariah policy).
   - Server always recomputes sponsorship cart totals and bank account assignment — never trusts client prices or account tags.
3. **No Privilege Escalation:** Public `/api/auth/register` ALWAYS creates `role: 'DONOR'`. Admin accounts are seeded via `prisma/seed.ts` or promoted by an existing `ADMIN` only.
4. **Fail-Fast Secrets:** In `NODE_ENV=production`, server MUST throw and exit at startup if `JWT_SECRET` (min 32 chars) or `DATABASE_URL` is missing.
5. **Input & Upload Hardening:**
   - All request bodies, params, and query strings validated via Zod middleware.
   - `express.json({ limit: '1mb' })`.
   - File uploads restricted by extension + MIME type (`image/jpeg`, `image/png`, `image/webp`, `application/pdf`), max `5 MB`, randomized filenames (never trust original filename).
   - Validate `:id` before interpolating into `AI_SERVICE_URL` fetches (prevent path traversal / SSRF).
6. **Rate Limiting:**
   - Auth (`/api/auth/login`, `/api/auth/register`): 10 req / 15 min per IP.
   - Public forms (`/api/donations`, `/api/sponsorships`, `/api/applications`, `/api/contact`, `/api/concerns`, `/api/volunteers`): 20 req / 15 min per IP.
   - Public tracking (`/api/track/:id`): 60 req / 15 min per IP.
7. **Pakistan Payments Policy:** **No PayPal** (not available for receiving in Pakistan). Support Bank Transfer (HBL/Meezan IBAN), JazzCash, Easypaisa, and PayFast (Phase 6).
8. **Honest Numbers Only:** Impact endpoints serve dated, field-verified database records — never fabricate or auto-inflate counters.

---

## 8. Resolved Scaffold Issues (Completed in Phase 1 — 2026-12-11)

All 8 initial audit issues have been resolved and verified against the compiled `dist/` build:
- ✅ Removed broken `@/*` path aliases in favor of clean relative imports (`node dist/server.js` boots cleanly).
- ✅ Fixed `POST /api/auth/register` privilege escalation (role is hardcoded to `'donor'`; emails normalized lowercase; passwords min 8 chars).
- ✅ Standardized `src/middleware/error.ts` to the exact `{ error: { code, message, details } }` contract expected by `tsf-frontend/src/lib/api.ts`.
- ✅ Split `src/app.ts` and `src/server.ts`, exposed both `GET /health` and `GET /api/health`, added `1mb` JSON body cap and graceful shutdown.
- ✅ Enforced fail-fast `JWT_SECRET` check in production (`src/lib/config.ts`).
- ✅ Added typed `src/types/express.d.ts`, `authenticate`, `optionalAuth`, and `requireRole(...)`.
- ✅ Added `src/middleware/validate.ts` (Zod v4, Express 5 safe) and `src/middleware/rateLimit.ts`.
- ✅ Hardened `src/controllers/chatController.ts` with 30s `AbortSignal.timeout` and conversation ID regex validation.
- ✅ Migrated `src/services/authService.ts` from in-memory `Map` to Prisma `User` table (Phase 2).

---

## 9. Phased Implementation Roadmap

### Phase 1 — Core Hardening & Foundation ✅ COMPLETE (2026-12-11)
- Removed `@/*` path alias crash risk; verified `npx tsc --noEmit`, `npm run build`, and compiled `dist/app.js` runtime smoke tests (12/12 passing, zero warnings).
- Split `src/app.ts` and `src/server.ts`; exposed `/health` and `/api/health`; added `1mb` JSON cap, CORS allowlist (`403 FORBIDDEN`), and graceful shutdown.
- Implemented `src/lib/errors.ts`, `src/middleware/error.ts`, `src/middleware/validate.ts`, `src/middleware/rateLimit.ts`, `src/middleware/auth.ts` (`authenticate`, `optionalAuth`, `requireRole`), `src/lib/id-generator.ts`, `src/services/authService.ts`, and `src/validators/*`.
- Fixed auth role escalation & hardened `chatController.ts`.

### Phase 2 — Database Layer (Prisma 6 + Supabase PostgreSQL) ✅ COMPLETE (2026-12-11)
- Provisioned live Supabase project **`tsf-backend`** (ref: `naqlspbtnreafwiwcori`, region: `ap-south-1`, `ACTIVE_HEALTHY`).
- Applied full 16-table, 19-enum Prisma-synced schema migration (`init_tsf_schema`) with all FK indexes + defense-in-depth Row-Level Security (`REVOKE ALL FROM anon, authenticated`).
- Seeded live baseline data (`4` programmes, `4` campaigns, `5` monthly impact records, `4` FAQs, `1` Nisab rate) and passed Supabase security & performance advisors with **0 errors/warnings**.
- Migrated `src/services/authService.ts` to Prisma `User` table and wired live DB health checks into `/health` & `/api/health`.
- ⏳ **To run locally against Supabase:** Paste the Supabase connection strings (`DATABASE_URL` + `DIRECT_URL`) from Supabase Dashboard → Connect → ORMs → Prisma into `tsf-backend/.env`.

### Phase 3 — Core Trust APIs (Donations, Sponsorships & Tracking) ✅ COMPLETE (2026-12-11)
- Built `src/lib/tsf-catalog.ts` (server-authoritative bank routing & sponsorship package pricing).
- Built `POST /api/donations`, `GET /api/donations`, `GET /api/donations/:donationId`, `GET /api/track/:donationId`, `POST /api/donations/:donationId/proof` with strict Zakat/Sadqa/General ledger enforcement and sanitized public timeline views.
- Built `POST /api/sponsorships`, `GET /api/sponsorships`, `GET /api/sponsorships/:sponsorshipId`, `PATCH /api/sponsorships/:sponsorshipId` with server-computed cart totals and Zakat-eligibility enforcement.

### Phase 4 — Intake, Community & Zakat APIs ✅ COMPLETE (2026-12-11)
- Built `POST /api/contact`, `POST /api/concerns` (anonymous-safe Accountability Desk), `POST /api/newsletter` (idempotent email/WhatsApp upsert), `POST /api/volunteers`, `POST /api/applications`, and PII-protected `GET /api/applications/:applicationId`.
- Built `GET /api/zakat/nisab` and `POST /api/zakat/calculate` (server-side 2.5% calculation against live Silver/Gold Nisab).

### Phase 5 — Public Transparency/Impact & Admin Governance APIs ✅ COMPLETE (2026-12-11)
- Built `GET /api/programmes`, `GET /api/programmes/:id`, `GET /api/campaigns`, `GET /api/campaigns/:slug`, `GET /api/impact/stats`, `GET /api/impact/monthly`, `GET /api/transparency/summary`, consent-filtered `GET /api/stories` / `:slug`, and `GET /api/faq`.
- Built RBAC-protected `/api/admin/*` governance endpoints (donations verification + timeline events, sponsorship family-code assignment, beneficiary application review, concern resolution, monthly impact ledger publishing, Nisab rate updates).
- Next: Wire `tsf-frontend` forms & pages to live `http://localhost:3001` endpoints + add automated Vitest/Supertest suite and multipart file upload (`multer` + Supabase Storage).

### Phase 6 — Live Payments & Notifications (Post-Legal/Bank Signoff)
- Integrate JazzCash, Easypaisa, and PayFast webhooks with HMAC signature verification and idempotent transaction keys.
- Generate downloadable PDF receipts (`TSF-YYYYMMDD-XXXX`) and send WhatsApp/SMS/Email confirmations.
- Add SSE streaming pass-through on `POST /api/chat` once `tsf-ai` implements token streaming.

---

## 10. Environment Variables (`.env.example`)

```env
PORT=3001
NODE_ENV=development
FRONTEND_URL=http://localhost:3000
AI_SERVICE_URL=http://localhost:8000

# Database (Phase 2 — PostgreSQL)
DATABASE_URL=postgresql://postgres:password@localhost:5432/tsf_db?schema=public

# Auth / Security (min 32 chars in production)
JWT_SECRET=change-this-to-a-long-random-secret-in-production
JWT_EXPIRES_IN=7d
BCRYPT_SALT_ROUNDS=12

# Storage (Phase 3/4 — local in dev, R2/S3 in prod)
UPLOAD_DIR=./uploads
MAX_UPLOAD_MB=5
```

Never commit real `.env` files (already gitignored in both `TSF/.gitignore` and `tsf-backend/.gitignore`).

---

## 11. Commands

| Command | Purpose |
|---------|---------|
| `npm run dev` | Start Express dev server (`nodemon` + `ts-node`) on `http://localhost:3001` |
| `npm run build` | Compile TypeScript → `dist/` (and resolve path aliases once configured) |
| `npm start` | Run compiled production server (`node dist/server.js`) |
| `npx tsc --noEmit` | Fast TypeScript strict check |
| `npx prisma migrate dev` | Apply schema migrations locally (Phase 2+) |
| `npx prisma db seed` | Seed programmes, impact records, Nisab, and admin user (Phase 2+) |
| `npm test` | Run Vitest + Supertest suite (Phase 5+) |

---

## 12. Session Rules

1. Read this `CLAUDE.md` first before editing any backend file.
2. Never put business logic or Prisma queries inside `controllers/` — keep controllers thin and put domain rules in `services/`.
3. Every new endpoint must have a Zod validator in `src/validators/` and return errors in the standard `{ error: { code, message, details } }` format.
4. Always verify `npx tsc --noEmit` AND `npm run build` (plus boot test) before finishing a phase.
5. Update Section 8 / Section 9 of this file whenever a bug is fixed or a phase is completed.
