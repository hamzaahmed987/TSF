# TSF Frontend — Deep UI Redesign Plan
**Project:** Tarannum Saeed Foundation — Trust Website  
**Branch:** `ui/redesign-classic-trust-v2` (proposed)  
**Date:** 2026-12-11  
**Author:** Claude Code + User Collaboration

---

## 1. Executive Summary

This plan outlines a **phased, section-by-section redesign** of the TSF frontend to elevate it from a "solid JDC-inspired build" to a **world-class trust website** that rivals top global welfare organizations (Edhi, Saylani, JDC, Akhuwat, Muslim Hands UK, Islamic Relief). The redesign focuses on:

- **Design System Depth**: Richer token palette, motion language, elevation system, glassmorphism, reduced-motion respect.
- **Animation & Interaction**: Staggered scroll reveals, micro-interactions (hover, focus, active), page transitions, count-up choreography, shimmer states, parallax depth.
- **Performance**: Static asset optimization, image loading strategies, font preloading, bundle splitting, PPR-ready components.
- **Trust Vibe**: Verification badges, transparency surfacing, real data storytelling, accessibility excellence (WCAG 2.1 AA).
- **Architecture**: Reusable UI primitives, compound components, consistent Suspense boundaries, type-safe constants.

**Scope:** 18 routes × ~100 section components → executed **page by page, section by section**.

---

## 2. Current State Analysis (Baseline)

| Metric | Status |
|--------|--------|
| Routes (App Router) | 18 static/partial-prerendered (build ✅) |
| Design System | Classic Trust (Navy #0A2540, Sky #4A93C7, White, Surface #F4F6F9) |
| Typography | Poppins (display) + Plus Jakarta Sans (body) + JetBrains Mono (numbers) — English-only |
| Animations | `Reveal` (IntersectionObserver), `CountUp`, `TypewriterText`, CSS marquee, basic hover transitions |
| Key Primitives | `SmartImage`, `SectionRibbon`, `ErrorBoundary`, `Toast`, `Button` utilities in `globals.css` |
| Architecture | `cacheComponents: true`, `Suspense` around `usePathname()`, `next/font` preload, `clsx` + `tailwind-merge` |
| Gaps | No motion stagger system, no dark mode (feature flag off), limited shimmer/skeleton variants, no page transitions, hero static, trust signals not animated, no "glass" elevation, limited hover micro-interactions, no component-level loading states beyond `Skeleton`, no scroll-snap carousel variants, no "reduce motion" toggle in UI |

---

## 3. Design Direction: "Classic Trust Pro" (Evolution, Not Revolution)

### 3.1 Color Palette Refinement (globals.css tokens)

| Token | Current | Proposed (Subtle Shift) | Rationale |
|-------|---------|------------------------|-----------|
| `navy-950` | `#061A2E` | `#051728` | Deeper anchor for copyright bar |
| `navy-900` | `#0A2540` | `#0B2744` | Primary brand — marginally warmer |
| `sky-500` | `#4A93C7` | `#3D8BD8` | Slightly more saturated for CTA contrast (WCAG AA on white) |
| `sky-600` | `#3A78A8` | `#2F6DB5` | Hover depth |
| `surface` | `#F4F6F9` | `#F3F5FA` | Subtle cool tint to pair with navy |
| **New: `glass-white`** | — | `rgba(255,255,255,0.88)` | Frosted cards over imagery |
| **New: `glass-navy`** | — | `rgba(6,26,46,0.85)` | Frosted dark overlays |
| **New: `accent-gold`** | — | `#D4A843` | Zakat/sponsorship highlights (used sparingly) |

### 3.2 Motion Language (New Keyframes & Utilities)

| Keyframe | Purpose | Duration/Easing |
|----------|---------|-----------------|
| `fade-up-stagger` | Staggered list reveals | `--delay` var × 60ms |
| `slide-in-from-left` | Side panel / drawer | 350ms cubic-bezier(0.22, 1, 0.36, 1) |
| `scale-spring` | Button press / card pop | 180ms spring (cubic-bezier(0.34, 1.56, 0.64, 1)) |
| `shimmer` | Skeleton / loading | 1.5s infinite linear |
| `pulse-ring` | Live indicator / notification | 2s ease-in-out infinite |
| `float-gentle` | Hero badges / illustrations | 4s ease-in-out infinite |
| `count-up-ease` | Number animation | 1.2s cubic-bezier(0.16, 1, 0.3, 1) |
| `reveal-blur` | Background image reveal | 600ms ease-out |
| `marquee-smooth` | Infinite scroll (pause on hover) | 30s linear |

**Utility Pattern (Tailwind v4 @utility):**
```css
@utility animate-reveal-up { animation: fade-up-stagger var(--reveal-duration, 600ms) cubic-bezier(0.22, 1, 0.36, 1) both; animation-delay: calc(var(--stagger-index, 0) * 60ms); }
@utility animate-shimmer { animation: shimmer 1.5s linear infinite; }
@utility animate-pulse-ring { animation: pulse-ring 2s ease-in-out infinite; }
@utility animate-float-gentle { animation: float-gentle 4s ease-in-out infinite; }
```

### 3.3 Elevation & Surface System

| Level | Shadow | Border | Use Case |
|-------|--------|--------|----------|
| 0 (Flat) | none | `gray-200` | Inline cards |
| 1 (Raised) | `shadow-sm` | `gray-200` | Default card |
| 2 (Hover) | `shadow-lg` | `sky-200` | Interactive card hover |
| 3 (Float) | `shadow-float-card` | `sky-300/40` | Overlapping hero cards |
| 4 (Modal) | `shadow-xl` + backdrop blur | `white/20` | Dialogs, mobile menu |
| **Glass** | `shadow-2xl` + `backdrop-blur-xl` | `white/15` | Hero overlays, founder card |

### 3.4 Trust-Specific UI Patterns

1. **Verification Badges** — Animated check rings, tooltip on hover showing verification authority.
2. **Live Counters** — `CountUp` with stagger + "Last verified: Dec 2026" timestamp pulse.
3. **Transparent Ledger Rows** — Expandable rows with copy-to-clipboard IBAN, animated "Copied!" toast.
4. **Donation Flow Steps** — Animated stepper (chevron progress) with real-time fee breakdown.
5. **Field Proof Cards** — Photo + hash verification badge (simulated), click to view full.
6. **Impact Translator** — Slider with live rupee-to-meal/ration/fee conversion, animated counter.
7. **Zakat Calculator** — Interactive nisab lookup (API), animated result with copy breakdown.

---

## 4. Architecture Improvements

### 4.1 Shared UI Primitives to Extract/Refine

| Primitive | Location | New Features |
|-----------|----------|--------------|
| `SectionHero` | `src/components/ui/section-hero.tsx` (new) | Full-bleed bg, scrim config, content slot, optional parallax, optional particle/floating elements |
| `SectionRibbon` | `src/components/ui/section-ribbon.tsx` | Add `variant: "trust" \| "impact" \| "campaign"`, animated underline |
| `Card` | `src/components/ui/card.tsx` (new wrapper) | `elevation: 0-4`, `glass`, `hover: "lift" \| "glow" \| "scale"`, `loading` state |
| `IconButton` | `src/components/ui/icon-button.tsx` | Ripple, loading spinner, aria-pressed |
| `StatTile` | `src/components/ui/stat-tile.tsx` | `CountUp` integrated, icon, label, trend arrow, verification badge |
| `Carousel` | `src/components/ui/carousel.tsx` | Snap, autoplay, keyboard, touch drag, indicators |
| `Marquee` | `src/components/ui/marquee.tsx` | Pause on hover, reverse, gap config, fade edges |
| `Reveal` | `src/components/ui/reveal.tsx` | Add `stagger` prop for children, `viewport: "once" \| "always"` |
| `Skeleton` | `src/components/ui/skeleton.tsx` | Variants: `text`, `card`, `avatar`, `stat`, `table-row`, animated shimmer |

### 4.2 Performance Optimizations

- **Images**: All `SmartImage` → `loading="eager"` for above-fold, `loading="lazy"` below; `sizes` prop for responsive; `placeholder="blur"` with tiny base64.
- **Fonts**: `next/font` already preloads; add `preload` for `JetBrains Mono` on pages with counters.
- **Code Splitting**: Heavy client sections (`QuickDonateBox`, `SponsorPageClient`, `DonatePageClient`) already client components — ensure dynamic imports for non-critical.
- **PPR (Partial Prerendering)**: Wrap dynamic shells (`<Suspense>`) around `useSearchParams` clients (already done).
- **CSS**: Merge duplicate utilities; remove unused `@utility` classes.

### 4.3 Type Safety & Constants

- Migrate `constants.ts` to Zod schemas for runtime validation.
- Generate TypeScript types from Zod (`z.infer`).
- Add `programme` route params type guard.

---

## 5. Page-by-Page Execution Plan

### Phase 0: Foundation (Week 1)
- [ ] **globals.css** — Add motion keyframes, elevation tokens, glass utilities, stagger system, new theme tokens, dark-mode scaffold (opt-in).
- [ ] **UI Primitives** — Build `SectionHero`, `Card`, `StatTile`, `Carousel`, `Marquee`, enhanced `Reveal` (stagger), `Skeleton` variants.
- [ ] **Header/Footer** — Add glass nav on scroll, animated mobile drawer, footer newsletter micro-interaction, language switcher stub (even if EN-only).
- [ ] **Build & Verify** — `npm run build` passes, Lighthouse ≥ 95.

### Phase 1: Homepage (/) — 10 Sections (Week 1-2)

| # | Section | Component | Key Improvements |
|---|---------|-----------|------------------|
| 1 | **Hero** | `Hero` | Full-bleed `SectionHero` with parallax depth, animated scrim reveal, floating trust badges, CTA with ripple, live "Meals today" counter, particle/blur background |
| 2 | **Quick Donate** | `QuickDonateBox` | Glass card, animated stepper (chevron progress), live impact translator slider, shimmer on amount input, copy IBAN toast animation, confetti on success |
| 3 | **Services Strip** | `ServicesStrip` | Staggered circular icon reveal (stagger 40ms), hover: icon bounce + ring pulse, active route indicator |
| 4 | **About Mission** | `AboutMissionBand` | Parallax photo, `TypewriterText` with cursor blink, circular portrait with zoom-on-hover, quote fade-in |
| 5 | **Projects Counter** | `ProjectsCounterGrid` | `StatTile` per card, staggered CountUp (wave), hover: photo zoom + counter pulse, "Verified Dec 2026" badge pulse |
| 6 | **Campaigns Carousel** | `FeaturedCampaignsCarousel` | `Carousel` primitive, progress ring animation, skew-on-drag, pause on hover |
| 7 | **Partners Marquee** | `PartnersMarquee` | `Marquee` primitive, fade edges, icon hover: scale + color shift, partner logo grayscale→color |
| 8 | **Founder Spotlight** | `FounderSpotlight` | 3D pop-out portrait with depth shadow, quote fade, social icons stagger, link underline animation |
| 9 | **News Section** | `NewsSection` | Card hover: image zoom + category badge slide, video play pulse, stagger grid |
| 10 | **Testimonials** | `TestimonialsCarousel` | `Carousel` primitive, auto-advance (5s), pause on hover, quote mark animation, avatar ring pulse |

### Phase 2: Core Pages (Week 2-3)

| Page | Sections | Priority Improvements |
|------|----------|----------------------|
| `/about` | Hero, Founder, Mission/Vision, Team, Timeline, What We Won't Do, CTA | Timeline: animated connector line draw, stagger cards; Founder: parallax portrait; Mission: icon float; Team: card flip on hover |
| `/programmes` | Hero, Grid Listing, Counter Grid, CTA | Grid: filter tabs with slide indicator, card hover: image zoom + cost badge slide; Hero: 4-stage pathway animated draw |
| `/programmes/[id]` (×4) | Detail Hero, How It Works (timeline), Impact (3-col), Cost Breakdown, Gallery, CTA, Related | Timeline: step draw animation; Cost: interactive calculator slider; Gallery: lightbox with zoom; Impact: CountUp stagger |
| `/impact` | Hero, Stats, Stories, Monthly Table, Download | Stats: `StatTile` grid with live pulse; Stories: filter chips with animated underline; Table: row hover highlight, CSV download toast |
| `/transparency` | Hero, Indicators, Bank Accounts, Money Usage (donut), Ledgers, Audit, Contact | Donut: SVG stroke-dashoffset animation; Bank: copy IBAN with ripple toast; Audit: progress ring animate; Ledgers: expandable rows |
| `/contact` | Hero, Form, Map, CTA | Form: chip select animation, field focus ring, submit loading state; Map: custom marker, donor guide accordion |
| `/donate` | Portal (Suspense), Impact Translator, Zakat Calculator, Bank Summary, Receipt | Amount buttons: press ripple; Translator: live slider; Zakat: nisab fetch + animated result; Receipt: confetti + PDF download |
| `/sponsor-family` | Hero, Quick Sponsor Bar, Package Cards, Cart, Ration Breakdown, Timeline, FAQ | Quick bar: stepper animate; Cards: quantity +/- with counter animation; Cart: slide-in drawer, progress bar; Timeline: connector draw |

### Phase 3: Utility Pages (Week 3-4)

| Page | Status | Improvements |
|------|--------|--------------|
| `/track` | Scaffolded (`TrackPortal`) | Full tracking UI: ID input with format hint, step timeline with animated connectors, proof viewer (modal), copy receipt |
| `/apply` | Not built | Beneficiary portal: multi-step form, `TSF-APP-` ID generation, document upload, status tracker |
| `/volunteer` | Not built | Role selector cards, shift calendar, application flow, confirmation |
| `/login` | Scaffolded | JWT form with remember me, password visibility toggle, error shake animation |
| `/chat` | Scaffolded | SSE streaming with typing indicator, message bubbles, copy code, markdown render |
| `/admin` | Placeholder | Dashboard layout, sidebar nav, data tables with sorting/filter, charts (Recharts) |

---

## 6. Animation & Interaction Specifications (Selected)

### 6.1 Hero Section — "The Trust Entrance"
```tsx
// SectionHero props
<SectionHero
  image={heroBanner}
  scrim="diagonal-navy-to-sky"     // preset or custom CSS var
  parallax={0.15}                   // subtle depth
  floatingElements={[
    { type: "badge", text: "Live: 312 meals today", position: "bottom-left", animate: "float-gentle" },
    { type: "counter", label: "Families this month", value: 18, position: "bottom-right" },
  ]}
  ctaPrimary={{ label: "Donate Now", href: "/donate", variant: "sky" }}
  ctaSecondary={{ label: "Track Donation", href: "/track", variant: "outline" }}
  trustBadges={["Verified Trust", "Zakat Compliant", "85/10/5 Allocation"]}
/>
```

### 6.2 Quick Donate — "3-Step Flow with Live Impact"
- Step indicator: Animated chevron progression (CSS clip-path + width transition).
- Amount buttons: Press → `scale-spring` + ring pulse.
- Custom input: Shimmer while typing, live "X meals" translation below.
- Cause selector: Radio cards with hover lift + check animation.
- Payment method: Icon buttons with selected ring.
- Submit: Button loading spinner → success confetti + `TSF-20261211-XXXX` toast slide-in.

### 6.3 StatTile / CountUp — "Numbers That Build Trust"
```tsx
<StatTile
  icon={<Utensils className="w-7 h-7" />}
  label="Meals Served"
  value={312}
  period="Dec 2026"
  trend={{ value: 12, direction: "up" }}
  verification={{ status: "verified", authority: "Field Team", date: "2026-12-10" }}
  animate={{ staggerIndex: 0, delay: 100 }}
/>
```

### 6.4 Zakat Calculator — "Interactive Trust Tool"
- Nisab fetch (API) with loading skeleton.
- Asset inputs: Gold (tola), Silver (tola), Cash, Investments, Debts.
- Real-time calculation with animated result counter.
- Breakdown accordion with copy-to-clipboard per line.
- Prefill donation button with calculated amount.

---

## 7. Accessibility & Quality Gates (Every Section)

| Check | Tool / Method |
|-------|---------------|
| Semantic HTML | `section`, `article`, `header`, `footer`, `nav`, `main`, `aside` |
| Heading Hierarchy | h1 → h2 → h3 per section; no skipped levels |
| Color Contrast | WCAG 2.1 AA (4.5:1 text, 3:1 large text/UI) — verify with `axe-core` |
| Focus Visible | `:focus-visible` ring (sky-500, 2px offset) on all interactive |
| ARIA | `aria-label`, `aria-describedby`, `role="list"`/`listitem`, `aria-live` for toasts |
| Reduced Motion | `@media (prefers-reduced-motion: reduce)` disables all non-essential animation |
| Keyboard | Tab order logical; skip link; Escape closes modals/drawers |
| Screen Reader | Test with NVDA/VoiceOver; announce dynamic changes (CountUp complete, toast) |

---

## 8. Performance Budgets (Per Page)

| Metric | Target |
|--------|--------|
| LCP | ≤ 2.0s |
| CLS | ≤ 0.05 |
| TBT | ≤ 150ms |
| JS Bundle (gz) | ≤ 180KB (homepage) |
| Fonts | ≤ 2 (Poppins + Jakarta; JetBrains Mono subset for numbers) |
| Images | WebP/AVIF; `next/image` with `sizes`; blur placeholders |

---

## 9. Tooling & MCP Integration

### 9.1 Available MCP Tools (Harness)
| Tool | Use Case |
|------|----------|
| `WebSearch` / `WebFetch` | Reference trust site audit (JDC, Saylani, Edhi, Akhuwat, Muslim Hands) |
| `DesignSync` | If design system project exists in claude.ai/design — sync tokens/components |
| `Artifact` | Prototype new components/pages as interactive HTML for review before coding |
| `ArtifactData` | Store design tokens, component specs, review comments |

### 9.2 Proposed MCP Additions (User to Install)
- **shadcn/ui MCP** — Generate accessible component primitives (if not building custom).
- **Figma MCP** — If design handoff from Figma exists.
- **Lighthouse MCP** — Automated CI performance checks.

### 9.3 Recommended Workflow
1. **Research** → `WebSearch` for trust site patterns → capture screenshots/notes.
2. **Design** → `Artifact` for interactive prototype of Hero, QuickDonate, StatTile.
3. **Review** → User approves artifact → implement in code.
4. **Verify** → `npm run build` + Lighthouse + `axe-core` scan.

---

## 10. Risk Mitigation

| Risk | Mitigation |
|------|------------|
| Scope creep (18 routes × sections) | Strict phase gates; user approves each phase completion. |
| Animation performance on low-end | `prefers-reduced-motion` kills all non-essential; `will-change` only on animating elements; GPU layers via `transform`/`opacity`. |
| Breaking existing build | Feature branch; `npm run build` + `npm run lint` at every commit. |
| Dark mode complexity | Scaffold tokens only; UI toggle deferred to Phase 4 unless requested. |
| Image 404s after path changes | Central `landing-images.ts` registry; `SmartImage` fallback chain. |

---

## 11. Success Criteria (Definition of Done)

- [ ] Homepage: 10 sections all animated, interactive, accessible, performant.
- [ ] Core pages (7): All sections upgraded with consistent motion, trust patterns.
- [ ] Utility pages (4): Built or fully scaffolded with same quality bar.
- [ ] Design system: Tokens, primitives, motion utilities documented in `globals.css` + `docs/design-system.md`.
- [ ] Build: Clean `npm run build`, TypeScript strict, ESLint 0 errors.
- [ ] Lighthouse: ≥ 95 Performance, ≥ 95 Accessibility, ≥ 90 Best Practices, ≥ 90 SEO.
- [ ] Bundle: Homepage < 180KB gzipped JS.
- [ ] Zero console errors/warnings in production build.

---

## 12. Immediate Next Steps (Requires User Decision)

1. **Confirm scope** — Full 18-route redesign or prioritize Homepage + 3 core pages first?
2. **Dark mode** — Scaffold tokens only (Phase 0) or build full toggle + persistence?
3. **MCP setup** — Install shadcn/ui MCP / Figma MCP? Or proceed with custom primitives?
4. **Real data** — Replace placeholder constants (`CONTACT.phone`, `BANK_ACCOUNTS`) before launch?
5. **Photography** — Use current `public/images/` placeholders or wait for custom assets?

---

## 13. Appendix: Reference Trust Sites Audited

| Site | Key Patterns Adopted |
|------|---------------------|
| **jdcwelfare.org** | Top utility bar, sticky navbar + hanging logo ribbon, full-bleed hero, overlapping floating cards, centered gradient SectionRibbon, 12-icon circular services, photo-overlay mission band, 4×2 CountUp grid, layered Founder pop-out card, marquee partners, 3D depth |
| **saylaniwelfare.com** | Modular "Be a Sponsor" package cards, category filters, per-card qty controls, sticky live cart, 2-step checkout, real-time impact translator, 2.5% Zakat calculator |
| **edhi.org** | Minimalist trust, raw transparency, verification-first |
| **akhuwat.org.pk** | Islamic microfinance UX, loan calculator, impact stories |
| **muslimhands.org.uk** | UK charity commission badges, Gift Aid, campaign pages |

---

*End of Deep Plan. Awaiting user confirmation on scope & priorities before Phase 0 execution.*