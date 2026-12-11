# Stage A/B Delivery Report

**Date:** 2026-12-11  
**Checkpoint:** `refs/checkpoints/dxp-stage-a`  
**Production deploy / prod DB / GitHub push:** none

---

## 1. Implemented

- Technology selection documented and executed  
- Docker Compose local Postgres 16 + Redis  
- NestJS TypeScript API with Prisma migrations  
- Auth (Argon2id, JWT access, rotating refresh), RBAC, audit, users, overview  
- Neptune-branded admin shell (login, dashboard, users, roles, audit)  

## 2. Technologies selected

NestJS, TypeScript, Prisma, PostgreSQL (Docker), Vite React TS admin, Argon2id, JWT+refresh, Helmet, Throttler, Zod/class-validator. Redis reserved for BullMQ later.

## 3. Retained / replaced

| Retained | Replaced for DXP |
|----------|------------------|
| Marketing Vite React SPA | — |
| Legacy Express for public leads | Express as DXP core |
| PostgreSQL engine | Sequelize sync/alter for DXP |
| — | Direct Cruise admin scaffold |

## 4. Database changes

Local only: migration `20261211055858_dxp_foundation` creating `dxp_*` tables. Seeded roles/permissions/super admin. **Production untouched.**

## 5. Security controls

Argon2id, JWT+refresh rotation, login throttle, RBAC guards, Helmet/CSP baseline, CORS allowlist, validation whitelist, audit on login/mutations, deny-by-default permissions, no fabricated finance metrics.

## 6. Tests

Unit: PASS (1). Build: PASS. Manual smoke: health/login/dashboard/401 — PASS. See `DXP_TEST_RESULTS.md`.

## 7. Known issues / unresolved

- MFA enforce policy awaiting business decision  
- Broader automated auth tests pending  
- npm audit vulnerabilities to triage  
- Admin user-create UI not yet built (API ready)  
- Port 5433/5434 occupied by other local stacks — DXP uses **5435**

## 8. Checkpoint

`docs/dxp-phase1/GIT_CHECKPOINT.md` · Phase 0 checkpoint preserved.

## 9. Next (Stage C)

CMS foundation on Nest+Prisma; media private storage adapter; publish/preview; keep marketing hardcoded fallback.

## 10. Confirmation

No production deployment or production data changes.
