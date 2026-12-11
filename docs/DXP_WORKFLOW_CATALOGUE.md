# Neptune Quest DXP — Workflow Catalogue

**Phase:** 0  
**Status:** Design — awaiting approval  
**Principle:** Reusable workflow engine; service-specific rules; idempotent; auditable; no irreversible auto-actions without approval.

---

## 1. Engine capabilities (target)

| Capability | Description |
|------------|-------------|
| Definitions | Named workflow per entity type |
| Stages | Configurable statuses + allowed transitions |
| Guards | Permission / field completeness / approval flag |
| Actions | Assign owner, create task, notify, link record |
| SLA | Due dates, escalation (notify only by default) |
| Audit | Every transition logged |
| Idempotency | Same event does not double-create side effects |

---

## 2. Catalogue

| ID | Trigger | Resulting actions | Auto vs approval |
|----|---------|-------------------|------------------|
| WF-01 | Website safari/tourism enquiry | Create/find Contact; Lead; optional Task (24h follow-up if setting enabled) | Auto create records; messages only if notification approved |
| WF-02 | Lead marked Qualified | Offer create Travel Request / Opportunity | Staff confirms |
| WF-03 | Quotation accepted | Offer create Booking | **Staff/customer confirmation required** — never on view/email alone |
| WF-04 | Booking confirmed | Create operational task checklist from template | Template must be configured |
| WF-05 | Payment recorded against invoice | Update invoice payment_status from sums | Auto calc; no PSP capture |
| WF-06 | Student case created | Document + departure checklist tasks | From approved checklist template |
| WF-07 | Employer job order authorized | Recruitment tasks | Only when `authorized` |
| WF-08 | Candidate selected | Placement prep tasks | Staff confirm |
| WF-09 | Supplier contract expiry approaching | Management alert/notification | Notify; no auto-suspend unless approved rule |
| WF-10 | CMS page approved + schedule reached | Publish | Scheduler; still permissioned |
| WF-11 | CMS unpublish | Remove from public API | Permissioned |
| WF-12 | Complaint ticket opened | Assign Support; SLA clock | Auto assign rules configurable |

---

## 3. Default CRM pipeline (configurable)

`New → Contacted → Qualified → Consultation → Quotation → Negotiation → Won | Lost`

Lost reasons: configurable list.  
Separate pipeline definitions for safari, flights, cruises, corporate, student, workforce employers.

---

## 4. Follow-up intervals

Recommended defaults **24h** and **72h** — stored in `system_settings` with status `default` until business approves.  
Do not auto-send customer messages without authorized channel + approval.

---

## 5. As-is automation

| Automation | Status |
|------------|--------|
| Enquiry → Lead insert | Complete |
| SMTP on lead (if configured) | Partially complete |
| Cart abandonment WhatsApp | Service exists; not core DXP path |
| Workflow engine tables | Not started |
