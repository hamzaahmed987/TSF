# Tarannum Saeed Foundation — Trust Website: A–Z Roadmap
## How JDC, Saylani & Pakistan's Top Trusts Actually Work Online — And How To Beat Them

**For:** Tarannum Saeed Foundation, Karachi — Settlor: Najam Saeed
**Programmes:** Tarannum Dastarkhwan (free food) · Tarannum Ration (monthly ration) · Tarannum Taleem (college / university fees) · Tarannum Hunar (earning / skill courses)
**Date:** 9 December 2026  
**Research date:** Live sites checked 9 Dec 2026 — numbers below are what those sites published on that day. They change. Do not copy a number as your own.  
**Build Progress Update (11 Dec 2026):** Frontend MVP + Donation/Sponsorship UI is built in `tsf-frontend/` (Next.js 16 + Tailwind v4, **Classic Trust Navy/Sky/White**, **English-only** per client decision, fusing JDC visual craft with Saylani sponsorship/donation UX). Implemented & build-verified (`18/18` routes): `/`, `/programmes`, `/programmes/[id]` (`dastarkhwan`, `ration`, `taleem`, `hunar`), `/about`, `/impact` (with Graduate Income Tracker + CSV export), `/transparency`, `/contact`, `/sponsor-family`, and `/donate` (with interactive 2.5% Zakat Calculator). Remaining frontend utility pages: `/track`, `/apply`, `/volunteer`. Live payment gateways, real Trust bank details, and legal/Shariah sign-offs remain gated on Phase 0 below.

> **One rule before anything else:** Do not collect a single rupee through the website until the trust is registered, has its NTN, a trust bank account, and Sindh Charity Commission registration in process. Every big trust below puts its registration / audit / tax certificate on the site for a reason — that page is what makes a stranger trust you with money. The website is Phase 2. Registration is Phase 1.

---

## 1. Executive Summary — The Pattern, In One Page

Every top Pakistani trust website is built to do **3 jobs in 10 seconds**:

1. **Make me feel it** — one hungry child / one mother / one student, not a crowd.
2. **Make me trust it** — a big number, a registration, a founder, a real address.
3. **Make me pay in 3 clicks** — a cause, an amount, a payment method. No account creation first.

They all do it with the same skeleton:

**Hero + Donate button → Live Appeal → Impact counters → Programmes grid → One story → Transparency footer → Bank accounts**

The difference is *what* they sell:

| Trust | What it really sells | Its one-line hook |
|---|---|---|
| **Saylani** | Scale — "Pakistan's largest NGO" | 250,000 meals a day, 1,500,000 lives a year |
| **JDC** | Founder + emergency response | Zafar Abbas, 1024 helpline, 89 projects, free dialysis / IT City |
| **Al-Khidmat** | System + exact price per item | Sponsor an orphan for Rs 5,500/month, a wheelchair for Rs 22,500 |
| **Edhi** | Legacy + cause crowdfunding | Raised Rs 2,355,977 of Rs 60,000,000 for Bilquis Hospital — progress bar |
| **Akhuwat** | One proof number | Rs 387 billion disbursed interest-free, 88.87% recovery |
| **Chhipa** | Speed in an emergency | Ambulance / 1020, Dastarkhwan, Kitchen |

**Your opening is not scale.** You cannot out-scale Saylani on day one, and you should not try. Your opening is **traceability**:

> *Saylani feeds 250,000 people. Tarannum shows you the 50 families you fed this month — by name of area, by ration bag, by fee challan, by graduate's first salary.*

That is the whole strategy of this document. Everything below is built to make that true, and to make it visible on the website.

---

## 2. Deep Dive — What Each Site Actually Showcases

### 2.1 Saylani Welfare — saylaniwelfare.com
**Founded:** 1999, Bahadurabad, Karachi. **Claim:** Pakistan's largest NGO.

**Homepage, top to bottom (checked 9 Dec 2026):**
- Top bar: English selector, **Be a Sponsor** + **Donate Now** — always visible.
- Hero: "Welcome to Saylani Welfare International Trust" + "free daily meals to underprivileged families across 63+ areas."
- **Live Appeals** — current campaigns as cards, each with its own donate button.
- **Quick Donate** — pick a cause, pick an amount, pay. No long form first.
- **Our Impact In Numbers:** 1,500,000 lives served every year · 250,000 people fed daily · 12,000 family adoptions every month · 400,000 students taught annually. Plus: "Join us in serving nearly 450,000 underprivileged people daily."
- **What We Are Doing / Our Initiatives** — Services split into 4 pillars:
  - **Health:** hospitals, clinics, blood bank, Mother & Child Care, lab, X-ray, mobile clinic, Old Age Home
  - **Education:** Saylani Schooling System, Online Quran Academy, Madarsa, **SMIT Program, PIAIC**, Vocational Training, Scholarships — SMIT alone is quoted at 200,000+ students
  - **Food:** Daily Dastarkhwan, Mobile Food Units, Ramadan, Sadqa Meat, Roti Bank, Ration Support
  - **Social:** Langar Khana, Panah Gaah, Koi Bhooka Na Soye Ga, Kifalat, Asaan Rozgar, Wedding Support, Utility Bill support
- Testimonials, Blogs, Media Updates, Latest News.
- Footer: A-25 Bahadurabad Chowrangi, Karachi · info@saylaniwelfare.com · UAN 111-729-526 · USA +1 337 337 2370 · UK (+44) 115 970 6256 · Canada +1 888 572 3485 · Newsletter signup.

**Donation strategy — this is the clever part:**
- **Donation by package, not by rupee.** `/donate/welfare`, `/donate/childrens-education`, `/donate/medical`, `/donate/sadqa-jaria`, `/donate/old-age-home` — each is a separate landing page.
- **Sponsorship pricing:** Children's Education — Rs 3,500 one-time / Rs 3,500/month / Rs 40,000/year. Old Age Home — ~Rs 25,000/month per elder. Food — from Rs 300. Sadqa — from Rs 1,000.
- **Zakat / Sadqa / Wajiba kept separate.** Shariah-compliant segregated accounts, mentioned explicitly. That matters to Pakistani donors more than any design trick.
- **Recurring is pushed.** Monthly sponsorship is presented next to one-time, not hidden.
- **Diaspora first-class.** Separate USA / UK / Canada numbers and a US 501(c)(3) entity. Overseas Pakistanis are a major donor base.
- **Donor receipt:** after payment, a DN Number e.g. `ONLINE-PK-1126-093128` and amount, with "Back to Home". Receipt = trust.

**Design:** Modern, clean, green/white, large numbers, card grid. Fast, mobile-first. Lots of pages, but navigation is by *cause*, not by department.

**Weaknesses to learn from:**
- So big it feels impersonal — you never see *your* Rs 3,500 child.
- Many programmes compete with each other on the same page. A new visitor does not know where to start.
- Impact numbers are huge and round — credible because of 26 years of history, not credible if a new trust copies them.

**Steal this:** Quick Donate box on the homepage, sponsorship packages with a fixed monthly price, separate Zakat flow, diaspora numbers in the footer, receipt number after donation.

---

### 2.2 JDC Foundation Pakistan — jdcwelfare.org
**Founded:** 2009, from a small camp at Aisha Manzil, Karachi. **Founder:** Zafar Abbas. **Head office:** B-24, Federal B Area, Ancholi Block 20, Gulberg Town, Karachi · (021) 36341059 · info@jdcwelfare.org · Helpline **1024**.

**Homepage, top to bottom (checked 9 Dec 2026):**
- Hero: "Your Donation is just a click away" + "For International Donors" section.
- "Help is Our Main Goal" — "dedicated to serve humanity without any discrimination of caste, creed, and/or color."
- About: started 2009 in rescue / disaster management, now **89 successful projects** in health, poverty alleviation, disaster management, food, shelter, education.
- Claim: **"More than 300,000 people are benefited daily"** and **"over 100,000 meals daily"** via Free Dastarkhwan.
- **Our Projects** grid: Ambulances, Dastarkhwan, Old Age Home, School, Dialysis Center, Mobile Restaurants, Health Care, Educational Centers, Free Mortuary, Free Transport, Free Mayyat Bus, Kidney Center.
- **Our Sponsors / Founder Profile:** Zafar Abbas presented as "The Distinguished Eminent Social Worker" — founder-led trust, very personal.
- **Media Updates** — video / news led, not text led.
- **Our Campaigns** — deep menu, grouped by type:
  - Flood Relief Fund
  - Health: Free Dialysis Center, Free Diagnostic Lab, Free COVID-19 Hospital, Dialysis Centers in Sialkot / Faisalabad, Vaccination Drive
  - Education: Free Education in Karachi, JDC Free School, **JDC Free IT City (40+ courses)**
  - Food: Free Dastarkhwan, Free Mobile Restaurant
  - Social Welfare: Ambulance Services
  - Shelter: Orphanage House, JDC Old Age Homes
  - Religious: Zakat, Fitra
- Footer menu also lists: **Audit Reports · Tax Certificate · Shariah compliance** — trust signals in the navigation itself.
- Sticky mobile bar: Home · Call · Menu · WhatsApp · Donation. WhatsApp number 0333-0404043 is prominent.

**Donation strategy:**
- **Campaign-led, not programme-led.** You donate to a *named campaign* (e.g. Free Dialysis Center, Flood Relief), each with its own story page and a "Donate For [X]" button.
- **Free, big, visible services as proof:** Pakistan's first free diagnostic lab at Numaish, free dialysis centres (goal: 50 centres in Karachi, first in Liaquatabad catering to 600 patients/month, "no cash counter"), Free IT City with 40+ free courses.
- **Founder as the brand.** People donate to Zafar Abbas as much as to JDC. Media updates are founder-led.
- **USA arm:** "Donate to JDC Welfare Foundation USA" — separate overseas route.

**Design:** WordPress, older, busier. Red / dark header, lots of text, repeated footer copy ("A decade ago, JDC Foundation..." appears 3+ times on the homepage). Mobile menu is the main navigation.

**Weaknesses — important, do not copy these:**
- **Homepage project counters show 0** — "Ambulances, 0, Dastarkhuan, 0, Old Age Home, 0..." on the live site on 9 Dec 2026. A broken counter destroys trust faster than no counter.
- Repeated, stale copy in the footer. Feels unmaintained in places despite huge real-world work.
- Too many campaigns in one dropdown — a donor gets lost.
- No live progress bar on most campaigns, no "your donation did X" follow-up visible on site.

**Steal this:** Founder story with a face, a short memorable helpline number, WhatsApp as a donate/contact channel, Audit / Tax / Shariah pages in the main menu, one flagship free service (for you: Free IT / Hunar courses) as the hero proof, campaign pages with a human story.

---

### 2.3 Al-Khidmat Foundation — alkhidmat.org
**Founded:** 1990, Lahore. **Claim:** leading charity, 135 districts, 80,000 volunteers.

**Homepage (checked 9 Dec 2026):**
- **"Your Impact In 2025"** — right at the top, as a dashboard, not as a slogan:
  24,640,000 lives impacted · 281,240 food packs · 376,411 meat packs · 25,809 water projects · 34,113 orphans sponsored · 24 Aghosh Homes · 57 hospitals · 296 ambulances · 80,000 volunteers · Rs 866,000,000 loan portfolio · 1,569 academic scholarships · 60 schools
- **Who We Are** — network of volunteers, donors, media, civil society.
- **Programmes as tiles:** Disaster Management · Health Services · Education · WASH · Orphan Care · **Bano Qabil Program** (flagship IT / skill programme) · Islamic Microfinance · Community Services
- **Featured Causes / News:** dated, specific — "Alkhidmat Delivers Food to 2,000 Flood Hit Families in Kasur — 3 Oct 2025", "Spends Rs 1.10 Billion on Flood Relief — 26 Sep 2025", Gaza work, World Water Day.
- **Get Involved:** Become Volunteer · Bank Transfer (list of banks) · Doorstep Collection (0800 44 44 8 — call and they collect a cheque).
- **State of the art Projects:** Aghosh College Murree, Alkhidmat Hospital Tharparkar, Mobile Health Unit, Submersible Water Pump, Aghosh Hostel Sheikhupura.

**Donation strategy — the most *priced* of all:**
- Every programme page lists **exact packages with exact PKR prices and what they buy**:
  - Orphan: Rs 5,500/month · Rs 66,000/year · Educational Kit Rs 5,000
  - Food pack: Rs 10,000/month · Dastarkhwan cooked food: Rs 20,000
  - Wheelchair: Rs 22,500 · Electric wheelchair: Rs 200,000 · Sewing machine: Rs 22,000 · Marriage Gift Box: Rs 75,000 · Winter Package: Rs 7,000 · Masjid construction: Rs 6,000,000
  - Education: School supplies Rs 4,000 · Scholarship Rs 108,000/year · Child Protection Centre Rs 42,000/year
  - Health: Ambulance Rs 10,000,000 · Hospital 100–120 beds Rs 600,000,000 · Thalassemia patient Rs 240,000/year · Medical camp Rs 100,000
- **Success Stories & Operations** under each programme — proof after price.
- **Seasonal / emergency appeals** are separate and time-bound: Flood Relief, Gaza, Ramadan Fidya Rs 600 / Kaffarah Rs 18,000 / Fitrana Rs 600 per person, Qurbani — 10,491 animals in 2025, meat to 2.2 million beneficiaries.
- Volunteer is treated as a product: "Our Volunteers, Our Hero" — a whole homepage section.

**Design:** Modern Next.js site, clean, icon-led, fast. Programme pages are long, structured the same way every time: problem → packages → focus areas → stories. That consistency is the strategy.

**Steal this:** A yearly impact dashboard at the top, exact-price packages ("Rs X buys Y"), a flagship skill programme name (Bano Qabil — you need a named Hunar brand), dated news with real numbers, doorstep collection / bank transfer as an alternative to online card payment.

---

### 2.4 Edhi Foundation — edhi.org
**Founded:** Abdul Sattar Edhi, Karachi. **The legacy brand.**

**Homepage (checked 9 Dec 2026):**
- **Donate For Recent Causes** — first thing: a live campaign card with **Raised: PKR 2,355,977.05 · 4% · Goal: PKR 60,000,000 · Supporters: 521 · Created 2026-01-12 · End 2026-12-31** for Bilquis Edhi Hospital. Progress bar is the hero.
- "Dedicated to Serving the Underserved" — donations from Rs 5 to hundreds of thousands, "the people who have the least, give the most."
- **Help Us Change More Lives Together** — 200+ infant support · 140+ homeless shelters · 1,800+ emergency vehicles · 100+ international aid.
- **Founder profiles as history:** Abdul Sattar Edhi (born 1928, Bantva), Bilquis Bano Edhi (Hilal-e-Imtiaz, Lenin Peace Prize, Ramon Magsaysay 1986), Faisal Edhi (current head). Long, emotional founder stories with "Read More".
- **Honours / Awards** section.
- Footer: Appeals — Sadqa · Zakat · Fidya and Fitrana · Lillah. Services — Ambulance, Educational, Graveyard, Children. Company — About, Contact, **Calculate Zakat**, Media, Downloads. Contact: info@edhi.org, +92 (21) 32413232.

**Donation strategy:**
- **Cause crowdfunding, not general donation.** One hospital, one goal, one progress bar, one deadline. Urgency is built in.
- **Zakat Calculator as a tool** — a donor comes to calculate, stays to donate. Very smart, almost no other Pakistani trust does this well on its own site.
- **Small-donor dignity:** explicitly says Rs 5 counts. That line has built Edhi for 70 years.
- **Legacy as trust:** no need for flashy counters — the name *is* the trust signal.

**Steal this:** A progress-bar campaign for one big build (for you: first Dastarkhwan kitchen, or first Hunar centre), a Zakat Calculator page, a "Rs 100 also counts" line, founder story told as a human story, not a CV.

**Do not copy:** The site itself is older / Odoo-based, slower, and less mobile-polished than Saylani / Al-Khidmat. Legacy covers it. You do not have legacy yet.

---

### 2.5 Akhuwat — akhuwat.org.pk
**Founded:** 2001, Dr Muhammad Amjad Saqib, Lahore. **Model:** interest-free microfinance + free education.

**Homepage (checked 9 Dec 2026):**
- Warning banner at the very top: **"To apply for a loan, visit your nearest Akhuwat branch or call 042-111-448-464. Akhuwat does not offer loans online."** — anti-fraud as a homepage feature. That tells you how much trust matters.
- **Impact in Numbers, dated:** **387B PKR disbursed in interest-free loans · 3.4M+ beneficiaries · 88.87% recovery rate · Data as of Oct 31, 2026.** Dated numbers are more believable than round numbers.
- Programmes: Interest-free Microfinance, Fee-free Education, Community Development, Inclusion of Marginalised Communities (Khwajasira Support, Clothes Bank, Health Services).
- **Message from the Founder** — Dr Amjad Saqib, with photo and quote about dignity.
- Media: Blog + Videos, e.g. "47 Students of Akhuwat College Kasur Secure Admission to Prestigious Universities", differently-abled heroes, book *Mawakhat*.
- FAQs answer the scam question directly, list 890+ branches in 440+ cities.
- Donate is on a **separate subdomain: donate.akhuwat.org.pk**, plus Akhuwat USA / UK / Australia for overseas.
- Footer shows SECP registration badge.

**Donation strategy:**
- **One number proves the model.** Recovery rate 88.87% is the whole pitch: your money comes back and is lent again. No other trust can say that.
- **Separation:** information site vs donation site. The donation site is a clean funnel, the main site is a story site.
- **Education as the second proof:** Akhuwat College, PATH (Poverty Alleviation Through Higher Education) — students getting into top universities.

**Steal this:** Date-stamp every impact number ("as of 30 Nov 2026"), put the anti-scam warning on the site from day one, separate the donate flow from the story site, use *one* proof number per programme (e.g. "92% of Hunar graduates earning within 3 months" — once true, never before).

---

### 2.6 Chhipa Welfare Association — chhipa.org
**Founded:** 2007, Ramzan Chhipa, Karachi. **Helpline 1020 / 111-92-1020.**

**What it showcases:**
- Ambulance fleet first — the fastest visual identifier. Then Chhipa Dastarkhwan, Chhipa Kitchen, Chhipa Jhoola (cradle for abandoned babies), Mobile Morgue, New Born Home, Women Shelter Home, Orphanage, Old Age Home.
- Head office: Shahrah-e-Faisal, Karachi. Donations via card, bank transfer, JazzCash, Easypaisa.
- Brand is **emergency + Karachi streets**. You call Chhipa when something has happened *now*.

**Steal this:** A short, memorable helpline / WhatsApp number on every page, ambulance-style urgency for Ramadan / flood appeals only — not for everything, or urgency dies.

---

### 2.7 The specialists — learn from them, don't copy them
- **The Citizens Foundation (TCF, tcf.org.pk):** one cause, one unit — sponsor *one child's* education. Cleanest sponsorship model in Pakistan.
- **Transparent Hands:** one patient, one surgery, one cost, one photo, one result. The most traceable donation model in Pakistan. This is the closest model to what Tarannum should build for Taleem.
- **Shaukat Khanum:** hospital + Zakat, with a hospital you can visit. Physical proof beats a website.

---

## 3. Comparison Table — At A Glance

|  | Saylani | JDC | Al-Khidmat | Edhi | Akhuwat |
|---|---|---|---|---|---|
| **Founded / HQ** | 1999, Karachi | 2009, Karachi | 1990, Lahore | Edhi, Karachi | 2001, Lahore |
| **Homepage hook** | Scale + Live Appeals | Founder + "Donation is a click away" | 2025 Impact dashboard | Progress-bar cause | Dated impact numbers |
| **Donate in** | 2–3 clicks, Quick Donate box | Campaign page → Donate form | Package → Donate | Cause card → Donate | Separate donate subdomain |
| **Sponsorship** | Child Rs 3,500/mo, Elder Rs 25,000/mo, Family 12,000/mo | Orphanage / Dialysis / IT City | Orphan Rs 5,500/mo, many exact prices | Hospital Rs 60M goal | Loan reuse, recovery 88.87% |
| **Zakat** | Separate Wajiba account | Zakat / Fitra pages | Separate Zakat projects | Zakat Calculator | Zakat for loans |
| **Overseas** | USA / UK / Canada numbers + 501(c)(3) | USA arm | International appeals | UK arm | USA / UK / Australia |
| **Trust page** | About + contact | Audit Reports / Tax Cert / Shariah | Annual reports, 80k volunteers | Awards, founder history | SECP badge, dated data |
| **Mobile** | Strong, app too | Sticky WhatsApp / Donate bar | Strong | Weaker, older | Clean, FAQ-led |
| **Urdu** | Limited on main site | Limited | Limited | Limited | Limited |
| **Weak spot** | Impersonal at scale | Counters showing 0, stale copy | Too many programmes | Old design | Loan scam confusion |

**Common gaps in ALL of them — your opening:**
1. No donor can see *their* money's journey after payment, except a receipt number.
2. No beneficiary can apply online and track their application.
3. No Urdu-first experience — all are English-first for an Urdu-speaking donor base.
4. No live, verifiable, dated kitchen / ration / class counter that updates daily.
5. No graduate income proof for skill courses — they show enrolment, not earning.
6. No WhatsApp donate in 2 taps — WhatsApp is a link, not a checkout.

---

## 4. Their Specific Web Strategies — The Psychology

### 4.1 Sell a unit, not a donation
Nobody donates to "welfare". They donate to *one meal, one ration bag, one child's fee, one sewing machine*. Al-Khidmat lists the price of a wheelchair. Saylani lists Rs 3,500 for one child. Transparent Hands lists one surgery. **Tarannum rule: every donate button must answer "What does my Rs X buy, for whom, for how long?" in one line.**

### 4.2 Sponsorship > one-time donation
Monthly sponsor is worth 12× a one-time donor and costs less to keep. Saylani pushes "Monthly Sponsorship Rs 3,500/month" next to one-time. Akhuwat's loan revolves. **Tarannum rule: default the toggle to Monthly, with One-time as the second option — but never hide one-time.**

### 4.3 Zakat is a separate product
Pakistani donors ask first: "Is my Zakat valid here?" Saylani, JDC, Al-Khidmat and Edhi all separate Zakat / Wajiba from Sadqa / general. They publish Shariah compliance and keep separate bank accounts. **Tarannum rule: two ledgers, two bank accounts, two donate flows — Zakat and Sadqa — from launch. Publish the Shariah note. Do not mix them in one "Donate" button.**

### 4.4 Founder = trust, but only if the founder is visible
JDC is Zafar Abbas. Edhi *was* Edhi. Akhuwat is Dr Amjad Saqib. Saylani is the exception — it is big enough to be the brand. **Tarannum rule: Najam Saeed must have a real Founder page — photo, story, why Tarannum, what he will *not* do with money — not a CV. One honest video (2 minutes, phone-shot is fine) beats a 10-page About.**

### 4.5 Progress bar > paragraph
Edhi's 4% bar for a Rs 60M hospital does more than a page of text. **Tarannum rule: every campaign has Raised / Goal / Supporters / Days left / Progress bar, updated at least weekly. Never show a 0 or a fake number — if a campaign is new, show "Just launched — be the first donor" instead of 0%.**

### 4.6 Diaspora is a separate audience
USA / UK / Canada / Gulf numbers, USD / GBP pricing, Roshan Digital Account, separate overseas entity. **Tarannum rule: from Phase 2, show PKR + USD + GBP on the donate page, and a WhatsApp number for overseas donors. Do not promise a US 501(c)(3) until you have one.**

### 4.7 Seasonal calendar drives 60%+ of giving
Ramadan (Zakat, Fitra, Fidya, Iftar, Ration), Qurbani, Winter, Flood / Emergency. All big sites rebuild their homepage for Ramadan. **Tarannum rule: build a Campaign template now, so Ramadan 2027 (expected Feb–Mar 2027 — confirm dates nearer the time) is a 1-day switch, not a rebuild.**

### 4.8 Trust is a page, not a logo
Audit Reports, Tax Certificate, Shariah Compliance, Registration No., Board, Annual Report, Bank Accounts — JDC puts three of these in its main menu. Al-Khidmat publishes impact by year. Akhuwat date-stamps data and shows SECP. **Tarannum rule: Transparency page is a top-level menu item, not a footer link.**

---

## 5. Tarannum Saeed Foundation — How To Be Different And Better

### 5.1 Positioning (one sentence)
**"Karachi's dignity-to-earning trust — we feed today, we pay the fee tomorrow, we teach the skill that pays next month. And we show you every step."**

Do not say "we do everything". Saylani and Al-Khidmat already do everything. You do **4 things, in order, for the same family**:

```
Hungry today  →  Dastarkhwan meal
Hungry every month  →  Ration bag
Child cannot pay fee  →  Taleem — fee paid DIRECT to college / university
Adult cannot earn  →  Hunar — free course → first income
```

That journey — **Meal → Ration → Fee → Income** — is your brand. No other trust tells it as one family's journey on one page.

### 5.2 The 7 differentiators (build these, in this order)

**1. Track Your Donation — the killer feature**
After donation, donor gets a Donation ID (like Saylani's DN Number, but useful). On `/track?id=TSF-XXXX` they see: amount → programme → date of distribution → area (not full name / CNIC of beneficiary — privacy) → photo of the distribution / fee challan (with consent, faces blurred if needed). Start manual: update the tracker weekly from a Google Sheet. Automate later. *Never fake a tracker. If it is manual, say "Updated every Friday".*

**2. Fee paid direct to the institution — Taleem proof**
For Taleem, money never goes to the student as cash on the website story. Show: university / college name, fee challan (student name masked), receipt from institution, semester result. This is Transparent Hands logic applied to education. Donors trust it because the money cannot be diverted.

**3. Hunar Graduate Income Tracker**
Do not report "500 students trained". Report, once true: "127 graduates, 84 earning, median first income Rs 28,000/month, in tailoring / mobile repair / freelancing / electrician". One graduate story per month with *before → course → first order / job*. This is what no one else publishes.

**4. Family Adoption with a monthly update**
Sponsor a family for ration: Rs 9,000/month (proposed — confirm against actual ration cost, see §7). Sponsor gets a 2-line WhatsApp / email update monthly: "Your family in Lyari received ration on 12 Dec — flour, rice, oil, pulses, tea, sugar." No photos of faces without written consent.

**5. Zakat Ledger, public and separate**
A public page: Zakat received this month, Zakat spent this month, on what (ration / fees for Zakat-eligible only), balance. Sadqa ledger separate. Updated monthly. This is radical transparency — Al-Khidmat and Saylani imply it, no one shows it as a live ledger for a small trust.

**6. Urdu-first, Karachi-first**
Homepage in English + a full Urdu toggle (not Google Translate — real Urdu copy). Karachi areas named: Lyari, Orangi, Korangi, Malir, Gulistan-e-Johar, Federal B Area, Liaquatabad, etc. Donors give to *their* city. Saylani / JDC are national; you are Karachi's trust first, then Pakistan.

**7. Apply for Help — beneficiary portal**
A form no big trust does well: "I need ration / fee help / a course". Steps: 1) Basic details 2) Income proof / student card upload 3) Verification visit 4) Decision in 7 days, tracked by Application ID. Publish the eligibility rules and the waiting list number. Dignity: no photo of a crying child as the application banner.

### 5.3 What NOT to copy
- Do not copy Saylani's 20+ programmes. You have 4. Depth > breadth.
- Do not copy JDC's founder-only brand. Najam is the founder, Tarannum is the trust — the trust must survive without one person on the homepage.
- Do not copy huge round numbers. Start with small, dated, verifiable numbers: "In Dec 2026: 312 meals, 18 ration bags, 6 fees paid, 22 Hunar students enrolled." Small and true beats big and doubtful.
- Do not put a counter that can show 0. If you cannot update it, do not build it.
- Do not use stock photos of African / generic poverty. Use your own Karachi photos, with consent, or use illustrations until you have real ones.

---

## 6. Website Architecture — Pages, Structure, Sitemap

### 6.1 Sitemap (Phase 1 = MVP, Phase 2 = Donation, Phase 3 = Transparency)

```
/ (Home)
├── /about — Our Story, Founder Najam Saeed, Board, Why Tarannum
├── /programmes — Hub: all 4 programmes compared
│   ├── /programmes/dastarkhwan — Tarannum Dastarkhwan
│   ├── /programmes/ration — Tarannum Ration
│   ├── /programmes/taleem — Tarannum Taleem
│   └── /programmes/hunar — Tarannum Hunar
├── /impact — Live Impact Dashboard + Annual Report
├── /stories — Beneficiary & graduate stories (consent-led)
├── /donate — Master donate page
│   ├── /donate/zakat — Zakat flow (separate)
│   ├── /donate/sponsor-family — Sponsor a Family
│   ├── /donate/sponsor-student — Sponsor a Student
│   └── /campaigns/[slug] — Ramadan, Winter, Emergency, Kitchen Build
├── /track — Track Your Donation (by Donation ID)
├── /apply — Apply for Help (ration / fee / course)
├── /volunteer — Volunteer + Partner with Us
├── /transparency — Registration, Audit, Bank Accounts, Zakat Ledger
├── /zakat-calculator — Zakat Calculator tool
├── /news — News / Blog / Media
├── /faq — FAQs
└── /contact — Contact, Office, Map, Helpline / WhatsApp
    + /privacy, /terms, /refund-policy (footer)
    + /thank-you (after donation, with Donation ID + receipt)
```

**Total: 18 public pages in Phase 1–2, + 4 campaign templates = 22. Do not launch with 40 pages. Launch with 18 done well.**

### 6.2 Page-by-page — what goes on each page

**1. Home `/` — the only page most people will ever see**
Sections in order:
1. Top bar: Helpline / WhatsApp · Urdu toggle · Donate button (always)
2. Hero: One sentence + one photo/video (real Karachi kitchen / classroom) + 2 buttons: **Donate Now** (primary) + **Sponsor a Family** (secondary). Sub-line: "Meal → Ration → Fee → Income. Track every rupee."
3. Quick Donate box (on the hero, not below it): Cause dropdown [Dastarkhwan / Ration / Taleem / Hunar / Zakat] · Amount chips [Rs 500 / 1,000 / 5,000 / 10,000 / Custom] · One-time / Monthly toggle · Donate button
4. Live Impact strip (dated, small, true): "This month — updated 5 Dec 2026: X meals · X ration bags · X fees paid · X Hunar students"
5. The Journey: 4 cards — Meal → Ration → Fee → Income — each with 1 photo, 1 line, 1 link
6. One Featured Campaign: progress bar, Raised / Goal, Days left, Donate
7. One Story: 1 graduate / 1 student / 1 mother, name (with consent), before → after, 150 words, 1 photo
8. How your money is used: simple pie / bar — e.g. 85% programmes, 10% operations, 5% fundraising — *only publish when audited, otherwise say "First audit due [date]"*
9. Trust strip: Trust Registration No. · NTN · Sindh Charity Commission · Bank: [name] · Audit: [firm, year]
10. Volunteer / Partner CTA + Newsletter (1 field: email or WhatsApp number)
11. Footer: address, phone, email, bank accounts (account title must match trust name exactly), socials, Transparency link

**2. About `/about`**
Founder story (Najam Saeed — why Tarannum, named for Tarannum Saeed), Mission / Vision, Values (Dignity, Transparency, Earning not begging), Board / Trustees (names, roles — no CNICs on site), Timeline (registered [date], first Dastarkhwan [date], first Hunar batch [date]), What we will NOT do (no cash handouts without verification, no photos without consent).

**3. Programmes hub `/programmes`**
Comparison table: Programme | Who it helps | What they get | Cost per unit | How to sponsor | How to apply. 4 cards link to detail pages.

**4–7. Programme detail pages — same template, different content**
Each page must have: Problem (2 lines, Karachi-specific) · What we do (steps) · Who is eligible · What Rs X buys (price table) · This month's numbers (dated) · 1 story · How to donate to *this* programme · How to apply for *this* programme · FAQ (3 questions).

- **Dastarkhwan:** Daily cooked meal, location(s), time, menu example, cost per meal.
- **Ration:** Monthly bag contents list (flour, rice, pulses, oil, sugar, tea — with weights), verification process, family adoption.
- **Taleem:** Fees paid direct to institution, eligible levels (college / university), documents needed, scholarship vs full fee, result tracking.
- **Hunar:** Courses list (IT / freelancing, web design, graphic design, tailoring, electrician, plumbing, mobile repairing, beautician, cooking, driving, language — from your deed), duration, trainer, certificate, job / freelance support, graduate income tracker.

**8. Impact `/impact`**
Dashboard: monthly table (Month | Meals | Ration bags | Fees paid | Hunar enrolled | Hunar earning), downloadable Annual Report PDF, photos with dates, independent audit summary. *This page is your moat. Update it monthly, on the same day every month, and say so.*

**9. Stories `/stories`**
Consent-led, dignity-first. Format: Photo (with consent) + Name (first name only if they prefer) + Area + Need → Help → Now. No "before" photo that humiliates. One new story per month minimum.

**10. Donate `/donate`**
Master page: Cause selector, Amount, Frequency (One-time / Monthly), Fund type (Zakat / Sadqa / General — with explanation of who Zakat can go to), Donor details (name, phone / email for receipt), Payment method (Card · JazzCash · Easypaisa · Bank Transfer / Raast · Cash / Doorstep — confirm availability), "Donate anonymously" checkbox, receipt promise ("Receipt + Donation ID by SMS / WhatsApp within 24 hours"). 3 steps maximum. No account creation required to donate.

**11. Sponsor pages `/donate/sponsor-family` + `/donate/sponsor-student`**
Family: Rs 9,000/month proposed (1 ration bag + support) — confirm cost. Student: Rs [fee]/semester — show 3 real example students (masked) with college, course, fee per semester, progress. Sponsor gets monthly update.

**12. Zakat `/donate/zakat` + Calculator `/zakat-calculator`**
Explain Zakat eligibility in plain Urdu + English, calculator (cash + gold + silver + business — standard Nisab, confirm Nisab value on the day), separate Zakat bank account, Zakat ledger link. Calculator is a traffic magnet — Edhi does it, you should do it better and in Urdu.

**13. Track `/track`**
Enter Donation ID → status timeline: Received → Allocated to [programme] → Distributed / Fee paid on [date] → Proof (photo / challan) → Thank you. Manual in Phase 1, automated in Phase 3.

**14. Apply for Help `/apply`**
Eligibility, documents, steps, 7-day decision promise, Application ID tracking, helpline for those who cannot use a form (WhatsApp / visit office). Publish waiting list size honestly.

**15. Volunteer `/volunteer`**
Roles: Kitchen, Distribution, Teaching (Hunar), Verification, Fundraising, Media, Medical camp. Form: name, area, skill, availability (weekday / weekend), WhatsApp. Volunteer dashboard later.

**16. Transparency `/transparency`**
Trust Deed (summary, not full CNICs), Registration Certificate, NTN, Sindh Charity Commission, Bank accounts (title, bank, account no., IBAN — only after bank account is open), Audit Report PDF, Annual Report, Board, Zakat Ledger (monthly), Sadqa Ledger (monthly), Complaint / Whistleblower email. *If a document is not ready, write "In process — expected [month]" — never leave a dead link.*

**17. News `/news`**
Monthly update (not daily blog — you will not sustain daily). Format: "December 2026 — What we did" — 5 bullets, 3 photos, 1 video. Press / media mentions.

**18. FAQ `/faq`**
15 questions: Is my Zakat valid? Where does my money go? Can I visit the kitchen? How are families verified? Can I donate from abroad? Do you take PayPal? (Answer honestly: PayPal does not operate in Pakistan — use card / bank / JazzCash / Easypaisa / Roshan Digital.) Can I get a tax receipt? How do I apply? etc.

**19. Contact `/contact`**
Office address (Karachi), map, phone, WhatsApp, email, office hours, "Visit us" invitation, contact form (name, phone, subject, message — reply within 48 hours promise).

### 6.3 Design system — be visibly different

|  | Saylani | JDC | Al-Khidmat | Edhi | **Tarannum — proposed** |
|---|---|---|---|---|---|
| **Main colour** | Green | Red / dark blue | Green | Green / white | **Deep teal (#0F766E) + warm saffron / amber (#F59E0B)** — food + hope, not copied green |
| **Second colour** | White | White | White | White | Warm off-white (#FFF8ED) background, charcoal text (#1F2937) |
| **Font** | Sans, modern | Sans, older | Sans, modern | Sans, older | **Headings: a strong, friendly sans (e.g. Plus Jakarta Sans / Inter) · Urdu: Noto Nastaliq Urdu for Urdu toggle** |
| **Photo style** | Real, bright | Real, mixed | Real, bright | Archival | **Real Karachi, natural light, dignity — no stock poverty, no crying faces as hero** |
| **Button** | Green pill | Red pill | Green pill | Green | **Teal pill, amber for Donate — Donate is always amber, everywhere** |
| **Numbers** | Huge, round | Mixed | Dashboard | Small | **Small, dated, specific — "312 meals in Nov 2026"** |

**Design rules:**
- Mobile-first: 70%+ of Pakistani charity traffic is mobile. Test on a Rs 25,000 Android phone, not a laptop.
- Load in < 2.5 seconds on 4G. Compress every photo. No auto-play video on mobile.
- Donate button sticky on mobile (bottom bar: Donate · WhatsApp · Call) — like JDC's sticky bar, but cleaner.
- Urdu toggle on every page, top right. Urdu copy is real translation, not machine translation.
- Accessibility: large tap targets, contrast, alt text in English + Urdu where it matters.
- No pop-up that blocks the Donate button. One newsletter pop-up maximum, after 30 seconds, dismissible.

### 6.4 Tech architecture — what to build it on

**Option A — Recommended for launch (fast, cheap, maintainable): WordPress + Donation plugin**
- Domain: `tarannumsaeedfoundation.org` (check availability; `.org.pk` as second choice). Buy for 3 years.
- Hosting: Pakistan / Singapore server, SSL (HTTPS) mandatory, daily backup.
- Theme: lightweight, customised — do not use a generic charity theme that looks like Saylani's clone.
- Donation plugin: GiveWP / Charitable / Fluent Forms + payment gateway. Must support: one-time + recurring, Zakat / Sadqa separation, donor receipt email + SMS, Donation ID.
- Payments in Pakistan (confirm at build time — gateways change):
  - **JazzCash + Easypaisa** — essential for local donors
  - **Card:** via PayFast / Keenu / local bank gateway (HBL / Meezan / etc.)
  - **Bank transfer / Raast:** show account + IBAN, with a "I transferred — confirm here" form
  - **Overseas:** card in USD / GBP, Roshan Digital Account details
  - **Do NOT promise PayPal** — it does not operate in Pakistan for receiving donations.
- WhatsApp: WhatsApp Business number, click-to-chat on every page, auto-reply with donate link + bank details.
- Analytics: Google Analytics 4 + Search Console from day one. Track: Donate clicks, completed donations, Track page uses, Apply form starts.
- Security: SSL, spam protection on forms, no CNICs / full addresses published, backups, limited admin users, 2FA on WordPress admin.

**Option B — Later, when you have traffic + a developer (Month 6+): Next.js + custom dashboard**
- Same pages, faster, custom Donor Dashboard (login, donation history, tax receipts, sponsored family updates), Beneficiary portal, Live Impact API from a Google Sheet / database.
- Do not start here. Start with WordPress, migrate when donations justify it.

**What the developer must deliver (checklist for hiring):**
- [ ] All 18 pages, mobile + desktop, Urdu toggle
- [ ] Donate flow tested end-to-end with Rs 10 test donations on JazzCash / Easypaisa / card
- [ ] Receipt email + SMS works, Donation ID is unique
- [ ] Track page works with a test ID
- [ ] Forms go to email + WhatsApp + Google Sheet (so no application is lost)
- [ ] Speed < 2.5s, SSL, backup, SEO titles / meta for every page
- [ ] Training video / doc for your team: how to add a campaign, update Impact, post a Story

---

## 7. Donation Pricing — Proposed Packages (Confirm Against Real Costs)

These are **proposed starting packages, to be confirmed** against your actual kitchen / ration / fee costs before publishing. Do not publish a price you cannot deliver.

| Package | Proposed price | What it buys (proposed) |
|---|---|---|
| **1 Meal — Dastarkhwan** | Rs 200 | 1 cooked meal for 1 person |
| **Feed 10 People** | Rs 2,000 | 10 meals in one day |
| **Feed 100 People** | Rs 20,000 | 100 meals in one day |
| **Monthly Ration Bag — 1 Family** | Rs 9,000 / month | Flour, rice, pulses, oil, sugar, tea — 1 family, 1 month (Al-Khidmat lists Rs 10,000 for a similar pack — check your supplier price) |
| **Sponsor a Family** | Rs 9,000 / month | Ration + monthly update |
| **Student Fee — 1 Semester** | As per challan | Fee paid direct to college / university — show real challan amount per student |
| **Sponsor a Student** | Rs 3,500 / month (example) | Towards fee + books — show the full semester fee and progress |
| **Hunar Course — 1 Student** | Rs 5,000 / course (example) | Full course cost for 1 student (trainer + material + certificate) |
| **Sponsor a Hunar Student** | Rs 5,000 one-time | 1 student, 1 course, income tracked |
| **Zakat — Ration** | Any amount | Zakat-eligible families only, separate ledger |
| **Sadqa — General** | Any amount | Any programme, Sadqa ledger |
| **Kitchen Build Campaign** | Goal: set at launch | One-time build — progress bar, e.g. first Dastarkhwan kitchen |

**Pricing rules:**
- Every amount shows its outcome in one line. "Rs 9,000 = 1 family eats for a month" beats "Donate Rs 9,000".
- Show 4 amount chips + Custom. Default to the middle chip, not the lowest.
- Monthly is the default toggle on Sponsor pages, one-time is the default on general Donate.
- Never show a price for a service you have not costed with a supplier / college.

---

## 8. A–Z Roadmap — Phases & Timeline

### Phase 0 — Before the website (Do this first — 2–4 weeks)
- [ ] Trust registered, Trust Deed signed, Registration Certificate in hand
- [ ] NTN, trust bank account opened (title = Tarannum Saeed Foundation exactly)
- [ ] Sindh Charity Commission registration applied / in process
- [ ] Board / trustees confirmed, office address fixed
- [ ] Real costs worked out: cost per meal, cost per ration bag, average fee per semester, cost per Hunar student
- [ ] 20 real photos + 3 short videos (kitchen / distribution / classroom — with written consent)
- [ ] 3 real stories (1 ration family, 1 student, 1 Hunar graduate / trainee) — with consent
- [ ] Domain bought, social handles secured: Instagram, Facebook, YouTube, TikTok, WhatsApp Business
- [ ] **Do not announce donations until this phase is done.**

### Phase 1 — MVP Website (Weeks 1–4 after Phase 0)
- [x] Core sitemap & English copy implemented across `/`, `/programmes` (+ 4 details), `/about`, `/impact`, `/transparency`, `/contact`, `/sponsor-family`, `/donate` *(client opted for English-only)*
- [x] Design in Tarannum Classic Trust colours (Deep Navy + Soft Sky Blue + White), mobile-first with sticky mobile dock
- [x] Donation buttons link to `/donate` & `/sponsor-family` with verified bank IBAN copy + WhatsApp slip confirmation (live payment gateways pending Phase 2)
- [x] Impact page live with dated field numbers, Hunar Graduate Income Tracker & CSV ledger export
- [x] Transparency page live with registration/audit status, 85/10/5 donut, separate Zakat/Sadqa bank accounts & accountability form
- [ ] Build remaining utility pages: `/track`, `/apply` (Apply for Help form), `/volunteer`
- [ ] SEO: Google Business Profile (Karachi office), Search Console, sitemap
- [ ] Launch: replace placeholder contact/bank details & custom photography, soft launch to friends/family, then public launch

**Cost guide (Pakistan market, Dec 2026 — ranges from agency listings checked 9 Dec 2026, not a quote):**
Starter NGO site: from ~Rs 75,000–100,000 · Site with donations: from ~Rs 160,000 · Large platform with donor dashboard: from ~Rs 350,000. Plus: domain ~Rs 3,000–5,000/year, hosting ~Rs 15,000–30,000/year, SMS / WhatsApp ~variable, payment gateway ~2–3% per transaction (confirm with gateway). Get 3 written quotes. Do not pay 100% upfront.

### Phase 2 — Donation Engine (Weeks 5–8)
- [ ] JazzCash + Easypaisa + card gateway live, tested with Rs 10 donations *(UI ready on `/donate`; live gateway API pending)*
- [x] Zakat vs Sadqa separate flows + separate bank account display live in UI (`/donate`, `/sponsor-family`, `/transparency`)
- [x] Recurring monthly sponsorship UI & live cart built (`/sponsor-family` & `/donate`)
- [x] Instant client-side Donation ID pledge generation (`TSF-20261211-XXXX`) + WhatsApp slip confirmation *(backend email/SMS dispatch pending)*
- [ ] Track page (`/track`) live (manual update weekly)
- [x] Interactive 2.5% Zakat Calculator live in English (`/donate#zakat-calculator`)
- [x] Sponsor a Family page live (`/sponsor-family`)
- [x] First campaign cards live on homepage ("First Community Kitchen — Dastarkhwan" with progress bar)

### Phase 3 — Trust & Transparency (Weeks 9–12)
- [ ] First audit / first monthly Zakat + Sadqa ledger published
- [ ] Annual Report (even a 4-page one) published
- [ ] Hunar Graduate Income Tracker — first cohort results
- [ ] Donor thank-you video (30 seconds, from the kitchen / classroom)
- [ ] Google for Nonprofits / Google Ad Grants application (up to $10,000/month free Google Ads for eligible nonprofits — Pakistan is eligible, confirm current process with Goodstack, not TechSoup)
- [ ] Press / local media: 1 story in a Karachi paper / channel

### Phase 4 — Growth (Months 4–6)
- [ ] Ramadan campaign template ready (Ramadan 2027 — confirm dates)
- [ ] Urdu content: 1 Urdu story / month, Urdu videos with subtitles
- [ ] Volunteer programme: 20 active volunteers, with roles
- [ ] Partnerships: 1 college (fee route), 1 supplier (ration), 1 corporate (Hunar jobs / internships)
- [ ] Donor Dashboard (login, history, receipts) — only if donations justify the build
- [ ] Review: what converted, what did not — double down on the top 2 programmes, pause the weakest

### Ongoing — Every week / month
- **Weekly:** Update Track page, post 1 photo/video, reply to every WhatsApp / email within 24 hours
- **Monthly (same date):** Update Impact dashboard, publish Zakat / Sadqa ledger, post 1 story, post "This month we did" news
- **Quarterly:** Board review, cost review (meal / ration / fee prices still correct?), security + backup check
- **Yearly:** Audit, Annual Report, update all impact numbers, renew domain / hosting

---

## 9. Content You Need From Najam / The Team (Checklist)

- [ ] Founder photo + 2-minute video: why Tarannum, who was Tarannum Saeed, what will you do in year 1
- [ ] Trustee names + roles + photos (for About / Transparency)
- [ ] Office address, phone, WhatsApp Business number, email (e.g. info@tarannumsaeedfoundation.org)
- [ ] Trust Registration No., NTN, Charity Commission No. (when available)
- [ ] Bank: bank name, account title, account no., IBAN, branch
- [ ] Cost per meal, ration bag contents + cost, Hunar course list + cost per student, average college / university fee
- [ ] Kitchen / distribution location(s) + timings
- [ ] 3 beneficiary stories with written consent (photo + first name + area + story)
- [ ] Logo (high-res), brand colours confirmed
- [ ] Social handles + who will reply to WhatsApp / email daily

---

## 10. Risks & Honest Warnings

1. **Do not fake impact.** A small true number builds trust. A big false number, once caught, ends a trust. JDC's 0 counters are the warning.
2. **Do not take Zakat for the wrong thing.** Zakat has strict eligibility (poor, needy, etc.). Hunar courses for a non-eligible person, or admin costs, cannot be paid from Zakat. Get a written Shariah note before launching the Zakat flow.
3. **Do not publish beneficiary CNICs, full names, addresses, or children's photos without written consent.** Ever.
4. **Do not promise a tax receipt / 501(c)(3) / PayPal until you have it in writing.**
5. **Do not launch the donate button before the bank account and receipt system work.** A donor who pays and gets no receipt will never donate again — and will tell others.
6. **Website ≠ trust.** The website amplifies real work. If the kitchen is not running, the website will expose that in a month. Build the work first, the website second.

---

## 11. Sources Checked — 9 December 2026

- Saylani Welfare — https://www.saylaniwelfare.com/ · https://saylaniwelfare.com/about/saylani-introduction · https://saylaniwelfare.com/donate/welfare · https://saylaniwelfare.com/services/food/ration-support · https://saylaniwelfare.com/donate/childrens-education
- JDC Foundation Pakistan — https://jdcwelfare.org/ · https://jdcwelfare.org/about-us/ · https://jdcwelfare.org/campaigns/free-dialysis-center/
- Al-Khidmat Foundation — https://alkhidmat.org/ · https://alkhidmat.net/programs/education · https://www.alkhidmat.org/donations/area-of-work/orphan-care-program
- Edhi Foundation — https://edhi.org/
- Akhuwat — https://akhuwat.org.pk/ · https://donate.akhuwat.org.pk (linked from homepage)
- Chhipa — https://www.chhipa.org (via listings) · Top-10 NGO lists checked for Chhipa / Edhi / Akhuwat / Al-Khidmat
- Pakistan NGO website cost / features — agency listings checked 9 Dec 2026: starter from PKR 75,000–100,000, with donations from PKR 160,000, large platform from PKR 350,000 (ranges, not quotes)

---

## 12. Next Step — What To Decide Now

1. **Confirm the 4 programme costs** (meal / ration / fee / Hunar) — without these, no donate page can be built honestly.
2. **Confirm the domain** — `tarannumsaeedfoundation.org` — and who will own it (trust, not a person).
3. **Pick Phase 1 builder:** WordPress agency / freelancer — get 3 quotes against the page list in §6.2, not against "make a website like Saylani".
4. **Send the 3 stories + 20 photos** — the website cannot be built without real Karachi content.

When those 4 are ready, the next deliverable is: **homepage wireframe + copy in English + Urdu, and the Donate page flow** — built from this roadmap, not from copying Saylani's homepage.

---
*Prepared for Tarannum Saeed Foundation, Karachi. This is a research + planning document, not legal advice. Registration, Zakat, tax and payment-gateway points must be confirmed with your Karachi lawyer / Shariah adviser / bank before publishing.*
