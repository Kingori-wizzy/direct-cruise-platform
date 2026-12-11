# DXP Module Completion Matrix

**Updated:** 2026-12-11

| Module | Nav | DB | API | UI list/create/edit | Workflow extras | Tests | Overall |
|--------|-----|----|-----|---------------------|-----------------|-------|---------|
| Auth / RBAC / Audit | Yes | Yes | Yes | Yes | refresh/MFA hooks | Partial | **Complete** (foundation) |
| Overview | Yes | Yes | Yes | Dashboard | alerts | Smoke | **Complete** |
| CMS | Yes | Yes | Yes | Yes | page builder, publish/unpublish, public read | Smoke | **Partially complete** |
| CRM | Yes | Yes | Yes | Yes | Customer 360 (basic) | Smoke | **Partially complete** |
| Sales | Yes | Yes | Yes | Yes | quote items, accept, convert booking | Smoke | **Partially complete** |
| Travel ops | Yes | Yes | Yes | Yes | — | Smoke | **Partially complete** |
| Student | Yes | Yes | Yes | Yes | — | — | **Partially complete** |
| Workforce | Yes | Yes | Yes | Yes | — | — | **Partially complete** |
| Suppliers | Yes | Yes | Yes | Yes | rates provenance fields | — | **Partially complete** |
| Finance | Yes | Yes | Yes | Yes | payment record (no gateway) | — | **Partially complete** |
| Marketing | Yes | Yes | Yes | Yes | — | — | **Partially complete** |
| Support | Yes | Yes | Yes | Yes | — | — | **Partially complete** |
| Reports | Yes | via counts | overview | hub | exports | — | **Partially complete** |
| Documents | Yes | Yes | Yes | metadata CRUD | private binary storage | — | **Partially complete** |
| Public marketing bridge | — | legacy | Express leads | — | preserved | — | **Complete** (legacy) |

**Not claiming Complete** for service modules until deeper E2E journeys (itinerary day builder UI, merge duplicates, PDF generation, file binary upload, Playwright suite) are finished.
