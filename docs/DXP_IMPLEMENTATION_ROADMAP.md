# Neptune Quest DXP — Implementation Roadmap

**Phase:** Stage B foundation in progress under Phase 1 authorization  
**Constraints:** Local-only; no deploy; no GitHub push; no prod DB writes; no live payments/supplier activation.

**Stack change (authorized):** NestJS + Prisma + Vite TS admin; see `DXP_TECHNOLOGY_DECISIONS.md` (supersedes Phase 0 “keep Express/Sequelize for DXP core”).

---

## Phase overview

| Phase | Name | Outcome | Status |
|-------|------|---------|--------|
| 0 | Discovery & architecture | This documentation pack | **Complete** |
| 1 | Platform foundation | Admin shell, auth, RBAC, audit, shared UI | **Partially complete** (Stage B) |
| 2 | CMS | Content + publish + public read API + fallback | Not started |
| 3 | CRM | Contacts, leads, 360, tasks, pipelines | Not started |
| 4 | Sales & core ERP | Quotes, bookings, reservations, invoices, payments | Not started |
| 5 | Service-specific ops | Safari→Flights/Cruise→Student→Corporate→Workforce→Transfers | Not started |
| 6 | Finance & suppliers | Suppliers, costs, AR/AP views, reports | Not started |
| 7 | Marketing & support | Campaigns, calendar, tickets, timeline | Not started |
| 8 | Integration & QA | E2E acceptance, hardening | Not started |

---

## Phase 0 exit criteria

- [x] Architecture verified  
- [x] Inventories complete  
- [x] ERD + data dictionary  
- [x] Journeys + RBAC + workflows  
- [x] Roadmap + risks + tests  
- [x] Local git checkpoint  
- [ ] **Stakeholder approval to start Phase 1**

---

## Phase 1 — Platform foundation (planned work)

1. Local DB connectivity restored (Supabase or local Postgres) — **Blocked** until credentials/environment fixed.  
2. Sequelize migrations infrastructure.  
3. Auth login/logout/me; fix role model (`staff` etc.).  
4. Roles/permissions tables + seed.  
5. Mount secure admin APIs; retire broken Direct Cruise assumptions.  
6. Rebuild admin shell with Neptune tokens; Overview + Administration.  
7. Audit log service + viewer.  
8. Notification framework stubs.  
9. Global search stub.  
10. Shared DataTable/Form primitives.  

**Do not** start CMS migrations until Phase 1 verified.

---

## Phase 2 highlights

- CMS schema + media storage decision  
- Page builder controlled sections  
- Homepage/destinations/packages editors  
- Public published content API  
- Dual-run: hardcoded fallback until cutover per route  

---

## Phase 3–8

Follow Part U order in the project brief. After each phase: Phase Delivery Report (Part X).

---

## Dependency graph

```
Phase0 approval
    → Phase1 (auth/RBAC/shell)
        → Phase2 (CMS) ┐
        → Phase3 (CRM) ┴→ Phase4 (Sales) → Phase5 (ops modules)
                              ↓
                         Phase6 (finance/suppliers)
                              ↓
                         Phase7 (marketing/support)
                              ↓
                         Phase8 (E2E QA)
```

CRM and CMS can partially parallelize after Phase 1, but shared Contact identity should land before heavy sales.

---

## Effort posture

This is a multi-phase enterprise build. Each phase must ship **working** vertical slices, not empty nav. Prefer fewer complete screens over many placeholders.
