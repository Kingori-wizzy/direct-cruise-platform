# NEPTUNE WEBSITE IMPROVEMENT PLAN

**Date:** 12 October 2026  
**Constraint:** Local only — no deploy, no production DB/DNS changes, no GitHub push unless authorized.

---

## Objectives

1. Improve enquiry conversion without architecture rewrite.  
2. Reduce trust risk (inventory honesty, partnership claims).  
3. Make CTAs segment-aware (travel vs workforce).  
4. Prepare measurement (analytics helper) without fabricating traffic.

---

## Implemented locally in this pass

| Change | Files | Outcome |
|---|---|---|
| Multi-pillar hero + WhatsApp CTA | `Home.jsx` | Clearer offer + advisor path |
| Trust strip (location, directors, SLA, phone) | `Home.jsx` | Credibility above search |
| InventoryNotice component | `InventoryNotice.jsx`, Home/Flights/Cruises | Honesty on pricing |
| Path-aware WhatsApp | `whatsapp.js`, `WhatsAppFloat.jsx` | Better prefilled intent |
| Analytics event helper | `analytics.js` | dataLayer/gtag ready; no-op until IDs |
| QuoteForm flexible labels | `QuoteForm.jsx`, WorkforceHub | Employer/candidate UX |
| Partner disclaimer | `Home.jsx` | Avoids RCL overclaim |

---

## Approved next (needs management)

| Item | Why | Approval needed |
|---|---|---|
| GA4 measurement ID + GTM | ROI visibility | Yes — privacy/consent |
| Meta Pixel | Paid social | Yes — policy |
| Publish TRA/KATO/recruitment licenses | Trust | Yes — legal copy |
| Replace illustrative testimonials | Credibility | Yes — customer consent |
| Office photo gallery | Trust | Yes — assets |
| Service-specific multi-step enquiry wizards | Conversion | Product sign-off |
| Payment / deposit collection | Monetisation | Commercial + PCI |

---

## Explicitly deferred

- Next.js / SSR migration  
- Microservices  
- Live airline/cruise inventory APIs without contracts  
- Fake bookings or fabricated stats  

---

## Testing required after changes

- `npm run build` (marketing-website)  
- Manual smoke: `/`, `/flights`, `/cruises`, `/workforce`, WhatsApp float message by path  
- Form submit against **local/test API** only  

**Deployment status: NOT DEPLOYED**
