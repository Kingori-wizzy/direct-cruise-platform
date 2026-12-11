# Neptune Quest DXP — Business Requirements

**Phase:** 0  
**Status:** Awaiting approval  
**Rule:** No invented commercial policies. Unconfirmed rules → configurable settings + approval flag.

---

## 1. Business context

Neptune Quest Limited operates a multi-pillar travel and mobility business from Nairobi, including:

- Tourism and safaris (Kenya focus; multi-country architecture intended)
- Flights (catalogue / assisted booking — not live GDS inventory by default)
- Cruises (discovery + assisted quotation)
- Holiday packages and hotels/stays
- Student logistics for **already accepted** students
- Corporate / business travel and directory concierge
- Arrival / transfer logistics
- Global workforce solutions (employer + candidate sides; ethical recruitment messaging)

The DXP is the internal operating system connecting website content, customer relationships, sales, operations, suppliers, finance support, marketing, and support.

---

## 2. Stakeholders

| Stakeholder | Needs |
|-------------|--------|
| Directors / management | Dashboards, approvals, performance, auditability |
| Sales / consultants | Leads, quotes, follow-ups, customer 360 |
| Operations | Bookings, reservations, itineraries, tasks |
| Student services | Cases, documents, arrival checklists |
| Workforce / recruiters | Employers, job orders, candidates, placements |
| Finance | Invoices, payments, AP/AR views (policy-gated) |
| Marketing / content | CMS, campaigns, attribution |
| Support | Tickets, communication timeline |
| Customers (public) | Accurate content, enquiry paths, honest inventory notices |
| Auditors | Read-only trails |

---

## 3. Functional requirement domains

### BR-CMS — Content management

- Manage pages, sections, media, destinations, packages, blog, FAQs, nav, SEO without code deploys for ordinary content.
- Draft → review → publish → unpublish with preview and revision history.
- Public site shows **published** content only.

### BR-CRM — Relationships

- Central contacts and organizations; multi-role relationships.
- Leads/enquiries from all channels with source + UTM when available.
- Pipelines configurable per service line.
- Customer 360 view; tasks/follow-ups; segmentation with consent respect.
- Controlled duplicate detection; **no auto-merge by name alone**.

### BR-SALES — Commercial lifecycle

- Lead → enquiry → qualification → quotation → proposal → order → booking → payment records → delivery → feedback.
- Service-specific stages allowed.
- Server-validated quote totals; decimal-safe money.
- Quote acceptance does not imply booking until explicit confirmation.

### BR-OPS — Travel operations

- Travel requests, reservations, itineraries, operational tasks, documents.
- Distinguish catalogue/static data from confirmed supplier availability.

### BR-STUDENT — Student logistics

- Cases for accepted students only (not university admissions).
- Flights, accommodation, pickup, documents, departure/arrival checklists.
- Strict document ACL.

### BR-WF — Global workforce

- Employer and candidate journeys; job orders; screening; interviews; placements.
- **Never guarantee employment or visas.**
- Configurable rejection/withdrawal reasons.
- Job publication requires authorization.

### BR-SUP — Suppliers

- Central supplier registry, contracts, rates with provenance/expiry, approvals.
- Creating a supplier ≠ public advertising.

### BR-FIN — Finance support

- Invoices, payments, receipts, supplier bills/payments, expenses, outstanding balances.
- Link to underlying operational records.
- Immutable payment history; authorized adjustments only.
- Not a full statutory GL unless separately approved.

### BR-MKT — Marketing

- Campaigns, calendar, UTM, attribution to leads/quotes/bookings.
- No ad-platform spend activation from DXP without integration approval.

### BR-SUPP — Customer support

- Tickets, timeline, internal notes hidden from customers.
- Delivery claims only when integration confirms.

### BR-RPT — Reporting

- Operational and management reports from **stored** data only.
- Separate quoted vs received revenue.

### BR-PLT — Platform

- Auth, RBAC, audit, notifications, documents, workflow, search, settings.

---

## 4. Non-functional requirements

| ID | Requirement |
|----|-------------|
| NFR-1 | Preserve existing stack unless approved change |
| NFR-2 | Local-first development; no unauthorized deploy/push |
| NFR-3 | Backend authorization (not UI-only) |
| NFR-4 | Responsive admin; desktop-primary |
| NFR-5 | Accessible forms/tables (labels, focus, keyboard) |
| NFR-6 | Reversible migrations where practical; additive schema |
| NFR-7 | Rate limits on public forms |
| NFR-8 | Secrets via environment variables |
| NFR-9 | Soft-delete/archive for core business records |
| NFR-10 | Metric honesty: actual vs estimated vs projected |

---

## 5. Explicit non-requirements / constraints

| Constraint | Rationale |
|------------|-----------|
| No invented tax/commission/fee rates | Commercial policy ownership |
| No employment/visa guarantees in copy or automation | Legal/ethical |
| No live payments without approval | Financial risk |
| No live supplier booking without approval | Inventory honesty |
| Student module ≠ admissions | Business scope |
| Do not delete production business records | Data safety |
| Do not expose credentials in docs/UI | Security |

---

## 6. As-is capability vs requirement

| Domain | As-is | Target |
|--------|-------|--------|
| Public website | Strong SPA | CMS-backed + fallback |
| Lead capture | Working | Full CRM |
| Admin portal | Scaffold / broken auth chain | Neptune DXP shell |
| Quotations PDF/builder | Not started | Phase 4 |
| Student/workforce ops | Marketing pages only | Dedicated modules |
| Finance | Demo escrow/installments | Support records + reports |
| CMS | Not started | Phase 2 |

---

## 7. Acceptance orientation

End-to-end acceptance tests are defined in `DXP_TEST_PLAN.md` (Safari, Cruise, Flight, Student, Employer, Candidate, CMS, Finance, Customer 360, Permissions).

A module is **Complete** only when backend, database, frontend, permissions, and essential workflow are verified — not when mock UI exists.
