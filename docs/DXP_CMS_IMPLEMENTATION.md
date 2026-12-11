# CMS Implementation

**Status:** Partially complete

## Delivered

- Models: pages, sections, versions, media metadata, destinations, packages, articles, FAQs, testimonials, menus, menu items, redirects
- Admin: full CMS nav, CRUD lists, page builder, publish/unpublish
- API: `/records/pages|…`, `/cms/pages/:id/sections`, publish, unpublish, preview
- Public: `GET /cms/published/pages/:slug` returns published only

## Remaining

- Binary upload pipeline + private/public storage adapters
- Marketing SPA dual-read cutover with hardcoded fallback
- Scheduled publish worker (BullMQ)
- Richer block config editors per type
- Menu item tree UI
