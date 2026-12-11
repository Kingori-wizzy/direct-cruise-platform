# Neptune Quest DXP — Implementation Status

**Updated:** 2026-12-11  
**Checkpoint:** `refs/checkpoints/dxp-full-platform`

## Overall

| Stage | Status |
|-------|--------|
| Phase 0 discovery | **Complete** |
| Stage A technology | **Complete** |
| Stage B foundation | **Complete** (Create User UI added) |
| Full nav + design shell | **Complete** |
| CMS / CRM / Sales / Ops / Finance / etc. persistence + UI | **Partially complete** (real CRUD across modules) |
| Deep E2E journeys + Playwright | **Not started** / **Partial** smoke only |
| Production readiness | **Not ready** |

## Local URLs

- Admin: http://localhost:5174/
- API: http://localhost:5100/
- Health: http://localhost:5100/health
- Login: `admin@neptunequest.local` / local `.env` password

## What works now

- Full collapsible sidebar covering all DXP business areas
- Resource CRUD for 30+ entities via `/api/v1/records/:resource`
- CMS page builder with controlled blocks + publish/unpublish
- Quotation builder with server totals, accept, convert to booking
- Customer 360 search
- Executive dashboard with actual DB counts
- Create staff user UI
- Prisma migration `dxp_business_platform` on local Docker Postgres only

## Explicitly not done / limited

- Binary media upload/storage service (metadata only)
- PDF generation for quotes/itineraries
- Playwright E2E suite
- Duplicate merge workflow UI
- Day-by-day itinerary visual builder (itinerary records exist)
- Live supplier/payment/ads integrations (intentionally inactive)
- Marketing site CMS dual-read cutover (public published API exists; SPA still uses hardcoded content)

## Boundaries

No production deploy, no prod DB changes, no GitHub push.
