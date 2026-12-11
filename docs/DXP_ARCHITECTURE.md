# Neptune Quest DXP — Architecture

**Phase:** 0 design → **superseded for DXP core by Stage A decisions**  
**Status:** See `DXP_TECHNOLOGY_DECISIONS.md` and `DXP_TARGET_ARCHITECTURE.md`  
**Note:** Marketing site remains React 19 + Vite. DXP platform API is NestJS + Prisma on local PostgreSQL. Legacy Express retained only as a public lead/catalogue bridge.

---

## 1. Goals

Build the **central digital operating system** for Neptune Quest Limited: CMS + CRM + ERP-support + operations for tourism, cruises, flights, student logistics, corporate travel, and global workforce — as one integrated platform.

Non-goals for early phases:

- Replacing a statutory accounting package without approved tax/accounting rules.
- Live payment PSP activation.
- Live supplier GDS/NDC/cruise inventory without approval.
- Multi-tenant SaaS for other companies.
- Microservices split.

---

## 2. As-is architecture

```
[Browser]
    │
    ├─ marketing-website (React 19 + Vite SPA @ Vercel)
    │     VITE_API_URL ──► /api/leads|contact|newsletter|… 
    │     Content: hardcoded src/data/**
    │
    └─ admin-dashboard (scaffold)
          expects /auth/login + /admin/*  (NOT mounted on canonical API)

[API] backend/src/server.js → src/app.js (Express)
    │  Sequelize sync / sync(alter)
    ▼
[PostgreSQL] Supabase
```

**Problems:** no staff auth issuance; content not CMS-driven; Lead is a flat capture table; admin unmounted; finance/ops stubs; role model incomplete.

---

## 3. Target architecture — modular monolith

```
┌─────────────────────────────────────────────────────────────┐
│ PRESENTATION                                                 │
│  Public SPA │ Admin/Staff Portal │ (Future: supplier/        │
│             │                    │  candidate portals)       │
└──────────────────────────┬──────────────────────────────────┘
                           │ HTTPS + JWT (staff) / public forms
┌──────────────────────────▼──────────────────────────────────┐
│ API GATEWAY (Express app — single deployable)                │
│  helmet · CORS · rate limit · auth · validation · audit      │
└──────────────────────────┬──────────────────────────────────┘
                           │
┌──────────────────────────▼──────────────────────────────────┐
│ BUSINESS MODULES (packages under backend/src/modules/*)      │
│  cms │ crm │ sales │ travel │ student │ workforce │          │
│  suppliers │ finance │ marketing │ support │ reporting       │
└──────────────────────────┬──────────────────────────────────┘
                           │
┌──────────────────────────▼──────────────────────────────────┐
│ SHARED PLATFORM SERVICES                                     │
│  identity │ rbac │ notifications │ documents │ media │       │
│  workflow │ audit │ search │ settings │ integrations         │
└──────────────────────────┬──────────────────────────────────┘
                           │
┌──────────────────────────▼──────────────────────────────────┐
│ DATA — single PostgreSQL (Supabase)                          │
│  Sequelize models + versioned migrations                     │
└─────────────────────────────────────────────────────────────┘
```

### Why modular monolith

- Matches existing single Express + single DB deployment.
- Shared transactions across Lead → Quotation → Booking → Invoice.
- Avoids distributed complexity while allowing clear module boundaries.

---

## 4. Presentation layer

| Surface | Owner app | Phase |
|---------|-----------|-------|
| Public website | `frontend/marketing-website` | Continuously; CMS read from Phase 2 |
| Administration / staff workspace | Rebuild `frontend/admin-dashboard` with Neptune brand tokens | Phase 1+ |
| Executive dashboards | Admin Overview | Phase 1 framework; metrics Phase 3+ |
| Customer account portal | Future | Awaiting approval |
| Supplier / candidate portals | Future | Awaiting approval |

**UI system:** Reuse marketing tokens (`#021126`, `#1A3F73`, `#B4853C`, Cinzel/Montserrat). Do not use Direct Cruise teal scaffold as the DXP look.

---

## 5. Backend module layout (proposed)

```
backend/src/
  app.js                 # mount only
  server.js
  config/
  middleware/            # auth, rbac, rateLimit, validate, audit
  modules/
    identity/
    cms/
    crm/
    sales/
    travel/
    student/
    workforce/
    suppliers/
    finance/
    marketing/
    support/
    reporting/
  shared/
    services/            # mail, whatsapp interface, pdf, search
    utils/               # money (decimal-safe), ids
  models/                # Sequelize (evolve; group by domain)
  migrations/            # NEW — versioned, reversible where practical
```

Existing route files remain until migrated; prefer additive mounts (`/api/v1/...` or domain prefixes) without breaking public `/api/leads`.

---

## 6. Shared data principles

1. **Contact** is the person hub; **Organization** is the company hub.
2. A contact may hold many **relationships** (customer, student, candidate, employer contact, supplier contact).
3. Service cases (travel request, student case, job order, placement) reference contact/organization — they do **not** clone identity fields unnecessarily.
4. Soft-delete / archive for business records; hard delete only for pure drafts/media with no references (policy configurable).
5. Financial rows are append-only history; adjustments via authorized adjustment records.

---

## 7. Integration boundaries

| Integration | Interface | Activation |
|-------------|-----------|------------|
| SMTP email | Shared notification service | Existing; sandboxed in local/dev |
| WhatsApp | Interface + Twilio adapter | Demo unless approved |
| Cruise RapidAPI | Adapter exists | Optional; never invent prices |
| Cruisewatch/Odysseus | Unmounted adapters | Approval required |
| Payments | Interface only | `ENABLE_DEMO_PAYMENTS` false; no live PSP without approval |
| Mapbox | Frontend token | Optional |

---

## 8. Security architecture (baseline)

- Staff JWT (or session) issued only by authenticated login.
- Backend RBAC on every privileged route.
- Public forms rate-limited; no PII list endpoints without auth.
- Private documents: signed URLs or authenticated download — no public buckets for identity docs.
- Secrets only in env; never in repo.
- Audit log for create/update/approve/publish/export.
- Kenya Data Protection Act awareness: consent fields, retention settings, access minimization.

---

## 9. Content delivery (CMS → public site)

```
Editor (Admin) → draft page/sections → preview API (auth)
               → approve/publish → published snapshot
Public SPA → GET /api/cms/published/... only
```

Until CMS content exists for a route, keep current hardcoded fallback (feature flag / “content source” switch) so the live site does not go blank.

---

## 10. Configuration management

Commercial rules live in `system_settings` (or equivalent), marked:

- `default` — engineering placeholder, not business-approved
- `pending_approval` — visible to admins, not used in customer-facing totals until approved
- `approved` — usable in calculations

**Never hardcode** commission %, tax, refund, recruitment fees, or settlement rules without documented business approval.

---

## 11. Observability

- Existing: morgan logs, `/health`, `/ready`
- DXP add: structured audit events; optional request IDs
- Dashboards must label metrics as **actual / estimated / projected**

---

## 12. Explicit non-replacements

| Keep | Do not replace with |
|------|---------------------|
| Express API | Nest/Next API without approval |
| Sequelize | Prisma/TypeORM without approval |
| Supabase PG | Second DB or Mongo for core domain |
| Vite SPA public site | Full Next rewrite in Phase 1 (SSR may be later proposal) |

SSR/prerender for CMS SEO is a **documented future option**, not a Phase 1 requirement.
