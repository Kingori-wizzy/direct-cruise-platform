# API Implementation Status

**Base:** `/api/v1`

| Area | Endpoints | Status |
|------|-----------|--------|
| Auth | login, refresh, logout, me, change-password | Complete |
| Users / RBAC / Audit | CRUD-ish + lists | Complete |
| Overview | dashboard | Complete |
| Records registry | GET/POST/PATCH/DELETE `/records/:resource` | Complete |
| CMS workflows | sections, publish, unpublish, preview, published slug | Complete |
| Sales workflows | quotation items, accept, convert-booking | Complete |
| Legacy Express | leads/contact/etc. | Preserved separately |

Resource keys: see `apps/api/src/records/resource.registry.ts`.
