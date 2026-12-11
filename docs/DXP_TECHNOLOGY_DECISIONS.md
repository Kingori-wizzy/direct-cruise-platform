# Neptune Quest DXP — Technology Decisions

**Stage:** A (decided and binding for implementation)  
**Date:** 2026-12-11  
**Authority:** Phase 1 technical implementation authorization

---

## 1. Decision summary

| Layer | Selected | Replaces / status |
|-------|----------|-------------------|
| Architecture | **Modular monolith** | Confirmed (no microservices) |
| Platform API | **NestJS 11 + TypeScript** | New DXP API (`apps/api`); legacy Express retained temporarily for public marketing leads |
| Public website | **React 19 + Vite** (retain) | No rewrite in Stage B; CMS cutover later with dual-read |
| Admin portal | **React 19 + Vite + TypeScript** (rebuild) | Replaces Direct Cruise `admin-dashboard` scaffold |
| Database | **PostgreSQL 16** | Same engine; **local Docker for DXP**; production Supabase untouched |
| Data access | **Prisma** | Replaces Sequelize for DXP schema (migrations-first) |
| Auth | **Argon2id + JWT access + rotating refresh tokens (DB)** | New staff auth; MFA TOTP hooks for privileged roles |
| Validation | **Zod** (+ Nest pipes) | Shared request contracts |
| Cache / queue | **Redis** + **BullMQ** (infra ready; workers incremental) | Optional for Stage B notifications stub |
| Search (near-term) | **PostgreSQL** `pg_trgm` / FTS | Dedicated search deferred |
| Files | **Private local storage adapter** → S3-compatible later | No public buckets for sensitive docs |
| Tests | **Vitest** (admin) · **Jest** (Nest) · **Supertest** | E2E Playwright deferred to hardening |
| Package layout | **npm workspaces** under `apps/*` | Legacy `backend/` + `frontend/marketing-website` kept |

---

## 2. Evaluation notes

### Frontend

| Option | Verdict |
|--------|---------|
| Vite React (current marketing) | **Retain** for public site — polished, deployed, low rewrite risk |
| Next.js App Router | Strong for future CMS SSR/SEO; **deferred** until CMS Stage C needs server rendering — avoid dual migration now |
| Rebuild admin on Vite+TS | **Selected** — matches marketing toolchain, fast admin SPA, Neptune tokens reusable; SSR not required for staff UI |

### Backend

| Option | Verdict |
|--------|---------|
| Express (current) | Insufficient structure for 15+ domains without becoming unmaintainable; keep as **legacy bridge** only |
| Fastify | Excellent performance; weaker batteries for large modular RBAC/DI |
| **NestJS** | **Selected** — modules, guards, DI, OpenAPI, enterprise patterns align with CMS+CRM+ERP monolith |

### ORM

| Option | Verdict |
|--------|---------|
| Sequelize | Current; sync/alter risk (R05); weak migrations story |
| TypeORM | Heavy; decorator pitfalls |
| Drizzle | Excellent SQL control; smaller ecosystem for Nest |
| **Prisma** | **Selected** — first-class migrations, type-safe client, clear upgrade path |

### Auth

- Passwords: **Argon2id** (OWASP-aligned), not bcrypt for new hashes (legacy bcrypt verifiable during any future user import).
- Access JWT: short-lived (15m).
- Refresh: opaque token hashed at rest, rotation, reuse detection.
- Privileged MFA: TOTP secret fields + enrollment endpoints in foundation; **enforcement configurable** (default off until ops policy set).
- Login: IP+account throttling; generic error messages.

### Why not microservices

Single company, shared transactions (quote→booking→invoice), one ops team. Modular Nest boundaries give isolation without network complexity.

---

## 3. Coexistence strategy

```
Marketing SPA ──► legacy Express `/api/leads|contact|…`  (unchanged until CRM Stage D)
Admin SPA     ──► NestJS DXP API `/api/v1/…`             (new)
Legacy Express + Sequelize + remote Supabase           (do not migrate/alter from DXP work)
Local Docker Postgres                                  (DXP Prisma only)
```

---

## 4. Rejected for now

- Rewriting marketing site to Next.js in Stage B  
- MongoDB / second primary DB  
- GraphQL federation  
- Kafka / event mesh  
- Replacing PostgreSQL  

---

## 5. Unresolved business decisions (configurable only)

- MFA mandatory for which roles  
- Password rotation policy duration  
- Session absolute timeout  
- Document retention periods (Kenya DPA legal review)  
- All commercial fee/tax/commission values  
