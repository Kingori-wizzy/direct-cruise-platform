# Neptune Quest DXP — Phase 0 Discovery Report

**Status:** Complete — Phase 1 / Stage A–B implementation authorized and started (see `DXP_IMPLEMENTATION_STATUS.md`)  
**Date:** 2026-12-11  
**Company:** Neptune Quest Limited  
**Project:** Unified Digital Experience Platform (DXP)  
**Authorization:** Local work only. No deploy, no GitHub push, no production DB changes, no payment/external activation.

---

## 1. Executive verdict

Neptune Quest today is a **polished public marketing SPA** plus a **lead-capture API**, with **partial commerce/escrow/QR models** and an **unfinished Direct Cruise–era admin scaffold**. It is **not** yet a CMS, CRM, or ERP.

The existing stack (**React 19 + Vite**, **Node/Express**, **Sequelize**, **Supabase PostgreSQL**, **Vercel SPA + separate API**, `VITE_API_URL`) is confirmed and should be **preserved** as a **modular monolith**.

Phase 0 recommendation: approve the proposed DXP architecture and proceed **Phase 1 — Platform Foundation** only after this report is accepted.

---

## 2. What was inspected

| Area | Location | Method |
|------|----------|--------|
| Backend runtime | `backend/src/*` | Full route/model/middleware inventory |
| Legacy backend | `backend/app.js`, `backend/server.js` | Confirmed dual entry points |
| Marketing site | `frontend/marketing-website/*` | Routes, data modules, API client, brand |
| Admin app | `frontend/admin-dashboard/*` | Auth, pages, API client |
| Orphans | `frontend/vendor-app/` (empty), `frontend/src/` (incomplete) | Noted |
| Branding | `branding/*` | Palette, assets, tokens |
| Existing docs | Root `PROJECT_*`, `DEPLOYMENT_GUIDE`, `docs/**`, deliverables | Reviewed |
| Git state | Working tree + checkpoint | Recorded |

---

## 3. Local Git checkpoint (A2)

| Item | Value |
|------|--------|
| HEAD | `b98c8c3aa4a3bc8a40c8e50312c7e65c0b093d6d` |
| Branch | `main` (ahead of `origin/main` by 1) |
| Checkpoint ref | `refs/checkpoints/dxp-phase0` → stash object `b61ce15e…` |
| Working tree | **Preserved** (not discarded) |
| Detail | `docs/dxp-phase0/GIT_CHECKPOINT.md` + `docs/dxp-phase0/uncommitted.patch` |

**Uncommitted at Phase 0 start (preserved):**

- Modified: `QuoteForm.jsx`, `RequestQuote.jsx`, `SafariList.jsx`, `TourismPackagesPage.jsx`, `analytics.js`
- Untracked: `deliverables/generate_campaign_launch_pack.py`

**No commit created for Phase 0.** No push.

---

## 4. Existing architecture (verified)

| Layer | Actual implementation | Status |
|-------|----------------------|--------|
| Public frontend | React 19.2 + Vite 8 + React Router 7 (`marketing-website`) | Live product surface |
| Admin frontend | React 19 + Vite 8 (`admin-dashboard`) — “Direct Cruise Admin” | Scaffold; not Neptune DXP |
| API | Express in `backend/src/app.js`; boot `backend/src/server.js` | Canonical |
| ORM | Sequelize 6 | Confirmed |
| Database | PostgreSQL via `DATABASE_URL` (Supabase pooler intended) | Schema via `sync` / `sync({ alter })` — **no migrations folder** |
| Deploy FE | Vercel SPA (`vercel.json`, `_redirects`) | Documented |
| Deploy BE | Separate host | Documented |
| API base | `VITE_API_URL` | Confirmed |

**Decision (A1):** Retain modular monolith. Do not introduce a second database or microservice estate without documented approval.

---

## 5. Existing database inventory

### Registered Sequelize models (`backend/src/models/index.js`)

| Model | Table | Role today |
|-------|-------|------------|
| User | `users` | Roles: `passenger`, `admin`, `vendor` only |
| CruisePackage | `cruise_packages` | Catalogue |
| CruiseTier | `cruise_tiers` | Cabin tiers |
| Flight | `flights` | Static catalogue |
| TransportType | `transport_types` | Transfer types |
| Bundle | `bundles` | Cart/booking aggregate |
| BundleItem | `bundle_items` | Line items |
| QRCode | `qr_codes` | Transport QR |
| EscrowHold | `escrow_holds` | Demo escrow |
| InstallmentPlan | `installment_plans` | Plans |
| InstallmentPayment | `installment_payments` | Schedule rows |
| Lead | `leads` | Primary CRM-ish capture |

### On disk but not in model index

| Model | Table | Note |
|-------|-------|------|
| BookingInquiry | `booking_inquiries` | Orphan schema |
| CabinLock | `cabin_locks` | Used by reservation service path; not exported in index |

**Gaps vs DXP:** No contacts/organizations hierarchy, quotations, invoices, CMS pages/media, student cases, workforce entities, suppliers, audit logs, RBAC tables, workflows.

Proposed target schema: see `DXP_DATABASE_DESIGN.md` and `DXP_DATA_DICTIONARY.md`.

---

## 6. Existing API inventory

### Mounted (`src/app.js`)

`/health`, `/ready`, `/api/cruises`, `/api/leads`, `/api/contact`, `/api/newsletter`, `/api/flights`, `/api/business`, `/api/student`, `/api/transport`, `/api/discovery`, `/api/installments`, `/api/escrow`, `/api/qr`, `/api/bundles`, `/api/tourism`

### Present but not mounted

`admin.routes.js`, `worker.routes.js`, `cruise.routes.js` (DB packages), `cruiseSearch.routes.js`, root-legacy `booking.routes.js`

### Critical auth finding

- JWT **verify** middleware exists (`authenticate` / `authorize`).
- **No** `/api/auth/login` (or any `jwt.sign`) in backend source.
- Admin UI calls `POST /auth/login` and `/admin/*` — **not available** on the canonical mounted app.
- Route code expects role `staff`; User ENUM does **not** include `staff`.

Detail: `DXP_API_SPECIFICATION.md`.

---

## 7. Existing frontend inventory

### Marketing website — Complete (public)

- Full multi-pillar IA: tourism, flights, cruises, student, business, workforce, arrival, quote.
- Brand tokens: navy / royal / gold / Cinzel + Montserrat (`tokens.css`, `brand.js`).
- **Content is hardcoded** in `src/data/**` (CMS capability: **Not started** as a product).
- Live API usage: leads, contact, newsletter, installment preview only.

### Admin dashboard — Partially complete (wrong product framing)

- Login + Dashboard / Users / Bookings / Cruises CRUD UI.
- Still branded “Direct Cruise”; teal scaffold styles.
- Depends on unmounted `/auth` and `/admin` APIs.

### CMS capability report

| Capability | Status |
|------------|--------|
| Editable pages/sections from admin | Not started |
| Media library | Not started |
| Destinations/packages as DB content | Schema comments only; data in JS modules |
| Publish / unpublish / preview | Not started |
| Public site reads published CMS API | Not started (hardcoded) |
| Tourism API “cms-ready” stubs | Empty arrays from API |

---

## 8. Existing authentication report

| Item | Status |
|------|--------|
| Public customer accounts | Not started (by design for marketing SPA) |
| Staff login API | **Blocked** — no token issuance |
| Password hashing in seeder | Present (`bcryptjs`) |
| Frontend admin token storage | `localStorage` `adminToken` |
| RBAC tables / permissions | Not started (role string only) |
| Audit logging | Not started |

---

## 9. Business process map (as-is vs to-be)

### As-is (working)

```
Visitor → Marketing SPA (static content)
       → Quote / Contact / Newsletter / Tourism enquiry
       → POST /api/leads|contact|newsletter|tourism/enquiry
       → Lead row + optional SMTP email
       → Manual staff follow-up (outside system)
```

### As-is (partial / stub)

Bundle → escrow/installments/QR (auth required; demo payments gated).

### To-be (DXP target — not implemented)

See journeys in `DXP_CUSTOMER_JOURNEYS.md` and workflows in `DXP_WORKFLOW_CATALOGUE.md`.

---

## 10. Proposed DXP architecture (summary)

One **modular monolith**:

1. **Presentation:** Public SPA + Admin/Staff portal (Neptune theme) + future portals gated.
2. **Application modules:** CMS, CRM, Sales/ERP core, Travel ops, Student, Workforce, Suppliers, Finance support, Marketing, Support, Reports.
3. **Shared platform services:** AuthN/AuthZ, users/roles/permissions, notifications, documents, media, workflow, audit, search, settings.
4. **Data:** Shared **Contact / Organization** identity; service-specific case tables linked by FK — **no duplicate person per product**.
5. **Persistence:** Same Supabase PostgreSQL; introduce **versioned migrations** (replace alter-sync for DXP work).

Full write-up: `DXP_ARCHITECTURE.md`.

---

## 11. Navigation design (admin target)

Target sidebar sections per brief Part C. **Rule:** unfinished modules must not appear as empty links — use development status / feature flags.

Phase 1 ships shell + Overview + Administration (users/roles foundation) only.  
Detail: `DXP_MODULE_SPECIFICATION.md` § Navigation.

---

## 12. Documentation delivered (Part W)

| Document | Path | Status |
|----------|------|--------|
| Architecture | `docs/DXP_ARCHITECTURE.md` | Complete |
| Business requirements | `docs/DXP_BUSINESS_REQUIREMENTS.md` | Complete |
| Module specification | `docs/DXP_MODULE_SPECIFICATION.md` | Complete |
| Database design + ERD | `docs/DXP_DATABASE_DESIGN.md` | Complete |
| Data dictionary | `docs/DXP_DATA_DICTIONARY.md` | Complete |
| Customer journeys | `docs/DXP_CUSTOMER_JOURNEYS.md` | Complete |
| Role/permission matrix | `docs/DXP_ROLE_PERMISSION_MATRIX.md` | Complete |
| Workflow catalogue | `docs/DXP_WORKFLOW_CATALOGUE.md` | Complete |
| API specification | `docs/DXP_API_SPECIFICATION.md` | Complete |
| Implementation roadmap | `docs/DXP_IMPLEMENTATION_ROADMAP.md` | Complete |
| Test plan | `docs/DXP_TEST_PLAN.md` | Complete |
| User guide (staff outline) | `docs/DXP_USER_GUIDE.md` | Partially complete (outline; expands with phases) |
| Risk register | `docs/DXP_RISK_REGISTER.md` | Complete |
| This discovery report | `docs/DXP_PHASE0_DISCOVERY_REPORT.md` | Complete |

---

## 13. Phase 0 completion checklist

| Deliverable | Status |
|-------------|--------|
| Existing architecture report | Complete |
| Database inventory | Complete |
| API inventory | Complete |
| Frontend inventory | Complete |
| Authentication report | Complete |
| CMS capability report | Complete |
| Business process map | Complete |
| Proposed DXP architecture | Complete |
| ER diagram | Complete (Mermaid in DB design) |
| Data dictionary | Complete |
| Navigation design | Complete |
| Risk register | Complete |
| Implementation roadmap | Complete |
| Local git checkpoint | Complete |
| Application code changes | **Not started** (by design) |
| Migrations | **Not started** (awaiting approval) |

---

## 14. Decisions required before Phase 1

1. **Approve** Phase 0 architecture and roadmap.
2. Confirm admin app strategy: **rebuild Neptune admin shell** in `admin-dashboard` (recommended) vs new package.
3. Confirm migration approach: Sequelize migrations (recommended) vs alternative — **awaiting approval**.
4. Confirm local DB strategy (working Supabase project vs local Postgres) — prior local run showed DB tenant ENOTFOUND.
5. Confirm which Part C nav sections are visible in Phase 1 (recommend Overview + Administration only).
6. No commercial policy values (tax, commission, fees) until business provides them — system uses **configurable settings**.

---

## 15. Honest status legend used going forward

| Term | Meaning |
|------|---------|
| Complete | Backend + DB + UI + permissions + essential workflow verified |
| Partially complete | Real code exists but gaps block production use |
| Blocked | Cannot proceed without dependency/approval |
| Awaiting approval | Design ready; no build until authorized |
| Not started | No implementation |

---

**Next step after approval:** Phase 1 — Platform Foundation only (`DXP_IMPLEMENTATION_ROADMAP.md`).
