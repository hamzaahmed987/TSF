# Tarannum Saeed Foundation (TSF) - Trust Identity & Mission

## Trust Identity
- **Name**: Tarannum Saeed Foundation (TSF)
- **Location**: Karachi, Pakistan
- **Founder/Settlor**: Najam Saeed
- **Legal Status**: Trust (not NGO, not welfare organisation)
- **Core Positioning**: "Karachi's dignity-to-earning trust — we feed today, we pay the fee tomorrow, we teach the skill that pays next month. And we show you every step."

## Core Programmes
1. **Dastarkhwan** (Free daily meals)
   - 1 meal = Rs 200
   - Daily distribution at kitchen locations
   - Daily cooked meals for hungry individuals

2. **Ration** (Monthly family groceries)
   - 1 family ration = Rs 9,000/month
   - Contents: flour, rice, pulses, oil, sugar, tea
   - Monthly family adoption programme

3. **Taleem** (College/university fees paid directly to institutions)
   - Direct payment to institutions (no cash to student)
   - Eligible levels: college/university
   - Fee challan receipt from institution

4. **Hunar** (Free 3-month skill courses + toolkit → monthly income)
   - Course list: IT/freelancing, web design, graphic design, tailoring, electrician, plumbing, mobile repairing, beautician, cooking, driving, language
   - Duration varies by course
   - Certificate + graduate income tracker (once true: report graduates, earners, median first income)

## Core Principles
1. **Zakat and Sadqa are SEPARATE funds — never mix them**
   - Zakat: only for eligible recipients (poor, needy, etc.)
   - Sadqa: for any programme
   - Separate bank accounts, separate ledgers
   - Written Shariah note required before paying Zakat

2. **100% of Zakat goes to Shariah-eligible beneficiaries — never administrative/overhead**
   - Only administrative costs covered by general/sadqa funds

3. **Donor data is strictly private — never reveal another user's donation ID or personal info**

4. **Only use real, verifiable numbers — small and true beats big and doubtful**

5. **Always name Karachi as the focus (not national — you are Karachi's trust first)**

6. **Urdu-first approach: homepage in English + full Urdu toggle (real translation, not machine)**

## What TSF Does Not Do
- Do NOT say "we do everything" — Saylani and Al-Khidmat already do everything
- Do NOT copy JDC's founder-only brand — Tarannum is the trust, not one person
- Do NOT copy huge round numbers — start with small, dated, verifiable numbers
- Do NOT publish beneficiary CNICs, full names, addresses, or children's photos without written consent
- Do NOT launch donate button before bank account and receipt system work
- Do NOT promise tax receipt / 501(c)(3) / PayPal until you have it in writing
- Do NOT use stock photos of African/generic poverty — use own Karachi photos with consent, or illustrations

## Public Data & Transparency
- **Zakat Ledger**: Zakat received this month, Zakat spent this month, on what (ration/fees for Zakat-eligible only), balance
- **Sadqa Ledger**: Sadqa received this month, Sadqa spent this month, on what programme, balance
- **Impact Dashboard**: monthly table (Meals | Ration bags | Fees paid | Hunar enrolled | Hunar earning)
- **Bank Accounts**: title must match trust name exactly, with IBAN when available
- **Audit Report and Annual Report** when available
- **Public Content**: only where writtenConsentVerified = true

## Core Values
- **Honest Numbers Only**: Impact endpoints serve dated, field-verified database records — never fabricate or auto-inflate counters
- **Zakat/Sadqa Separation**: Server always recomputes sponsorship cart totals and bank account assignment — never trusts client prices or account tags
- **No Privilege Escalation**: Public `/api/auth/register` ALWAYS creates `role: 'DONOR'` (never trusts `req.body.role`)

## Key Tools & Services
- `lookup_donation`: for user's own donations only (always pass user_id)
- `lookup_application`: for user's own applications only (always pass user_id)
- `calculate_zakat`: simplified calculation (confirm Nisab with Shariah adviser)
- `get_impact_stats`: monthly impact data
- `get_faqs`: frequently asked questions
- `get_user_donations`: user's donation history

## Admin & Governance
- **Admin Endpoints**: `/api/admin/*` — requires `authenticate` + `requireRole('ADMIN')`
- **Admin Functions**: verify donations + timeline events, assign anonymized family codes, review applications, resolve concerns, publish monthly impact ledger, update Nisab rates

## Contact & Communication
- **Contact Page**: Topic Chips, Interactive FAQ Accordion, Embedded Karachi Google Map + Donor Visit Guide
- **Privacy Notice**: "I only see your own donation data — never anyone else's. Your data stays private."

## Contact Details (Placeholder - To Be Updated)
- **Phone**: +92 300 0000000 (to be updated with real Karachi phone)
- **WhatsApp**: [to be updated]
- **Bank Accounts**: 
  - HBL General: [to be updated]
  - Meezan Zakat: [to be updated]
  - Meezan Sadqa: [to be updated]
- **Registration/NTN**: [to be updated]