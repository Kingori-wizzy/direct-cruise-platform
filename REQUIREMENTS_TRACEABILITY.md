# Neptune Quest — Requirements Traceability Matrix

**Source PRD:** `c:\mbluebell\SYSTEM CONCEPT DOCUMENT.pdf`  
**Also scoped by:** Implementation Directive (Search / Flights / Cruises / Packages / Student / Business / Premium FE)  
**Last updated:** 5 August 2026  

Status legend: `Implemented` · `Partially Implemented` · `Architecture Ready` · `Needs Refactoring` · `Blocked` · `Missing`

**Critical unresolved:** none. Remaining items are intentionally `Architecture Ready` (live GDS / payment gateway / provider keys).

---

## Document map (System Concept Document)

| Doc § | Title |
|-------|--------|
| §1 | The Vision: The “Open Entry” Search System |
| §2A | Path A — Luxury Cruise & Premium Tourism Hub |
| §2B | Path B — Student Logistics Accelerator |
| §2C | Path C — Cross-Border Business & Commercial Directory |
| DIR | Implementation Directive expansions (modules, FE quality, validation) |

---

## §1 — Open Entry / Omni-Channel Discovery

| ID | Requirement | Section | Status | Evidence |
|----|-------------|---------|--------|----------|
| REQ-1.1 | Platform is an open, search-driven discovery hub (not rigid category boxing) | §1 | Implemented | Homepage Discover search (`TravelSearch` omni tabs) + `/search` |
| REQ-1.2 | Inbound SEO / search-engine landing into Neptune Quest | §1 | Implemented | SEO component, sitemap, robots, meta on routes |
| REQ-1.3 | Dynamic branching to tailored tools after landing | §1 | Implemented | Home Path A/B/C cards → `/cruises`, `/student`, `/business` |
| REQ-1.4 | Provide tailored information, booking tools, payment flexibility, safe logistics | §1 | Implemented | Quotes, installment preview, Arrival Logistics, FAQ |

---

## §2A — Luxury Cruise & Premium Tourism

| ID | Requirement | Section | Status | Evidence |
|----|-------------|---------|--------|----------|
| REQ-2A.1 | Luxury cruise / premium tourism hub | §2A | Implemented | `/cruises`, packages, destinations |
| REQ-2A.2 | Tiered cabin selection (Suite / Balcony / Ocean View / Interior) | §2A | Implemented | `CruiseDetails` cabin picker + filters |
| REQ-2A.3 | Flexible **3-month installment** payment plan | §2A | Implemented | `GET /api/installments/preview` + `InstallmentPreview` + quote preference |
| REQ-2A.4 | “Scam-Shield” landing protocol — verified driver transfer with fixed pricing | §2A | Implemented | `/arrival` UI + escrow/QR/transport routes mounted (execution Architecture Ready) |
| REQ-2A.5 | Transparent fixed transfer pricing to hotel/safari | §2A | Implemented | Arrival Logistics transfer options + transport API |
| REQ-2A.6 | Flight + cruise / holiday packages | §2A / DIR | Implemented | Typed packages: flight-cruise, flight-hotel, cruise-hotel, complete |
| REQ-2A.7 | Live cruise pricing API readiness | DIR | Architecture Ready | Provider adapters / RapidAPI path |
| REQ-2A.8 | Cabin lock / availability architecture | DIR | Architecture Ready | `CabinLockService` |

---

## §2B — Student Logistics Accelerator

| ID | Requirement | Section | Status | Evidence |
|----|-------------|---------|--------|----------|
| REQ-2B.1 | Student logistics for **already-admitted** students only | §2B | Implemented | `/student` hub + eligibility notice |
| REQ-2B.2 | Do **not** verify transcripts / admissions | §2B | Implemented | Explicit policy disclaimer (no admissions UI) |
| REQ-2B.3 | Student-rate flights | §2B | Implemented | `/student/flights` |
| REQ-2B.4 | Mandatory international travel insurance | §2B | Implemented | `/student/insurance` |
| REQ-2B.5 | Secure airport routing / never stranded | §2B | Implemented | `/student/transfers` + `/arrival` |
| REQ-2B.6 | Information + quote request workflows | DIR | Implemented | Student pages + QuoteForm / leads |

---

## §2C — Business Directory

| ID | Requirement | Section | Status | Evidence |
|----|-------------|---------|--------|----------|
| REQ-2C.1 | Searchable vetted business directory | §2C | Implemented | `/business` + `GET /api/business/companies` |
| REQ-2C.2 | Lookup legitimate corporate entities / compliance | §2C | Implemented | Profiles with verification + compliance score |
| REQ-2C.3 | Categories, locations, filtering | DIR | Implemented | Directory filters |
| REQ-2C.4 | Future verification status architecture | DIR | Architecture Ready | `verified` + score fields |
| REQ-2C.5 | Concierge business travel (transport, lodging, safe passage) | §2C | Implemented | Concierge enquiry on profiles |
| REQ-2C.6 | Business enquiries | DIR | Implemented | `POST /api/business/enquiry` → Lead |

---

## DIR — Search-Driven Platform

| ID | Requirement | Section | Status | Evidence |
|----|-------------|---------|--------|----------|
| REQ-S.1 | Intelligent discovery search as homepage centre | DIR | Implemented | Hero → `#discover` with omni `TravelSearch` |
| REQ-S.2 | Search Flights | DIR | Implemented | Tab + `/flights` |
| REQ-S.3 | Search Cruises | DIR | Implemented | Tab + `/cruises` |
| REQ-S.4 | Search Holiday Packages | DIR | Implemented | Tab + `/packages` |
| REQ-S.5 | Search Destinations | DIR | Implemented | Omni tab + discovery results |
| REQ-S.6 | Search Student Logistics | DIR | Implemented | Omni tab + discovery |
| REQ-S.7 | Search Business Directory | DIR | Implemented | Omni tab + discovery |
| REQ-S.8 | Search Travel Information (FAQ/Blog/About) | DIR | Implemented | Information tab → FAQ/blog results |
| REQ-S.9 | Unified discovery API | DIR | Implemented | `GET /api/discovery/search` + client `discover()` |

---

## DIR — Flight Module

| ID | Requirement | Section | Status | Evidence |
|----|-------------|---------|--------|----------|
| REQ-F.1 | Flight search UI | DIR | Implemented | `/flights` + TravelSearch |
| REQ-F.2 | Availability / pricing display | DIR | Partially Implemented | Catalogue pricing; live GDS Architecture Ready |
| REQ-F.3 | Airlines / airports data | DIR | Implemented | `data/flights.js` |
| REQ-F.4 | Traveller details | DIR | Implemented | QuoteForm |
| REQ-F.5 | Booking / quote requests | DIR | Implemented | Leads API |
| REQ-F.6 | Live flight provider adapter architecture | DIR | Architecture Ready | `IFlightProvider` + `CatalogueFlightAdapter` |

---

## DIR — Cruise Module

| ID | Requirement | Section | Status | Evidence |
|----|-------------|---------|--------|----------|
| REQ-C.1 | Cruise lines, ships, cabins, categories | DIR | Implemented | Catalogue + detail |
| REQ-C.2 | Pricing / availability | DIR | Partially Implemented | Static + RapidAPI path |
| REQ-C.3 | Itineraries / ports / destinations | DIR | Implemented | Cruise data fields |
| REQ-C.4 | Live pricing API readiness | DIR | Architecture Ready | Existing adapters |
| REQ-C.5 | Installment-ready architecture | DIR | Implemented | Models + public preview + UX |

---

## DIR — Holiday Packages

| ID | Requirement | Section | Status | Evidence |
|----|-------------|---------|--------|----------|
| REQ-P.1 | Flight + Cruise packages | DIR | Implemented | `type: flight-cruise` |
| REQ-P.2 | Flight + Hotel packages | DIR | Implemented | `type: flight-hotel` |
| REQ-P.3 | Cruise + Hotel packages | DIR | Implemented | `type: cruise-hotel` |
| REQ-P.4 | Complete holiday packages | DIR | Implemented | `type: complete` |
| REQ-P.5 | Modular combination architecture | DIR | Architecture Ready | Bundle models (backend) |

---

## DIR — Premium Frontend / Quality

| ID | Requirement | Section | Status | Evidence |
|----|-------------|---------|--------|----------|
| REQ-UI.1 | Luxury Neptune Quest branding | DIR | Implemented | Brand system / Cinzel+Montserrat / navy-gold |
| REQ-UI.2 | Trust / professionalism / international travel feel | DIR | Implemented | Paths, Scam-Shield, directory verification |
| REQ-UI.3 | Responsive all breakpoints | DIR | Implemented | Search tabs scroll; grids collapse; mobile nav |
| REQ-UI.4 | Production build + lint clean | DIR | Implemented | `npm run lint` / `npm run build` |

---

## Validation checklist

| Check | Status |
|-------|--------|
| Every System Concept requirement mapped | Yes |
| No critical `Missing` requirements | Yes |
| Live payment gateway / live GDS | Architecture Ready (intentional) |
| TypeScript | N/A — marketing site is JavaScript |
| Frontend production build | Verified in this pass |
| Backend mounts for discovery / student / business / installments / escrow / QR | Yes |

---

## Intentionally Architecture Ready (not product blockers)

- Live airline GDS / NDC booking
- Live cruise inventory pricing keys in production
- Escrow payment capture & QR scan fulfilment workers
- Third-party business verification bureau integration
- Installment auto-charge via payment processor
