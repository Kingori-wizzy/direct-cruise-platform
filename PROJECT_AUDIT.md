# Neptune Quest — Project Audit

**Audit date:** 4 August 2026  
**Auditor role:** Lead Software Architect / Senior UI/UX / Senior Full-Stack  
**Target product:** Production-ready premium international travel booking website for **Neptune Quest**  
**Reference UX bar (inspiration only):** https://letsgotours.com/en/home — original implementation required; no proprietary assets copied  

**Audit status:** Phase 1–2 complete · **Production marketing site implemented** (build + lint passing)  
**Brand assets status:** Extracted and wired. See `branding/BRAND.md`.  
**Last validation:** `npm run build` + `npm run lint` succeeded for `frontend/marketing-website` (2026-08-04).  

---

## 1. Current Architecture

### 1.1 Repository layout

```
direct-cruise-platform/
├── backend/                    # Express + Sequelize + PostgreSQL API
│   ├── app.js / server.js      # Legacy / alternate entry (booking routes only)
│   ├── src/
│   │   ├── app.js / server.js  # Active entry (cruises + leads)
│   │   ├── config/             # DB (Sequelize + DATABASE_URL)
│   │   ├── models/             # Domain models
│   │   ├── routes/             # Many route modules (most unmounted)
│   │   ├── services/           # Cruise search, WhatsApp, cart abandonment, mock provider
│   │   ├── adapters/           # Cruise provider adapters (Cruisewatch, Odysseus)
│   │   ├── engine/             # RoutingOrchestrator, Deduplicator
│   │   ├── resiliency/         # CircuitBreaker, RateLimiter, RetryPolicy
│   │   ├── reservation/        # CabinLockService
│   │   └── middleware/         # Auth (JWT)
│   ├── tests/, scripts/, seeders/
│   └── .env                    # Present locally (gitignored)
├── frontend/
│   ├── marketing-website/      # Public site (Vite + React 19 + React Router 7)
│   ├── admin-dashboard/        # Admin UI (Vite + React 19 + Recharts + Axios)
│   ├── vendor-app/             # Empty directory
│   └── src/                    # Orphan shared Login/Auth/api stubs
├── branding/                   # Empty — intended for brand assets
├── docs/                       # Empty
├── marketing/                  # Empty
└── PROJECT_AUDIT.md            # This document
```

### 1.2 Stack summary

| Layer | Technology | Notes |
|-------|------------|-------|
| Public UI | React 19, Vite 8, React Router 7, plain CSS + heavy inline styles | **No TypeScript**, no component library, no CSS Modules/Tailwind |
| Admin UI | React 19, Vite 8, Axios, Recharts | JWT-gated routes; calls `/api/admin/*` and `/api/auth/login` |
| API | Express 4, Helmet, CORS, Morgan, express-validator | Active app mounts only **2** route groups |
| Data | Sequelize 6, PostgreSQL (`DATABASE_URL`) | `sync({ alter: true })` on boot |
| Cache / resiliency | Redis / ioredis, circuit breaker, rate limiter, retry | Present in codebase; not fully wired into active `src/app.js` |
| Integrations | RapidAPI cruise pricing, Nodemailer, Twilio, QRCode | Partially implemented; SMTP optional |
| Email | Nodemailer when `SMTP_*` env set | Falls back to console logging |

### 1.3 Active vs dormant backend surface

**Mounted in `backend/src/app.js`:**

- `GET /health`
- `/api/cruises` → search, companies, price-history, price-alert
- `/api/leads` → CRUD-ish lead capture + status + notes + emails

**Present under `backend/src/routes/` but not mounted by active app:**

- `admin`, `booking`, `bundle`, `business`, `cruise` / `cruiseSearch`, `escrow`, `flight`, `installment`, `qr`, `transport`, `worker`
- Misplaced file: `cart.abandonment.service.js` inside `routes/`

**Duplicate entry:** root `backend/app.js` only mounts `/api/bookings`; package.json `"main"` / `"start"` point at `src/server.js`.

### 1.4 Frontend apps

| App | Purpose | Routing | API coupling |
|-----|---------|---------|--------------|
| `marketing-website` | Public marketing + tourism booking | 8 routes | Hardcoded `http://localhost:5000` via Axios (**Axios not declared in package.json**) |
| `admin-dashboard` | Ops dashboard | Login + Users / Bookings / Cruises | Axios → localhost:5000; many admin endpoints not mounted server-side |
| `frontend/src` | Orphan Login/Auth | Incomplete | Duplicate of admin patterns |

### 1.5 Domain model (backend)

Implemented Sequelize models include: `User`, `CruisePackage`, `CruiseTier`, `Flight`, `TransportType`, `Bundle`, `BundleItem`, `QRCode`, `EscrowHold`, `InstallmentPlan`, `InstallmentPayment`, `Lead`, plus additional files (`BookingInquiry`, `CabinLock`, etc.) that may not all be registered in `models/index.js`.

Product direction in code today mixes:

1. **Travel / cruise marketplace** (primary for Neptune Quest goal)
2. **Cross-border mobility portal** (student, workers, business directory, escrow/QR custody chain)

---

## 2. Existing Pages

### 2.1 Marketing website (`frontend/marketing-website`)

| Route | Page | Completeness | Branding |
|-------|------|--------------|----------|
| `/` | Home | Partial — hero carousel + service cards + quote CTA | Branded “Direct Cruise”; Neptune email/phone in CTA |
| `/tourism` | Tourism | Most complete — cruises/flights/hotels/restaurants/transfers tabs, filters, detail modal, quote | Heavy inline luxury styles; still “Direct Cruise” chrome |
| `/student` | Student logistics | Content-heavy static university cards + quote | Same |
| `/workers` | Work opportunities | Static job cards + quote | Same |
| `/business` | Business directory | Static company cards + quote | Same |
| `/about` | About | Mission/vision/custody chain | “Direct Cruise”; uses brutalist CSS classes |
| `/contact` | Contact | Form UI only — **does not call API** (`console.log`) | Placeholder phones/emails (`+254 XXX…`, `info@directcruise.com`) |
| `/booking-confirmation` | Confirmation | Works with `location.state.leadId` | Neptune email shown |

### 2.2 Admin dashboard

| Route | Page | Notes |
|-------|------|-------|
| `/login` | Login | AuthContext + JWT |
| `/` | Dashboard | Stats + Recharts; depends on unmounted admin API |
| `/users` | Users | CRUD UI assuming admin API |
| `/bookings` | Bookings | List UI |
| `/cruises` | Cruises | Manage cruises UI |

### 2.3 Target IA vs current (gap)

| Required page | Status |
|---------------|--------|
| Home | ✅ Complete — brand-first hero, TravelSearch, featured modules |
| Flights | ✅ `/flights` + `/flights/:id` + quote |
| Cruises | ✅ `/cruises` + `/cruises/:id` + cabin selection + quote |
| Holiday Packages | ✅ `/packages` + `/packages/:id` |
| Destinations | ✅ `/destinations` + `/destinations/:id` |
| Special Offers | ✅ `/offers` |
| About Us | ✅ Neptune Quest story + directors |
| FAQ | ✅ Accordion |
| Blog | ✅ `/blog` + `/blog/:id` |
| Contact | ✅ Live API (`/api/contact` → leads) |
| Request Quote | ✅ `/request-quote` |
| Privacy Policy | ✅ |
| Terms & Conditions | ✅ |
| 404 | ✅ |
| Search Results | ✅ `/search` |
| Booking confirmation | ✅ |

---

## 3. Existing Components

### 3.1 Marketing — shared

| Component | Role | Status |
|-----------|------|--------|
| `Header.jsx` | Sticky nav + mobile drawer + brand icon | ✅ |
| `Footer.jsx` | Travel IA + contact + legal | ✅ |
| `QuoteForm.jsx` | Validated quote → `/api/leads` | ✅ |
| `TravelSearch.jsx` | Flights / Cruises / Packages search | ✅ |
| `MainLayout` + `ScrollToTop` + page enter motion | Shell UX | ✅ |
| `SEO` + `StructuredData` | Meta / OG / JSON-LD | ✅ |

### 3.2 Design-system primitives

Tokens (`tokens.css`), ProductCard, PageHero, SortSelect, Empty/Error/Spinner/Skeleton states — ✅ implemented.

### 3.3 Admin

Unchanged secondary surface (still Direct Cruise-era labels). Public product is marketing-website.

### 3.4 Assets

Neptune Quest logo/icon/cards under `branding/` and `public/brand/`. Catalogue imagery via Unsplash CDN with lazy loading.

---

## 4. Completed Features

### Backend (working or largely implemented)

- Health endpoint
- Lead capture API with validation, DB persistence, status workflow, notes
- Optional SMTP client + intermediary notification emails
- Cruise search service with RapidAPI integration + fallback catalogue
- Cruise companies list + price-alert stubs
- Rich domain models for bookings, escrow, installments, QR, bundles
- Provider adapter pattern + resiliency primitives (available, lightly integrated)
- Auth middleware module (JWT/bcrypt stack present)

### Marketing frontend

- Multi-page React SPA with React Router
- Home marketing sections (services)
- Tourism multi-tab experience with fallback data when API down
- Cruise detail modal + quote request → confirmation page
- Student / Workers / Business vertical landing content
- Responsive breakpoints partially present in `index.css`
- Loading spinner UI hooks (class referenced)

### Admin frontend

- Protected routes, login shell, dashboard chart scaffolding, CRUD page shells

---

## 5. Missing Features (for Neptune Quest travel platform)

### Product / UX

- Full travel IA (pages listed in §2.3)
- Sticky luxury navigation with logo, mega-menu / product dropdowns, mobile menu
- Homepage modules: video/image hero, tabbed Flight/Cruise/Package search, featured destinations/cruises/flights, offers, why-us, experiences, partners, testimonials, blog teaser, newsletter, contact CTA, luxury footer
- Dedicated search → results → details → travellers → quote/book → confirmation flows for flights, cruises, packages
- Cabin selection step as a real route (not only modal)
- Blog CMS or static MD posts, FAQ accordion, legal pages
- SEO: meta titles/descriptions, Open Graph, semantic headings, sitemap, structured data
- Accessibility: focus traps for modals, skip links, ARIA on carousels/tabs, colour contrast audit
- i18n (reference site is multilingual; out of scope unless later specified)
- Payment / online booking (current model is **quote / lead** — keep unless product expands)

### Technical

- Brand design tokens + logo system
- Reusable UI kit
- API client module with env-based base URL
- Mount and harden flight/package/admin routes used by UIs
- Contact form backend endpoint
- Newsletter endpoint
- Axios dependency in marketing `package.json`
- TypeScript migration (requested in brief; currently JS-only — plan incremental)
- Tests beyond stub Jest config
- Image optimisation / local asset pipeline
- Error boundaries, empty states, skeleton loaders as a system

---

## 6. Technical Debt

1. **Brand identity conflict:** UI says “Direct Cruise”; emails say Neptune Quest; Contact page uses placeholder Direct Cruise contacts.
2. **Dual design languages:** `index.css` = brutalist turquoise/orange/Space Grotesk; pages = brown `#3D2314` / gold `#B8860B` / Playfair Display inline — Playfair is **used but not imported** in `index.html` / CSS.
3. **Undefined CSS classes:** `.package-card`, `.packages-grid`, `.package-image`, `.package-body`, `.package-price-tag`, `.package-footer`, `.spinner` are used extensively but **not defined** in `index.css` — layout/visual regressions guaranteed.
4. **Monolith pages:** especially `Tourism.jsx`.
5. **Unmounted routes / dead code:** large backend surface unused by `src/app.js`; root `app.js` vs `src/app.js`; orphan `frontend/src`; empty `vendor-app`, `branding`, `docs`, `marketing`.
6. **Hardcoded API base URL** across clients.
7. **Missing dependency:** marketing site imports `axios` without declaring it.
8. **Contact form fake success** — no persistence or email.
9. **Admin API mismatch:** frontend calls routes the active server does not expose.
10. **`sequelize.sync({ alter: true })`** unsafe for production.
11. **`cruises.routes.js` price-history** references `axios` without requiring it.
12. **Security:** CORS open; lead listing endpoints appear unauthenticated; `.env` local only (good) but secrets process unclear.
13. **No TypeScript** despite requirement language in brief.
14. **Cart abandonment service** duplicated / misplaced under routes.

---

## 7. UI Issues

- Brand name and logo absent; text wordmark only.
- Header not sticky; no mobile hamburger.
- Hero on Home is fixed 600px with dense overlay content; does not match luxury “brand-first, one-composition” brief.
- Brutalist buttons (hard offset shadows, turquoise) clash with gold luxury accents on the same pages.
- Grid of cards often forced to 3 columns without reliable mobile collapse (inline grids).
- Tourism tabs sit on dark glass bar over hero — usable but dense and not product-separated.
- Modals lack focus trap / Escape handling / scroll lock consistency.
- Contact page shows fake phone numbers and wrong emails vs footer (`+254 736 850 671`, `neptune.quest.marketing.sales@gmail.com`).
- Favicon and page title still “marketing-website” / Vite defaults.
- No partner logos, testimonials, newsletter, blog, offers sections on Home.
- Heavy Unsplash dependency — inconsistent quality and no brand photography control.
- Accessibility: carousel autoplay without pause control; indicator buttons lack labels.

---

## 8. Performance Issues

- Large remote images loaded at 1920px without `srcset` / lazy loading strategy.
- Tourism page loads all fallback datasets into memory regardless of tab.
- No code splitting beyond router-level (pages not `React.lazy`).
- No image CDN or local optimisation pipeline.
- Google Fonts: Space Grotesk + JetBrains Mono imported; Playfair Display referenced but not loaded → FOUT / fallback serif.
- Axios/API waterfall on Tourism mount even when RapidAPI unavailable.
- Admin Recharts always loaded.
- No service worker / caching strategy.
- `alter: true` sync adds startup latency and risk.

---

## 9. Suggested Improvements

### Brand & design

1. Establish Neptune Quest tokens: Deep Navy, Royal Blue, Gold, White (+ neutrals).
2. Import expressive display + body fonts aligned to cards (avoid Inter/Roboto/Arial; replace brutalist system).
3. Extract logo and card crops from brand composite into `branding/` and `marketing-website/public/brand/`.
4. One visual language: immersive heroes, premium spacing, soft shadows, glass where appropriate — **no brutalist offsets**.

### Architecture

1. Treat `frontend/marketing-website` as the Neptune Quest public product.
2. Mount only needed APIs first: leads, contact, newsletter, flights search, cruises search, packages (can start with curated data).
3. Split Tourism into routes: `/flights`, `/cruises`, `/packages`, `/search`, detail pages.
4. Introduce `src/components/ui/*`, `src/components/search/*`, `src/layouts/MainLayout.jsx`, `src/styles/tokens.css`.
5. Env-driven `VITE_API_URL`.
6. Keep Student/Workers/Business as deferred secondary products or archive behind feature flag — **out of primary travel IA**.

### Quality

1. Real form validation + error/loading states everywhere.
2. SEO component per route.
3. 404 + legal pages.
4. Accessibility pass on nav, forms, modals, carousels.
5. Fix package-card CSS or replace with design-system Card.
6. Add marketing Axios dependency; fix cruises axios import.
7. Production DB migrations instead of `sync({ alter })`.

---

## 10. Recommended Development Roadmap

### Phase 0 — Foundations (current)

- [x] Full project audit → `PROJECT_AUDIT.md`
- [x] Obtain brand composite image; split logo / front card / back card
- [x] Publish brand tokens + asset kit
- [x] Design system base CSS + Neptune Quest Header/Footer shell

### Phase 1 — Design system & shell

1. Neptune Quest CSS tokens, typography, base components (Button, Input, Card, Modal, Section, Container)
2. Sticky Header + luxury Footer with correct IA + contact
3. `MainLayout`, SEO helpers, 404 page
4. Replace brutalist theme; remove conflicting styles

### Phase 2 — Homepage (production)

1. Full-bleed luxury hero (image/video) — brand-first composition
2. Tabbed search: Flights / Cruises / Packages
3. Featured destinations, cruises, flights, special offers
4. Why Neptune Quest, experiences, partners, testimonials
5. Blog teaser, newsletter, contact CTA
6. Motion: 2–3 intentional, elegant animations

### Phase 3 — Search & catalogue pages

1. `/flights`, `/cruises`, `/packages`, `/destinations`, `/offers`
2. `/search` results with filters, sorting, loading/empty/error
3. Detail pages for flight, cruise (incl. cabin selection), package

### Phase 4 — Booking / quote flows

1. Traveller information forms (validated)
2. Quote request integration with `/api/leads` (typed payload: product type)
3. Confirmation page (product-agnostic)
4. Dedicated `/request-quote` and wire Contact API

### Phase 5 — Content & trust

1. About, FAQ, Blog (static posts initially), Privacy, Terms
2. Consistent contact data site-wide
3. Favicon, OG images, meta titles

### Phase 6 — Backend alignment

1. Mount flight (+ package) search endpoints used by UI
2. Contact + newsletter endpoints
3. Secure lead admin listing
4. Seed curated Neptune Quest catalogue for demos without RapidAPI
5. Remove or isolate unused verticals / dead entry points

### Phase 7 — Hardening

1. Performance (lazy routes, image strategy)
2. A11y + SEO audit
3. Admin dashboard rebrand (secondary) to read Neptune Quest leads
4. Deploy config, env samples (no secrets committed)

### Progress log

| Date | Milestone | Notes |
|------|-----------|-------|
| 2026-08-04 | Phase 1 audit complete | Document created; brand image pending |
| 2026-08-04 | Phase 2 brand extraction | Logo + cards split; tokens, BRAND.md, public assets |
| 2026-08-04 | Design system shell started | tokens.css, index.css rewrite, Header/Footer rebranded |
| 2026-08-04 | Production site shipped | All target pages, search, quote flows, lazy routes; build+lint green; legacy Tourism/Student/Workers/Business removed; contact+newsletter APIs mounted |
| 2026-08-04 | QA polish pass | Scroll-to-top, page transitions, sort on catalogues, responsive toolbar/btn fixes, robots/sitemap, preconnect, reduced-motion; lint+build verified |

---

## 11. Brand System (extracted)

### Identity

| Element | Value |
|---------|--------|
| Company | **Neptune Quest** |
| Tagline | Sail Beyond Horizons |
| Promise | Luxury Mediterranean Cruises from Africa to Europe |
| Website | www.neptunequest.co.ke |
| Email | neptune.quest.marketing.sales@gmail.com |
| Phone | +254 736 850 671 |
| Directors | Michalis Georgiou · Mercy Simiyu (Directors / CEOs) |

### Separated assets

| Asset | Location |
|-------|----------|
| Source sheet | `branding/source/neptune-quest-brand-sheet.png` |
| Logo banner | `branding/logo/neptune-quest-logo-banner.png` |
| Logo mark | `branding/logo/neptune-quest-logo-mark.png` |
| Compass icon | `branding/logo/neptune-quest-icon.png` |
| Card front | `branding/cards/business-card-front.png` |
| Card back | `branding/cards/business-card-back.png` |
| Web copies | `frontend/marketing-website/public/brand/*` |

### Palette (sampled + normalised)

| Token | Hex |
|-------|-----|
| Deep Navy | `#021126` |
| Royal Blue | `#1A3F73` |
| Gold | `#B4853C` |
| Gold Light | `#D4AF6A` |
| White | `#FFFFFF` |
| Off-White | `#F5F7FA` |
| Teal (wave accent) | `#237185` |

### Typography

- Display: **Cinzel** (serif luxury wordmark character)
- Body / UI: **Montserrat**

### Code hooks

- `branding/BRAND.md` — human guide
- `branding/brand-meta.json` — machine metadata
- `frontend/marketing-website/src/styles/tokens.css` — CSS variables
- `frontend/marketing-website/src/brand/brand.js` — JS constants
- `frontend/marketing-website/src/brand/navigation.js` — target IA

### Legacy to retire

- Brand name “Direct Cruise”
- Brown `#3D2314`, brutalist turquoise/orange, Space Grotesk brutalist system

---

## 12. Decision Record (for build)

1. **Primary app to transform:** `frontend/marketing-website`
2. **Booking model (v1):** Quote / lead request (existing `/api/leads`), not full payment checkout
3. **Secondary verticals (Student/Workers/Business):** Defer; do not feature in primary nav of travel site
4. **Language:** Keep JavaScript initially for velocity; introduce TypeScript incrementally if/when agreed — brief mentions TS types but repo is JS
5. **Reference site:** Match professionalism and feature depth; original Neptune Quest visual system

---

*Phase 1–2 complete. Next: design system + app shell (roadmap Phase 1), then homepage and travel IA.*
