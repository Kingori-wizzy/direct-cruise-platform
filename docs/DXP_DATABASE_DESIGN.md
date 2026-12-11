# Neptune Quest DXP — Database Design

**Phase:** 0  
**Status:** Awaiting approval  
**Engine:** PostgreSQL (Supabase) via Sequelize  
**Rule:** Additive evolution of existing tables; no silent destruction of business data.

---

## 1. Existing tables (keep and extend)

| Table | Disposition |
|-------|-------------|
| `users` | Extend toward staff identity; introduce RBAC join tables; reconcile roles |
| `leads` | Keep; link to `contacts` / `enquiries`; migrate fields carefully |
| `cruise_packages`, `cruise_tiers` | Keep as catalogue; CMS/cruise ops may reference |
| `flights`, `transport_types` | Keep as catalogue |
| `bundles`, `bundle_items` | Keep; map conceptually to sales orders/bookings over time |
| `qr_codes`, `escrow_holds`, `installment_*` | Keep; treat financial/demo semantics carefully |
| `booking_inquiries`, `cabin_locks` | Decide: register or retire after review |

**Schema management today:** `sequelize.sync` / `sync({ alter: true })`.  
**DXP requirement:** introduce `backend/src/migrations/` (versioned). Alter-sync must not be used against production for DXP changes.

---

## 2. Design principles

1. UUID primary keys for new business entities (align with existing models).
2. Soft archive: `archived_at` / `status` rather than hard delete for CRM/ERP records.
3. `created_by`, `updated_by`, `created_at`, `updated_at` on mutable business tables.
4. Money: `DECIMAL(14,2)` (or higher) + `currency CHAR(3)`; never float.
5. JSONB only for flexible structured payloads (section configs, UTM bags) — not for core relational FKs.
6. Explicit relationship tables for many-to-many and multi-role links.
7. Indexes on foreign keys, status, email, slug, external references.

---

## 3. Conceptual ER diagram (target)

```mermaid
erDiagram
  users ||--o{ user_roles : has
  roles ||--o{ user_roles : grants
  roles ||--o{ role_permissions : includes
  permissions ||--o{ role_permissions : defined

  contacts ||--o{ contact_methods : has
  contacts ||--o{ contact_organization_roles : links
  organizations ||--o{ contact_organization_roles : employs
  contacts ||--o{ leads : sources
  organizations ||--o{ leads : sources
  leads ||--o{ opportunities : advances
  contacts ||--o{ enquiries : raises
  contacts ||--o{ tasks : assigned
  contacts ||--o{ activities : timeline
  contacts ||--o{ support_tickets : opens

  pages ||--o{ page_versions : versions
  pages ||--o{ page_sections : contains
  media_assets ||--o{ page_sections : illustrates
  menus ||--o{ menu_items : contains
  articles ||--o{ article_tags : tagged

  contacts ||--o{ quotations : quoted
  quotations ||--o{ quotation_versions : versions
  quotations ||--o{ quotation_items : lines
  quotations ||--o{ bookings : converts
  bookings ||--o{ reservations : fulfills
  bookings ||--o{ invoices : bills
  invoices ||--o{ payments : settles

  contacts ||--o{ travel_requests : requests
  travel_requests ||--o{ itineraries : plans
  itineraries ||--o{ itinerary_days : days

  contacts ||--o{ student_profiles : may_be
  student_profiles ||--o{ student_cases : case
  organizations ||--o{ employer_profiles : may_be
  employer_profiles ||--o{ job_orders : orders
  contacts ||--o{ candidates : may_be
  job_orders ||--o{ applications : receives
  candidates ||--o{ applications : submits
  applications ||--o{ placements : results

  organizations ||--o{ suppliers : may_be
  suppliers ||--o{ supplier_rates : prices
  suppliers ||--o{ reservations : fulfills

  campaigns ||--o{ leads : attributes
  workflow_definitions ||--o{ workflow_instances : runs
  audit_logs }o--|| users : actor
```

---

## 4. Domain packages (new / extended)

### 4.1 Identity & access

- `users` (extend)
- `roles`, `permissions`, `user_roles`, `role_permissions`
- `departments` (optional early)

### 4.2 CRM

- `contacts`, `contact_methods`
- `organizations`
- `contact_organization_roles` (role: customer_contact, employer_contact, supplier_contact, …)
- `leads` (extend), `enquiries`, `opportunities`
- `pipelines`, `pipeline_stages` (configurable)
- `tasks`, `activities`, `communications`
- `support_tickets` (or under support domain)
- `consent_preferences`

### 4.3 CMS

- `pages`, `page_versions`, `page_sections`
- `menus`, `menu_items`
- `media_assets`, `media_folders` (or path prefix)
- `articles`, `categories`, `tags`, `article_tags`
- `faqs`, `testimonials`
- `seo_metadata`, `redirects`
- Catalogue content entities (may start by promoting tourism JS schema):  
  `destinations`, `packages`, `experiences`, … **or** generic `content_entries` with type — **decision in Phase 2 design freeze**

### 4.4 Sales & travel

- `quotations`, `quotation_versions`, `quotation_items`
- `proposals`, `sales_orders`, `bookings`, `service_orders`
- `travel_requests`, `travelers`
- `itineraries`, `itinerary_days`, `itinerary_items`
- `reservations`, `reservation_items`
- Service-specific request tables as needed: `flight_requests`, `cruise_requests`, `hotel_requests`, `transfer_requests`

### 4.5 Students

- `student_profiles`, `student_cases`, `student_documents`, `student_services`, `student_arrivals`, `student_checklists`

### 4.6 Workforce

- `employer_profiles`, `job_orders`, `candidates`, `candidate_documents`
- `applications`, `assessments`, `interviews`, `shortlists`, `placements`
- `recruitment_cases`, `compliance_checks`

### 4.7 Suppliers

- `suppliers` (may link `organization_id`)
- `supplier_contacts`, `supplier_contracts`, `supplier_rates`, `supplier_documents`, `supplier_confirmations`

### 4.8 Finance

- `invoices`, `invoice_items`, `payments`, `receipts`
- `supplier_bills`, `supplier_payments`, `expenses`, `refunds`, `financial_adjustments`

### 4.9 Marketing & platform

- `campaigns`, `campaign_channels`, `campaign_content`, `attribution_records`
- `notifications`, `workflow_definitions`, `workflow_instances`, `workflow_tasks`
- `audit_logs`, `integration_settings`, `system_settings`
- `documents` (polymorphic `entity_type` + `entity_id`)

---

## 5. Identity model (critical)

```
Contact (person)
  ├── ContactMethod[]
  ├── ContactOrganizationRole[] → Organization
  ├── Lead[] / Enquiry[] / Opportunity[]
  ├── Booking[] / Invoice[] …
  ├── StudentProfile?
  └── Candidate?

Organization
  ├── roles: corporate_customer | employer | supplier | institution | partner
  ├── EmployerProfile?
  └── Supplier?
```

Duplicate prevention: configurable match on email/phone; merge is **manual supervised** workflow.

---

## 6. Migration strategy

1. Freeze inventory of production tables before first DXP migration.
2. Additive tables first; nullable FKs from `leads.contact_id`.
3. Backfill contacts from existing leads (email+name) in a controlled script — **local/staging first**.
4. Every migration: `up` + `down` where practical.
5. Prohibit `sync({ alter: true })` against shared/prod databases for DXP work.

---

## 7. Open schema decisions (awaiting approval)

| Decision | Options | Default recommendation |
|----------|---------|------------------------|
| CMS catalogue storage | Typed tables vs polymorphic content_entries | Typed tables for destinations/packages (match tourism schema) |
| Bundle vs booking | Keep both; map bundle→booking later | Preserve bundles; new `bookings` for DXP sales |
| Multi-currency FX | Store rate + source on transaction | Required when FX used; no invented rates |
| Document storage | Supabase Storage / S3-compatible | Private buckets; decide in Phase 1/4 |
| Soft delete column | `archived_at` vs `deleted_at` | Prefer `archived_at` + `status` |

---

## 8. Indexing (initial guidance)

- `contacts(email)`, `contacts(phone)`, `leads(status)`, `leads(created_at)`
- `pages(slug)` unique where not archived
- `bookings(reference)` unique
- `invoices(number)` unique
- `audit_logs(entity_type, entity_id, created_at)`
- `tasks(assignee_id, due_at, status)`
