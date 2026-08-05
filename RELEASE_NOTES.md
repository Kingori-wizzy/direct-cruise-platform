# Neptune Quest — Release Notes

**Product:** Neptune Quest marketing platform  
**Version:** 1.0.0 (Release Candidate)  
**Domain:** [www.neptunequest.com](https://www.neptunequest.com)  
**Date:** August 2026

## Summary

Neptune Quest is ready for commercial deployment as a production marketing website with a supporting API for quote capture, contact, newsletter, and tourism enquiries. This release hardens security, SEO, SPA deployment, and operational readiness for go-live.

## Major features

- **Open Entry discovery** across flights, cruises, packages, destinations, Kenya tourism, student logistics, business directory, and travel information
- **Mediterranean cruise & flight catalogue** with detail pages and quote requests
- **Kenya Tourism pillar** — destinations, stays/lodges, safaris, hotels, holiday packages, categories, and guides
- **Student logistics** — flights, insurance, and transfer guidance for already-admitted students
- **Business directory** — vetted company profiles and concierge enquiry paths
- **Arrival / Scam-Shield logistics** narrative and quote funnel
- **About + Contact** merged experience with form submission to the API
- **Blog, FAQ, Offers, Privacy, Terms**
- **Installment preview** calculator for indicative pricing breakdowns
- **Responsive cinematic UI** with lazy-loaded routes and brand-consistent design system

## Production hardening in this release

- SEO: per-route canonical URLs, Open Graph, Twitter cards, robots/noindex for search & confirmation pages
- Generated `sitemap.xml` (182 public URLs) and `robots.txt`
- SPA hosting config (`vercel.json`, Netlify `_redirects`) with security headers
- Error boundary for failed chunk loads
- API client requires `VITE_API_URL` in production builds
- Backend: CORS allowlist, form rate limiting, staff-protected lead admin routes, safer DB sync, health/ready checks
- QR signing requires `JWT_SECRET` (no fallback secret)
- Simulated installment capture disabled unless `ENABLE_DEMO_PAYMENTS=true`
- Dead unrouted `Packages.jsx` removed; unpublished tourism countries no longer resolve publicly
- Brand website updated to **neptunequest.com** (email remains `neptune.quest.marketing.sales@gmail.com`)

## Known limitations

These are intentional for RC and should be tracked post-launch:

1. **Catalogue data is primarily client-side** for the marketing site. Live airline/cruise inventory APIs are optional integrations, not the primary UX.
2. **Escrow / QR / installment payment rails** remain architecture stubs — not connected to a payment processor. Demo payment mutation is disabled by default.
3. **No public auth/login** on the marketing site. Staff lead administration requires JWT with `admin`/`staff` roles issued outside this RC scope.
4. **Maps** use a Mapbox static preview when `VITE_MAPBOX_TOKEN` is set; otherwise a branded location panel is shown.
5. **Tanzania** is scaffolded but unpublished.
6. **Automated E2E test suite** is not yet present; validation is via lint, production build, and manual QA.
7. **Image/video assets** largely hotlink Unsplash/Pexels — consider migrating to a controlled CDN for long-term reliability and licensing control.
8. **SEO is client-injected** (SPA). For maximum crawler coverage, add prerender/SSR in a follow-up.

## Upgrade notes

- Set `VITE_API_URL` at **frontend build time**.
- Set backend `DATABASE_URL`, `JWT_SECRET`, `CORS_ORIGINS`, and SMTP credentials before production traffic.
- Do not enable `ENABLE_DEMO_PAYMENTS` in production.
