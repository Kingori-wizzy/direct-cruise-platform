# NEPTUNE WEBSITE AUDIT

**Date:** 12 October 2026  
**Scope:** Local repository `frontend/marketing-website` + `backend` (architecture inspection). Live production not modified.  
**Live URL check:** `https://neptunequest.com` returned a loading shell only to automated fetch (SPA / bot limitation) — primary audit is codebase-based.

---

## Architecture (verified)

| Layer | Stack | Notes |
|---|---|---|
| Frontend | React 19 + Vite SPA | Vercel-oriented static hosting |
| Backend | Express + Sequelize | Nodemailer SMTP for leads |
| Database | Supabase PostgreSQL | Leads / domain models |
| Comms | WhatsApp float + forms | Forms call API |

---

## Priority findings

### Critical

| ID | Finding | Evidence | Impact |
|---|---|---|---|
| C1 | No GA4 / GTM / Search Console wiring in frontend | No measurement IDs in src | Cannot prove acquisition ROI |
| C2 | Catalogue can be mistaken for live booking inventory | Static flights/cruises/tourism data + quote CTAs | Trust risk if users expect instant confirmations |

### High

| ID | Finding | Evidence | Impact |
|---|---|---|---|
| H1 | Homepage value proposition historically cruise-first while product is multi-pillar | `brand.valueProposition` vs Home paths | Confused first impression |
| H2 | Partner logos/initials risk overclaiming supplier status | Home partners section | Credibility / compliance risk (RCL onboarding) |
| H3 | QuoteForm travel-centric labels on workforce forms | Shared form fields | Friction for employer/candidate leads |
| H4 | WhatsApp float used single generic message | `WhatsAppFloat.jsx` | Lower conversion relevance |
| H5 | Testimonials not proven as verified customer reviews | `content.js` testimonials | Must not be marketed as verified without approval |
| H6 | Analytics distinguishability absent | No event layer | WhatsApp clicks may be misread as leads |

### Medium

| ID | Finding | Evidence | Impact |
|---|---|---|---|
| M1 | Heavy remote images/videos (Unsplash/Pexels) | Media library | Mobile performance risk |
| M2 | Search is discovery over static datasets | TravelSearch + discovery.js | Fine if labelled; weak vs competitors with live inventory |
| M3 | Limited Google Business Profile / NAP consistency process | Not in repo | Local SEO gap |
| M4 | Blog thin vs competitor content engines | Few posts | SEO topical authority gap |
| M5 | Accessibility incomplete (focus, alt text uneven) | Mixed img alt="" | Compliance / UX |

### Low

| ID | Finding | Evidence | Impact |
|---|---|---|---|
| L1 | Some Unsplash IDs may 404 over time | media / workforce images | Occasional broken imagery |
| L2 | Footer / mega-nav density | navigation.js | Cognitive load on mobile |

---

## Form & lead path (code review)

| Step | Status |
|---|---|
| Client validation | Present in QuoteForm |
| API submitLead | Present |
| Confirmation page | `/booking-confirmation` |
| Email notify | Backend Nodemailer (config-dependent; not re-tested against production SMTP in this pass) |
| Passport / ID collection | Not in marketing forms (good) |

**Untested in this pass:** live SMTP delivery to inbox; production CORS; rate-limit behaviour under load.

---

## SEO snapshot

| Area | Status |
|---|---|
| Client SEO component (title, OG, canonical) | Implemented |
| Sitemap generator | Implemented |
| Structured data | Partial (layout StructuredData) |
| Indexable SSR | No (SPA) — competitor gap |
| Keyword landing depth for Mara / safari cost | Partial tourism pages |

---

## Fixes applied in this engagement (local)

See `NEPTUNE_WEBSITE_IMPROVEMENT_PLAN.md` and git working tree:

- Homepage multi-pillar value proposition + trust strip + WhatsApp CTA  
- Inventory honesty notice on Home / Flights / Cruises  
- Path-aware WhatsApp messages + analytics event helper  
- QuoteForm label customization for workforce  
- Partner section disclaimer for RCL onboarding  

---

## Classification summary

| Priority | Count |
|---|---|
| Critical | 2 |
| High | 6 |
| Medium | 5 |
| Low | 2 |
