# Neptune Quest DXP — Data Dictionary

**Phase:** 0  
**Status:** Awaiting approval  
**Note:** Existing columns documented from code; proposed columns are design-only until migrations are approved.

---

## 1. Existing entities (as implemented)

### users

| Column | Type | Notes |
|--------|------|-------|
| id | UUID PK | |
| email | STRING(255) | |
| passwordHash | STRING(255) | |
| fullName | STRING(255) | |
| role | ENUM(passenger, admin, vendor) | **Gap:** routes also expect `staff` |
| isVerified | BOOLEAN | |

### leads

| Column | Type | Notes |
|--------|------|-------|
| id | UUID PK | |
| fullName, email, phone | STRING | Flat identity — no contact FK yet |
| packageName, packagePrice | STRING | Free text |
| travelDate | DATEONLY | |
| passengers | INTEGER | |
| specialRequests | TEXT | |
| status | ENUM(pending, contacted, quoted, accepted, booked, cancelled) | Single pipeline |
| contactedAt, quotedAt, acceptedAt, bookedAt, cancelledAt | DATE | |
| intermediaryNotes, adminNotes | TEXT | |

### cruise_packages / cruise_tiers / flights / transport_types

Catalogue entities — see model files under `backend/src/models/`. Prices in catalogue are **not** live inventory.

### bundles / bundle_items / qr_codes / escrow_holds / installment_plans / installment_payments

Commerce/demo financial support tables. Escrow `paymentIntentId` uses demo values when stubbed. Installment capture gated by `ENABLE_DEMO_PAYMENTS`.

---

## 2. Proposed core entities (selected)

### contacts

| Column | Type | Notes |
|--------|------|-------|
| id | UUID PK | |
| first_name, last_name | STRING | |
| primary_email | STRING | Unique where not null (policy) |
| primary_phone | STRING | |
| whatsapp_number | STRING | |
| country_code | STRING | |
| preferred_channel | ENUM/configurable | email, phone, whatsapp |
| status | STRING | active, inactive, archived |
| source | STRING | |
| assigned_user_id | UUID FK → users | |
| notes | TEXT | |
| consent_marketing | BOOLEAN | Default false until captured |
| created_at, updated_at, archived_at | TIMESTAMP | |

### organizations

| Column | Type | Notes |
|--------|------|-------|
| id | UUID PK | |
| legal_name, trading_name | STRING | |
| org_type | STRING | hotel, operator, employer, institution, supplier, corporate, partner |
| country, address | STRING/TEXT | |
| website | STRING | |
| status | STRING | |
| notes | TEXT | |

### quotations

| Column | Type | Notes |
|--------|------|-------|
| id | UUID PK | |
| reference | STRING unique | |
| contact_id, organization_id | UUID FK | |
| lead_id / enquiry_id | UUID FK nullable | |
| service_line | STRING | safari, cruise, flight, student, workforce, … |
| currency | CHAR(3) | |
| subtotal, total | DECIMAL | Server-calculated |
| status | STRING | draft, sent, accepted, rejected, expired, superseded |
| terms_text | TEXT | From templates/settings — not invented fees |
| valid_until | DATE | |

### quotation_items

| Column | Type | Notes |
|--------|------|-------|
| id | UUID PK | |
| quotation_id | UUID FK | |
| description | STRING | |
| quantity | DECIMAL | |
| unit_amount | DECIMAL | Customer-facing |
| supplier_cost_amount | DECIMAL nullable | Internal; ACL restricted |
| currency | CHAR(3) | |

**Markup/discount/tax columns:** only when corresponding `system_settings` keys are **approved**. Until then, store line amounts entered by authorized staff without implying statutory tax calculation.

### bookings

| Column | Type | Notes |
|--------|------|-------|
| id | UUID PK | |
| reference | STRING unique | |
| contact_id | UUID FK | |
| quotation_id | UUID FK nullable | |
| service_line | STRING | |
| status | STRING | pending_confirmation, confirmed, in_progress, completed, cancelled |
| payment_status | STRING | unpaid, partial, paid, refunded — from records |
| travel_start, travel_end | DATE | |
| owner_user_id | UUID FK | |

### student_cases

| Column | Type | Notes |
|--------|------|-------|
| id | UUID PK | |
| student_profile_id | UUID FK | |
| institution_name | STRING | |
| destination_country | STRING | |
| acceptance_verified | BOOLEAN | Must be explicit |
| expected_arrival | DATE | |
| status | STRING | Configurable checklist-driven |
| assigned_user_id | UUID FK | |

### job_orders

| Column | Type | Notes |
|--------|------|-------|
| id | UUID PK | |
| employer_profile_id | UUID FK | |
| title, description | STRING/TEXT | |
| location | STRING | |
| status | STRING | draft → authorized → open → filled/closed |
| authorization_notes | TEXT | Source of mandate |
| published | BOOLEAN | Default false |

### candidates / applications

Status enums configurable; initial candidate statuses per Part H7. Rejection reasons from settings table — **not hardcoded business guarantees**.

### invoices / payments

| Entity | Key fields |
|--------|------------|
| invoices | number, booking_id, contact_id, currency, total, status, issued_at |
| payments | invoice_id, amount, currency, method, received_at, recorded_by, external_ref |
| receipts | payment_id, number, issued_at |

Distinguish **quoted revenue** (quotation totals) from **received revenue** (sum of payments).

### pages / page_sections / media_assets

| Entity | Key fields |
|--------|------------|
| pages | title, slug, status (draft, in_review, approved, scheduled, published, archived), published_at, scheduled_at |
| page_versions | page_id, version_no, snapshot JSONB, created_by |
| page_sections | page_id, type, sort_order, config JSONB, visible |
| media_assets | path, mime, title, alt, credit, folder, width, height |

Section `config` is a **controlled schema** per section type — not free HTML/JS.

### audit_logs

| Column | Type |
|--------|------|
| id | UUID |
| actor_user_id | UUID nullable |
| action | STRING |
| entity_type, entity_id | STRING/UUID |
| before_json, after_json | JSONB nullable (redact secrets) |
| ip, user_agent | STRING |
| created_at | TIMESTAMP |

### system_settings

| Column | Type | Notes |
|--------|------|-------|
| key | STRING unique | e.g. `finance.tax.enabled` |
| value_json | JSONB | |
| status | ENUM(default, pending_approval, approved) | |
| updated_by | UUID | |

---

## 3. Metric definitions (reporting)

| Metric | Definition | Source |
|--------|------------|--------|
| Total enquiries | Count of enquiry/lead records in range | CRM |
| New leads | Leads created in range | CRM |
| Quotations issued | Quotations with status sent/accepted/… per definition | Sales |
| Confirmed bookings | Bookings status confirmed+ | Sales |
| Recorded revenue | Sum of successful payments | Finance |
| Outstanding customer balance | Invoiced − paid (actual docs only) | Finance |
| Quoted pipeline value | Sum quotation totals (label as quoted, not revenue) | Sales |

Missing cost data ⇒ **do not** invent gross profit; show “insufficient cost data”.

---

## 4. PII / sensitive classification

| Class | Examples | Handling |
|-------|----------|----------|
| Identity | passport scans, student docs, candidate CVs | Private storage + RBAC |
| Contact PII | email, phone | CRM ACL; export controlled |
| Financial | payments, invoices | Finance roles |
| Internal notes | adminNotes, recruiter notes | Never customer-visible |
| Secrets | password hashes, tokens | Never log |
