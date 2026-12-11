# Neptune Quest DXP — Risk Register

**Phase:** 0  
**Status:** Complete (living document)  
**Date:** 2026-12-11

| ID | Risk | Impact | Likelihood | Mitigation | Owner | Status |
|----|------|--------|------------|------------|-------|--------|
| R01 | Scope explosion — building all Part C nav as empty shells | High | High | Phase gates; hide unfinished modules; honest status labels | Architecture | Open |
| R02 | Invented commercial rules (tax, commission, fees) | High | Medium | Configurable settings + approval flags; refuse hardcoding | Product/Finance | Open |
| R03 | Broken staff auth (no JWT issuance; admin expects `/auth/login`) | High | Certain (as-is) | Phase 1 auth first | Engineering | Open |
| R04 | Role model inconsistency (`staff` vs ENUM) | High | Certain | RBAC migration + seed mapping | Engineering | Open |
| R05 | `sync({ alter: true })` damages shared DB | High | Medium | Migrations only; ban alter-sync on shared envs | Engineering | Open |
| R06 | Local/prod DB credentials invalid (ENOTFOUND observed) | High | High | Restore local Postgres or valid Supabase project before Phase 1 data work | Engineering | Open |
| R07 | Accidental production writes / deploys / pushes | High | Medium | Local-only rule; no push; checkpoint refs | All | Open |
| R08 | Duplicate person records per service line | High | High | Central Contact model before CRM/Sales scale | Architecture | Open |
| R09 | CMS cutover blanks public site | High | Medium | Fallback to hardcoded content until publish verified | Engineering | Open |
| R10 | Static catalogue presented as live inventory | High | Medium | Inventory notices; no fake availability | Product/Eng | Open |
| R11 | Sensitive student/candidate docs exposed | Critical | Medium | Private storage + RBAC + audit; no public URLs | Security | Open |
| R12 | Demo payments mistaken for live finance | High | Medium | Keep `ENABLE_DEMO_PAYMENTS=false`; separate real payment recording | Finance/Eng | Open |
| R13 | Unmounted admin/cruiseSearch code creates confusion | Medium | High | Document inventory; mount only after hardening | Engineering | Open |
| R14 | SPA SEO limits for CMS pages | Medium | High | Later prerender/SSR proposal; sitemap regeneration from CMS | Engineering | Open |
| R15 | WhatsApp/Twilio sends real messages in dev | Medium | Medium | Demo mode default; approval for live | Engineering | Open |
| R16 | Kenya DPA / destination privacy non-compliance | High | Medium | Consent fields, retention settings, access minimization | Compliance | Open |
| R17 | Employment/visa guarantee language in automation | Critical | Low–Med | Copy review; workflow text from approved templates only | Legal/Product | Open |
| R18 | Uncommitted local marketing changes diverge from DXP work | Medium | Medium | Checkpoint preserved; coordinate merges | Engineering | Open |
| R19 | Dual legacy `backend/app.js` vs `src/app.js` | Medium | Medium | Single canonical entry; document; eventually remove legacy | Engineering | Open |
| R20 | No automated E2E/CI | Medium | High | Add tests from Phase 1 gates onward | QA/Eng | Open |

---

## Risk acceptance notes

- R03–R06 are **blocking** for meaningful Phase 1 data work.  
- R01 is process-controlled: empty placeholder pages are explicitly disallowed.  
- Financial and recruitment policy risks remain **Awaiting approval** of business rules.
