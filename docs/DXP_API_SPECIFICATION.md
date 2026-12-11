# Neptune Quest DXP — API Specification

**Phase:** 0  
**Status:** Inventory complete; target surface awaiting approval  
**Base URL:** `VITE_API_URL` (e.g. `http://localhost:5000/api` local; production currently live site API)

---

## 1. Existing mounted API (as-is)

| Method | Path | Auth | Purpose | Status |
|--------|------|------|---------|--------|
| GET | `/health` | No | Liveness + DB | Complete |
| GET | `/ready` | No | Readiness | Complete |
| GET | `/api/cruises/search` | No | RapidAPI/fallback search | Partially complete |
| GET | `/api/cruises/companies` | No | Companies list | Partially complete |
| GET | `/api/cruises/price-history/:id` | No | Price history | Partially complete |
| POST | `/api/cruises/price-alert` | No | Alert (incomplete) | Partially complete |
| POST | `/api/leads` | No + rate limit | Lead capture + email | Complete (MVP) |
| GET | `/api/leads` | admin/staff JWT | List leads | Blocked (no login issuance) |
| GET | `/api/leads/:id` | admin/staff | Get lead | Blocked |
| PUT | `/api/leads/:id/status` | admin/staff | Status | Blocked |
| POST | `/api/leads/:id/note` | admin/staff | Note | Blocked |
| POST | `/api/contact` | No + RL | Contact → Lead | Complete (MVP) |
| POST | `/api/newsletter` | No + RL | Newsletter → Lead | Complete (MVP) |
| GET | `/api/flights/search` | No | Catalogue search | Partially complete |
| GET | `/api/flights/:id` | No | Flight detail | Partially complete |
| GET | `/api/business/companies` | No | Demo directory | Partially complete |
| GET | `/api/business/companies/:id` | No | Demo profile | Partially complete |
| POST | `/api/business/enquiry` | No | → Lead | Complete (MVP) |
| POST | `/api/business/concierge` | JWT | Stub | Partially complete |
| GET | `/api/student/services` | No | Catalogue | Partially complete |
| POST | `/api/student/enquiry` | No | → Lead | Complete (MVP) |
| GET | `/api/transport/types` | No | Types | Partially complete |
| POST | `/api/transport/quote` | No | Simple quote | Partially complete |
| GET | `/api/discovery/search` | No | Omni search | Partially complete |
| GET | `/api/installments/preview` | No | Split calculator | Complete (calc) |
| POST | `/api/installments/create` | JWT | Create plan | Blocked without auth |
| GET | `/api/installments/plan/:bundleId` | JWT | Get plan | Blocked |
| POST | `/api/installments/pay/:paymentId` | JWT | Demo pay | Gated / Not for prod |
| GET/POST | `/api/escrow/*` | JWT (+ admin release) | Demo escrow | Stub |
| GET/POST | `/api/qr/*` | JWT | QR generate/verify/scan | Partially complete |
| CRUD-ish | `/api/bundles/*` | JWT | Bundle cart | Partially complete |
| GET | `/api/tourism/...` | No | Empty CMS-ready stubs | Not started (content) |
| POST | `/api/tourism/enquiry` | No + RL | → Lead | Complete (MVP) |

### Unmounted (code exists)

| Router | Intended | Notes |
|--------|----------|-------|
| `admin.routes.js` | `/api/admin/*` | Admin CRUD; not mounted |
| Auth login | `/api/auth/login` | **Missing entirely** (admin UI expects it) |
| `worker.routes.js` | workforce jobs demo | Unmounted |
| `cruise.routes.js` | DB cruise packages | Unmounted |
| `cruiseSearch.routes.js` | Multi-provider + locks | Unmounted; needs Redis |

---

## 2. Target API conventions (DXP)

- JSON request/response.
- Errors: `{ success: false, message, code? }`
- Auth: `Authorization: Bearer <token>`
- RBAC checked server-side.
- Public write endpoints remain rate-limited.
- Money fields as strings or decimal-safe numbers; currency always present.
- List endpoints: `page`, `pageSize`, `sort`, `q`, filters.
- Idempotency keys for payment recording / workflow transitions (Phase 4+).

### Proposed prefixes

| Prefix | Module |
|--------|--------|
| `/api/auth` | Login, logout, me, password |
| `/api/admin/users`, `/roles`, `/permissions` | Identity |
| `/api/cms/*` | CMS |
| `/api/crm/*` | Contacts, leads, orgs, tasks |
| `/api/sales/*` | Quotes, bookings |
| `/api/travel/*` | Ops |
| `/api/students/*` | Student cases |
| `/api/workforce/*` | Employers, candidates |
| `/api/suppliers/*` | Suppliers |
| `/api/finance/*` | Invoices, payments |
| `/api/marketing/*` | Campaigns |
| `/api/support/*` | Tickets |
| `/api/reports/*` | Reporting |
| `/api/search` | Global search |
| `/api/audit` | Audit read |

**Preserve** existing public form paths (`/api/leads`, `/api/contact`, …) for marketing site compatibility; internally write to CRM.

---

## 3. Auth API (Phase 1 — to build)

| Method | Path | Body | Result |
|--------|------|------|--------|
| POST | `/api/auth/login` | email, password | access token + user profile (roles) |
| POST | `/api/auth/logout` | — | invalidate (if denylist/session) |
| GET | `/api/auth/me` | — | current user |
| POST | `/api/auth/change-password` | … | authenticated |

Passwords never returned. Lockout/rate-limit login — required.

---

## 4. Compatibility commitments

1. Do not break marketing `submitLead` / contact / newsletter without coordinated FE change.
2. Admin DXP will stop depending on unmounted Direct Cruise `/admin` cruise CRUD as the primary model; replace with module APIs.
3. Demo payment endpoints remain disabled unless `ENABLE_DEMO_PAYMENTS=true` (local only).
