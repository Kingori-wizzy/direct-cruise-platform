# Neptune Quest DXP — Module Specification

**Phase:** 0  
**Status:** Awaiting approval  
**Rule:** Navigation entries without working backend+UI+permissions stay hidden or marked unavailable.

---

## 1. Admin navigation (target)

Collapsible sidebar. Neptune brand. Desktop-primary.

| Section | Items (target) | First delivery phase |
|---------|----------------|----------------------|
| Overview | Executive Dashboard, Business Performance, Sales Overview, Operational Overview, Alerts and Tasks | 1 (shell + empty honest states), metrics 3–6 |
| CMS | Pages, Page Builder, Menus, Homepage, Destinations, Packages, Media, Blog, FAQs, SEO, Forms/Settings, Publishing | 2 |
| CRM | Dashboard, Contacts, Organizations, Leads, Enquiries, Opportunities, Profiles, Tasks, Communications, Support links | 3 |
| Sales | Pipeline, Requests, Quotations, Proposals, Orders, Bookings, Invoices, Receipts, Sales Reports | 4 |
| Travel Operations | Requests, Flights, Safaris, Packages, Cruises, Hotels, Transfers, Itineraries, Documents | 5 |
| Student Services | Enquiries, Profiles, Cases, Travel Planning, Documents, Follow-up | 5 |
| Global Workforce | Dashboard, Employers, Job Orders, Candidates, Applications, Interviews, Placements, Compliance | 5 |
| Supplier Management | Suppliers, Contracts, Rates, Payments, Performance | 6 |
| Finance | Dashboard, Invoices, Payments, Bills, Expenses, AR/AP, Reports | 6 |
| Marketing | Campaigns, Calendar, Attribution, Analytics | 7 |
| Customer Support | Tickets, Conversations, Knowledge Base | 7 |
| Reports | Cross-module reports | 4–8 incremental |
| Administration | Users, Roles, Permissions, Workflows, Notifications, Settings, Audit, Integrations, Data | 1 |

---

## 2. Module specs (summary)

### M-PLT Platform foundation — Phase 1

| Capability | Spec |
|------------|------|
| Admin shell | Header, sidebar, breadcrumbs, responsive layout, Neptune tokens |
| Auth | Login, logout, token refresh policy, password change |
| RBAC | Roles/permissions seed; route guards FE+BE |
| Audit | Write service + admin viewer (read) |
| Notifications framework | In-app store + email adapter interface |
| Global search foundation | Indexed entities expandable |
| Shared UI | DataTable, Form layout, StatusBadge, Empty/Loading/Error, ConfirmDialog |

**Ready when:** Staff can log in locally, see shell, access permitted Administration screens, failed login locked appropriately, unauthorized API returns 401/403.

### M-CMS — Phase 2

Pages CRUD + versions; section builder (controlled types); media library; homepage sections; destinations/packages editors; blog; menus; FAQs; SEO; preview; publish/unpublish.

**Public:** marketing site consumes published APIs with **hardcoded fallback** until migrated page-by-page.

### M-CRM — Phase 3

Contacts, orgs, leads (ingest from existing form endpoints), pipelines, customer 360, tasks, activities, segmentation foundations.

### M-SALES / ERP core — Phase 4

Travel requests, quotation builder, versions, PDF, bookings, reservations links, documents, invoices, payment recording.

### M-OPS service lines — Phase 5

Safari, flights, cruise, student, corporate, workforce, transfers — each with own statuses + dashboards; shared CRM/sales services.

### M-SUP + M-FIN — Phase 6

Supplier registry/approvals/rates provenance; finance dashboards from actual records; policy settings gated.

### M-MKT + M-SUPP — Phase 7

Campaigns, content calendar, attribution; tickets + communication timeline.

### M-QA integration — Phase 8

E2E journeys, permission tests, performance/security pass.

---

## 3. Shared components (frontend)

Reuse/adapt:

- Marketing `tokens.css` / `brand.js` for admin theme
- Admin `AuthContext` pattern (rewrite branding)
- Marketing `ErrorBoundary`, `StateBlocks`, `SortSelect`
- Tourism `schema.js` as CMS field contract reference

Do not reuse cinematic marketing motion as admin defaults.

---

## 4. Module readiness criteria

A module may be marked **Complete** only if:

1. Persisted data model + migration  
2. Authenticated API with RBAC  
3. Admin UI with real data (not mocks)  
4. Essential workflow works end-to-end  
5. Audit events for critical actions  
6. Empty/loading/error states  
7. Documented in API + user guide sections  

Otherwise: Partially complete / Not started / Blocked / Awaiting approval.
