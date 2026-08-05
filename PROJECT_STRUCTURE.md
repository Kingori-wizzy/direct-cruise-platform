# Neptune Quest — Project Structure

## Repository layout

```
direct-cruise-platform/
├── frontend/
│   └── marketing-website/          # Public commercial website (React + Vite)
├── backend/                        # Express API + PostgreSQL (Sequelize)
├── branding/                       # Brand meta, logos source references
├── RELEASE_NOTES.md
├── DEPLOYMENT_GUIDE.md
├── FINAL_QA_REPORT.md
├── PROJECT_STRUCTURE.md
└── PROJECT_AUDIT.md                # Historical audit notes
```

## Frontend architecture

**Path:** `frontend/marketing-website`

```
src/
├── App.jsx                         # Route table (lazy-loaded pages)
├── main.jsx
├── brand/                          # Brand constants + navigation
├── components/
│   ├── layout/                     # MainLayout, ScrollToTop
│   ├── media/                      # CinematicHero
│   ├── motion/                     # Reveal / Stagger
│   ├── search/                     # TravelSearch
│   ├── forms/                      # QuoteForm
│   ├── tourism/                    # MapPlaceholder, WeatherPanel
│   ├── travel/                     # TravelBridge cross-links
│   └── ui/                         # SEO, ErrorBoundary, ProductCard, …
├── data/                           # Client catalogue (flights, cruises, tourism, …)
│   └── tourism/                    # Countries, destinations, stays, safaris, guides
├── motion/                         # Framer Motion variants
├── pages/                          # Route pages (Home, Cruises, tourism/*, …)
├── services/api.js                 # Axios client for leads/contact/newsletter
└── styles/                         # Design tokens + cinematic utilities
public/
├── brand/                          # Logo assets served at /brand/*
├── sitemap.xml                     # Generated at build
├── robots.txt
└── _redirects                      # Netlify SPA + legacy redirects
scripts/
└── generate-sitemap.mjs
vercel.json                         # SPA rewrites + security headers
```

### Key frontend modules

| Module | Responsibility |
|--------|----------------|
| `brand/brand.js` | Single source of truth for name, domain, email, phone |
| `data/discovery.js` | Omni-search across catalogues |
| `data/tourism/*` | Kenya tourism CMS-ready content model |
| `services/api.js` | Production-safe API base URL handling |
| `components/ui/SEO.jsx` | Title, description, canonical, OG, Twitter, robots |

## Backend architecture

**Path:** `backend`

```
src/
├── server.js                       # Boot, DB auth, graceful shutdown
├── app.js                          # Middleware, routes, health/ready
├── config/database.js
├── middleware/
│   ├── auth.js                     # JWT authenticate / authorize
│   └── rateLimit.js                # Public form rate limiting
├── models/                         # Sequelize models (Lead, Bundle, …)
├── routes/
│   ├── leads.routes.js             # Public POST + staff admin
│   ├── contact.routes.js
│   ├── newsletter.routes.js
│   ├── tourism.routes.js
│   ├── cruises.routes.js
│   ├── flight.routes.js
│   ├── business.routes.js
│   ├── student.routes.js
│   ├── installment*.routes.js
│   ├── escrow.routes.js
│   ├── qr.routes.js
│   └── …
└── services/                       # Provider adapters (optional / dormant)
```

### Primary API integration points (marketing site)

| Frontend action | API |
|-----------------|-----|
| Quote request | `POST /api/leads` |
| Contact form | `POST /api/contact` |
| Newsletter | `POST /api/newsletter` |
| Tourism enquiry | `POST /api/tourism/enquiry` |
| Installment preview | `GET /api/installments/preview` |
| Health | `GET /health`, `GET /ready` |

## Data flow (quote journey)

```
Browser → QuoteForm → VITE_API_URL/leads → PostgreSQL Lead
                    ↘ SMTP confirmation (client + intermediary)
                    → /booking-confirmation (location.state)
```

## Design system

- Tokens: `src/styles/tokens.css`
- Fonts: Cinzel (display), Montserrat (body)
- Colors: deep navy, royal blue, gold accents
- Motion: Framer Motion with reduced-motion support

## Branding assets

- Runtime: `public/brand/*`
- Source meta: `branding/brand-meta.json`, `branding/BRAND.md`
