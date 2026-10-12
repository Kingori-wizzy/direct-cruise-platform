# NEPTUNE DOCUMENT AUDIT

**Project:** Neptune Quest Limited  
**Research date:** 12 October 2026  
**Reference folder inspected:** `C:\Users\USER\OneDrive\Desktop\shishivideo\neptune`  
**Repository:** `C:\mbluebell\direct-cruise-platform`

---

## 1. Inventory of reference folder

| Filename | Type | Size | Readable? | Neptune-specific? |
|---|---|---|---|---|
| `YHC_DIGITAL_GROWTH_CONVERSION.pdf` | PDF | ~1.7 MB | Yes (text extracted via pypdf) | **No** — YourHomeCare / Joseph research |

**Finding:** The designated reference folder contained **one file only**. It is a 19-page growth & conversion research report for **YourHomeCare** (home-care sector), dated 16 September 2026. It is **not** a Neptune Quest company profile, business plan, pricing sheet, or workforce dossier.

### What was reviewed from that PDF (methodological value only)

- Evidence → Insight → Recommendation → Decisions structure
- Channel hypotheses for Kenya (Facebook/IG, LinkedIn, TikTok, Google, WhatsApp, website)
- Explicit rule: **WhatsApp click ≠ enquiry ≠ qualified lead**
- Preference for commercial outcomes over vanity metrics
- Competitor matrices and WhatsApp-first Kenya conversion patterns

**Website implication:** Reuse the *method* (evidence → recommendation → decisions), not the *content*.  
**Marketing implication:** Adopt the same discipline distinguishing awareness clicks from qualified leads.  
**Unresolved:** No Neptune-specific office photos, licenses, pricing, or approved testimonials were present in this folder.

---

## 2. Authoritative Neptune sources actually used

| Source | Location | Key findings |
|---|---|---|
| Brand system | `branding/BRAND.md` | Company Neptune Quest; tagline Sail Beyond Horizons; navy/gold/white; directors Michalis Georgiou & Mercy Simiyu; Westlands, Nairobi; email & phone |
| Brand constants | `frontend/marketing-website/src/brand/brand.js` | Website neptunequest.com; WhatsApp +254 736 850 671 |
| Workforce module | `src/data/workforce.js` + hub pages | Ethical recruitment; Cyprus placements (stated); Royal Caribbean Group **onboarding in progress**; multi-industry catalogue |
| Prior chat / company profile text | User-provided profile (Aug 2026 session) | “Unlocking Kenya’s World-Class Talent…”; recruitment process; Why Kenya; languages; sectors |
| Project docs | `PROJECT_STRUCTURE.md`, `DEPLOYMENT_GUIDE.md`, `RELEASE_NOTES.md`, `FINAL_QA_REPORT.md` | Architecture: Vite SPA + Express + Supabase; Vercel frontend |

---

## 3. Extracted company identity (verified from brand + code)

| Field | Value | Confidence |
|---|---|---|
| Legal / trading name | Neptune Quest / Neptune Quest Limited (used in workforce copy) | Brand sheet + workforce positioning |
| Tagline | Sail Beyond Horizons | Verified |
| HQ | Westlands, Nairobi, Kenya | Verified |
| Leadership | Michalis Georgiou; Mercy Simiyu — Directors / CEOs | Verified |
| Contact | Gmail sales inbox; WhatsApp/phone +254 736 850 671 | Verified |
| Pillars (brand card) | Mediterranean cruises, cabin options, packages, escrow-protected arrival | Verified |
| Expanded pillars (product) | Tourism, flights, student logistics, business directory, workforce solutions | Implemented in site; broader than original card |

---

## 4. Services (as represented on the website)

1. Kenya tourism (hotels, packages, safaris, stays, guides)  
2. Mediterranean cruises (enquiry-led)  
3. Flights (indicative catalogue → quote)  
4. Student logistics (admitted students)  
5. Business directory / Path C  
6. Arrival / Scam-Shield logistics  
7. Global Workforce Solutions (recruitment + mobility)

---

## 5. Unresolved questions for management

1. Is **Neptune Quest Limited** the registered legal name to show publicly?  
2. Which **licenses / registrations** (TRA, KATO, labour recruitment) may be published?  
3. Which **testimonials** are real and approved for public use?  
4. Confirm status language for **Royal Caribbean Group** (onboarding only).  
5. Confirm which Cyprus employers may be named (if any).  
6. Preferred primary growth segment for 90-day spend (tourism vs cruise vs workforce).  
7. Are office photographs available for trust pages?

---

## 6. Audit conclusion

| Claim type | Status |
|---|---|
| Documents in `shishivideo\neptune` fully reviewed | **1 of 1 files** — not Neptune corporate materials |
| Neptune brand & product authority | Taken from repo brand system + implemented workforce profile |
| Fabricated company stats | **None invented** |

**Recommendation:** Place approved Neptune PDFs (company profile, licenses, rate cards, office photos) into `docs/source/` for the next strategy refresh.
