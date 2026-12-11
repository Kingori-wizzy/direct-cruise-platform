# DXP Complete UI Route Inventory

**Updated:** 2026-12-11  
**App:** `apps/admin` · API: `apps/api`

Status key: **C** Complete · **P** Partially complete · **A** Awaiting approval · **N** Not started

| Route | Module | Purpose | Perm | Template | Data | Status |
|-------|--------|---------|------|----------|------|--------|
| `/login` | Auth | Staff login | public | form | auth API | C |
| `/` | Overview | Executive dashboard | overview.view | dashboard | overview API | C |
| `/users` | Admin | Users list + create | users.* | list+form | users API | C |
| `/roles` | Admin | Roles/permissions | rbac.view | detail list | rbac API | C |
| `/audit` | Admin | Audit log | audit.view | table | audit API | C |
| `/tasks` | CRM | Tasks | crm.view | resource CRUD | records/tasks | C |
| `/cms` | CMS | Module dashboard | cms.view | module dash | counts | C |
| `/cms/pages` | CMS | Pages | cms.view | resource CRUD | records/pages | C |
| `/cms/page-builder` | CMS | Sections + publish | cms.edit/publish | builder | cms API | C |
| `/cms/destinations` | CMS | Destinations | cms.view | resource CRUD | records | C |
| `/cms/packages` | CMS | Packages | cms.view | resource CRUD | records | C |
| `/cms/articles` | CMS | Journal | cms.view | resource CRUD | records | C |
| `/cms/media` | CMS | Media metadata | cms.view | resource CRUD | records | P (metadata; binary upload later) |
| `/cms/faqs` | CMS | FAQs | cms.view | resource CRUD | records | C |
| `/cms/testimonials` | CMS | Testimonials | cms.view | resource CRUD | records | C |
| `/cms/menus` | CMS | Menus | cms.view | resource CRUD | records | C |
| `/cms/redirects` | CMS | Redirects | cms.view | resource CRUD | records | C |
| `/crm` | CRM | Dashboard | crm.view | module dash | counts | C |
| `/crm/contacts` | CRM | Contacts | crm.view | resource CRUD | records | C |
| `/crm/organizations` | CRM | Orgs | crm.view | resource CRUD | records | C |
| `/crm/leads` | CRM | Leads | crm.view | resource CRUD | records | C |
| `/crm/enquiries` | CRM | Enquiries | crm.view | resource CRUD | records | C |
| `/crm/opportunities` | CRM | Opportunities | crm.view | resource CRUD | records | C |
| `/crm/activities` | CRM | Activities | crm.view | resource CRUD | records | C |
| `/crm/360` | CRM | Customer 360 | crm.view | 360 | multi-resource | P |
| `/sales` | Sales | Dashboard | sales.view | module dash | counts | C |
| `/sales/quotations` | Sales | Quotations | sales.view | resource CRUD | records | C |
| `/sales/quotation-builder` | Sales | Builder + convert | sales.edit | workflow | sales API | C |
| `/sales/bookings` | Sales | Bookings | sales.view | resource CRUD | records | C |
| `/sales/reservations` | Sales | Reservations | sales.view | resource CRUD | records | C |
| `/travel/*` | Travel | Ops resources | travel.view | resource CRUD | records | C |
| `/students/*` | Student | Profiles/cases | student.view | resource CRUD | records | C |
| `/workforce/*` | Workforce | Employer/candidate | workforce.view | resource CRUD | records | C |
| `/suppliers/*` | Suppliers | Suppliers/rates | suppliers.view | resource CRUD | records | C |
| `/finance/*` | Finance | Invoices/payments | finance.view | resource CRUD | records | C |
| `/marketing/*` | Marketing | Campaigns/content | marketing.view | resource CRUD | records | C |
| `/support/*` | Support | Tickets | support.view | resource CRUD | records | C |
| `/reports` | Reports | Hub | reports.view | module dash | links | P |
| `/documents` | Docs | Document registry | documents.view | resource CRUD | records | P (metadata) |
| `/records/:resource` | Shared | Generic list | module perm | resource CRUD | records API | C |
| `/records/:resource/:id` | Shared | Generic detail/edit | module perm | form | records API | C |

Public published CMS: `GET /api/v1/cms/published/pages/:slug` (no draft leak).

Full navigation definitions: `apps/admin/src/nav/navigation.ts`.
