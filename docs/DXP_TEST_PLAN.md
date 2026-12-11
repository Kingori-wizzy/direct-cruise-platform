# Neptune Quest DXP — Test Plan

**Phase:** 0  
**Status:** Acceptance scenarios defined; automated suite largely **Not started**  
**Rule:** No module marked Complete on mock data alone.

---

## 1. Test types

| Type | Scope |
|------|-------|
| Unit | Money calc, permission checks, slug/validation |
| Integration | API + DB |
| E2E acceptance | Journeys below |
| Security | AuthZ IDOR, document ACL, rate limits |
| Regression | Existing public lead forms + marketing routes |
| UI | Tables/forms empty/loading/error; a11y smoke |

---

## 2. Acceptance tests (Part V)

### Test 1 — Safari customer

Public enquiry → CRM lead → Customer profile → Travel request → Supplier check → Quotation → Acceptance → Booking → Reservation → Invoice → Payment record → Itinerary → Completion → Feedback.

| Step | As-is | Target phase |
|------|-------|--------------|
| Enquiry→Lead | Pass (MVP) | — |
| Remainder | Fail / Not started | 3–5 |

### Test 2 — Cruise customer

Cruise enquiry → CRM → Cruise request → Availability verification → Quotation → Confirmation → Reservation → Payment schedule → Documents → Departure prep → Completion.

**Status:** Not started (beyond enquiry/search).

### Test 3 — Flight customer

Flight request → Passengers → Authorized option verification → Quotation → Acceptance → Booking → Ticketing ref → Invoice/payment → Docs.

**Status:** Not started (catalogue + lead only).

### Test 4 — Student

Enquiry → Acceptance verification → Profile → Case → Requirements → Flight/Accommodation/Transfer → Docs → Payments → Departure checklist → Arrival → Close.

**Status:** Not started (marketing + lead).

### Test 5 — Employer

Enquiry → Org → Qualify → Job order → Auth checks → Recruitment → Shortlist → Interviews → Selection → Compliance → Placement → Follow-up.

**Status:** Not started.

### Test 6 — Candidate

Opportunity → Application → Profile → Screening → Assessment → Interview → Shortlist → Decision → Docs → Placement status.

**Status:** Not started.

### Test 7 — CMS

Create page → Image → Sections → SEO → Draft → Preview → Approve → Publish → Public visible → Unpublish → Public hidden.

**Status:** Not started.

### Test 8 — Finance

Booking → Invoice → Payment → Receipt → Reporting; history immutable; status accurate.

**Status:** Not started (demo escrow/installment ≠ this test).

### Test 9 — Customer 360

Multi-service customer → one profile with all interactions.

**Status:** Not started.

### Test 10 — Permissions

Unauthorized users cannot view/edit/approve/export/download restricted data.

| Check | As-is |
|-------|-------|
| Lead list without auth | Should 401 — middleware present |
| Login issuance | **Fail** — missing |
| Fine-grained RBAC | Not started |

---

## 3. Phase 1 gate tests

1. Login with seeded admin succeeds locally.  
2. Invalid password fails; rate limited.  
3. `/api/auth/me` returns roles/permissions.  
4. Unauthorized admin route → 401/403.  
5. Audit row written on login and user update.  
6. Admin shell renders Overview + Administration only (or approved set).  
7. Existing `POST /api/leads` still works (regression).

---

## 4. Honesty checks (continuous)

- No dashboard card shows fabricated revenue.  
- Catalogue pages retain inventory notices where applicable.  
- Disabled nav items do not route to empty placeholders.
