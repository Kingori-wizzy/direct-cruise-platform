# Neptune Quest DXP — Role & Permission Matrix

**Phase:** 0  
**Status:** Design — awaiting approval  
**As-is:** `users.role` ENUM `passenger|admin|vendor`; middleware also checks `staff` (inconsistent). No permission table.

---

## 1. Permission verbs

`view` · `create` · `edit` · `archive` · `approve` · `publish` · `export` · `finance_adjust` · `document_sensitive` · `assign` · `admin_settings`

Permissions are resource-scoped, e.g. `crm.leads.view`, `cms.pages.publish`, `finance.payments.create`.

---

## 2. Suggested roles (initial)

| Role | Intent |
|------|--------|
| Super Administrator | Full technical + config |
| Managing Director | Broad view + high approvals |
| Operations Manager | Ops + assignment |
| Sales Manager | Pipeline + quote approvals (non-statutory) |
| Travel Consultant | Leads, quotes, bookings (limited finance) |
| Safari Operations Officer | Safari ops |
| Cruise Consultant | Cruise sales/ops |
| Student Services Officer | Student cases + limited docs |
| Workforce Recruitment Manager | Employer/job orders |
| Recruiter | Candidates/applications (no unrelated finance) |
| Finance Officer | Invoices/payments record |
| Accountant | Finance reports + adjustments (authorized) |
| Marketing Manager | Campaigns |
| Content Editor | CMS draft/edit; publish only if granted |
| Customer Support Officer | Tickets/comms |
| Supplier Manager | Suppliers/contracts |
| Read-only Auditor | View permitted audit + records |

Exact grants are configurable after Phase 1 RBAC tables exist.

---

## 3. Matrix (illustrative defaults)

| Resource | Content Editor | Travel Consultant | Finance Officer | Recruiter | Auditor |
|----------|----------------|-------------------|-----------------|-----------|---------|
| CMS pages draft | create/edit | — | — | — | view |
| CMS publish | — (unless granted) | — | — | — | — |
| CRM contacts/leads | — | view/create/edit | view | view limited | view |
| Quotations | — | create/edit/send | view | — | view |
| finance_adjust | — | — | limited | — | — |
| Record payments | — | — | create | — | view |
| Student sensitive docs | — | — | — | — | if granted |
| Candidate docs | — | — | — | view/edit assigned | if granted |
| Export PII | — | manager+ | finance | manager+ | view-only export policy |
| Admin settings | — | — | — | — | — |

**Rules from brief:**

- Editors prepare content; publish requires authorization.  
- Sales prepare quotes; cannot unrestricted financial adjustments.  
- Finance records payments; cannot silently alter original quotations.  
- Recruiters: candidate info, not unrelated financials.  
- Marketing: no sensitive student/candidate docs.  
- Auditors: read-only where permitted.

---

## 4. Enforcement

1. Backend middleware loads permissions from DB (Phase 1+).  
2. Frontend hides nav/actions for UX only — **never** sole control.  
3. Document downloads check `document_sensitive` + entity ACL.  
4. Public APIs remain unauthenticated only for approved form endpoints.

---

## 5. Migration from as-is roles

| Current | Mapping proposal |
|---------|------------------|
| admin | Super Administrator or Operations Manager (decide) |
| vendor | Future supplier portal user — not staff DXP by default |
| passenger | Customer identity future — out of staff RBAC |
| staff (code-only) | Travel Consultant / Support — add to DB |

Seed script must create DXP roles without breaking existing seeded users — **awaiting approval** of mapping.
