# -*- coding: utf-8 -*-
"""
Neptune Quest — Competitor Research & Growth Strategy
Generates PDF + DOCX to OneDrive neptune folder.
Research date: 12–13 October 2026
"""
from pathlib import Path
from datetime import date

from reportlab.lib.pagesizes import A4
from reportlab.lib.styles import getSampleStyleSheet, ParagraphStyle
from reportlab.lib.colors import HexColor, white, black
from reportlab.lib.units import mm
from reportlab.platypus import (
    SimpleDocTemplate, Paragraph, Spacer, Table, TableStyle,
    PageBreak, HRFlowable, KeepTogether, ListFlowable, ListItem,
)
from reportlab.lib.enums import TA_CENTER, TA_JUSTIFY, TA_LEFT

from docx import Document
from docx.shared import Inches, Pt, RGBColor, Cm
from docx.enum.text import WD_ALIGN_PARAGRAPH
from docx.enum.table import WD_TABLE_ALIGNMENT
from docx.oxml.ns import qn
from docx.oxml import OxmlElement

OUT_DIR = Path(r"C:\Users\USER\OneDrive\Desktop\shishivideo\neptune")
OUT_DIR.mkdir(parents=True, exist_ok=True)
PDF_PATH = OUT_DIR / "NEPTUNE_QUEST_COMPETITOR_RESEARCH_AND_GROWTH_STRATEGY.pdf"
DOCX_PATH = OUT_DIR / "NEPTUNE_QUEST_COMPETITOR_RESEARCH_AND_GROWTH_STRATEGY.docx"
REPO_COPY_PDF = Path(__file__).resolve().parent / "NEPTUNE_QUEST_COMPETITOR_RESEARCH_AND_GROWTH_STRATEGY.pdf"
REPO_COPY_DOCX = Path(__file__).resolve().parent / "NEPTUNE_QUEST_COMPETITOR_RESEARCH_AND_GROWTH_STRATEGY.docx"

NAVY = HexColor("#021126")
GOLD = HexColor("#B4853C")
ROYAL = HexColor("#1A3F73")
MUTED = HexColor("#5C6B7A")
OFF = HexColor("#F5F7FA")
TEAL = HexColor("#237185")

RESEARCH_DATE = "12–13 October 2026"

# ---------------------------------------------------------------------------
# Shared content model
# ---------------------------------------------------------------------------

COMPANIES = [
    {
        "name": "Go2Africa",
        "url": "https://www.go2africa.com",
        "cat": "Luxury Africa safari DMC",
        "does": "Tailor-made African nature journeys with Africa-based safari experts; long-standing lodge relationships.",
        "customers": "High-intent international safari travellers seeking personalised itineraries.",
        "attract": "Hero expertise messaging, destination inspiration, ready-to-book + custom paths, reviews (Feefo/Trustpilot claims on site).",
        "services": "Custom safaris across multiple African countries; Kenya itineraries featured.",
        "present": "Destination cards, itinerary highlights, budget guides, migration education.",
        "process": "Enquiry → expert consultation → tailored proposal (not a pure self-serve OTA).",
        "marketing": "Content SEO (migration, top trips), awards storytelling, email/contact CTAs.",
        "social": "Brand presence typical of luxury DMCs; specific follower metrics not independently verified in this pass.",
        "trust": "Years in market, partner volume claims, recognitions cited on site, B Corp group affiliation stated.",
        "learn": "Education content + clear expert-led journey; budget education pages.",
        "avoid": "Claiming awards/reviews without proof; overstating partner counts.",
        "diff": "Neptune can pair Kenya journeys with cruise + workforce under one Nairobi brand.",
        "access": "Fetched successfully",
    },
    {
        "name": "SafariBookings",
        "url": "https://www.safaribookings.com",
        "cat": "Safari marketplace / comparison",
        "does": "Aggregates African safari holidays from many operators with reviews.",
        "customers": "Travellers comparing operators and packages before booking.",
        "attract": "Scale of listings, operator ratings, search/filter UX.",
        "services": "Comparison shopping for safaris; redirects/connects to operators.",
        "present": "Cards with review volume; operator brand prominence.",
        "process": "Browse → compare → contact/book via operator or platform flow.",
        "marketing": "SEO for 'safari' head terms; review-led conversion.",
        "social": "Not deeply inspected; marketplace SEO is primary.",
        "trust": "Independent review counts as social proof.",
        "learn": "Third-party reviews matter more than self-written testimonials.",
        "avoid": "Trying to out-marketplace a marketplace without inventory depth.",
        "diff": "Neptune should be a trusted operator/concierge, listed where possible, not a thin clone.",
        "access": "Fetched successfully",
    },
    {
        "name": "Annest Kenya Safaris",
        "url": "https://annestkenyasafaris.com/",
        "cat": "Nairobi safari operator",
        "does": "Kenya/East Africa safaris with custom quotes and private vehicles.",
        "customers": "International leisure travellers booking Kenya-centred trips.",
        "attract": "WhatsApp/phone prominence, quote SLA (site claims 2–4 hours), TRA membership claims.",
        "services": "Safari packages, multi-country East Africa, custom itineraries.",
        "present": "How-to-book steps; FAQ with cost ranges stated on site.",
        "process": "WhatsApp/form → costed itinerary → deposit (Pesapal mentioned on site).",
        "marketing": "Direct response + licensing badges + review claims.",
        "social": "Phone/WhatsApp first; social not independently audited here.",
        "trust": "TRA number and association memberships displayed.",
        "learn": "Explicit quote SLA + payment path + licence badges.",
        "avoid": "Publishing cost ranges without operational backing.",
        "diff": "Neptune adds cruise/workforce; must match local operator trust hygiene.",
        "access": "Fetched successfully",
    },
    {
        "name": "Imara Africa Safaris",
        "url": "https://imaraafricasafaris.com/",
        "cat": "East Africa tailor-made operator",
        "does": "Tailor-made safari planner for Kenya/Tanzania/Uganda/Rwanda.",
        "customers": "Travellers wanting custom East Africa itineraries.",
        "attract": "Structured multi-step enquiry planner; KATO/TRA claims on site.",
        "services": "Custom safaris; free enquiry process emphasised.",
        "present": "Planner captures dates, budget, interests, lodging style.",
        "process": "Planner → expert reply (hours claimed) → refine → book.",
        "marketing": "SEO around 'tailor-made safari planner'.",
        "social": "Not fully verified this pass.",
        "trust": "Licence certificates referenced for click-to-verify narrative.",
        "learn": "Structured enquiry beats a generic contact form for safari.",
        "avoid": "Copying licence language without holding licences.",
        "diff": "Neptune can adopt structured safari enquiry while keeping multi-pillar brand.",
        "access": "Fetched via search/secondary; planner page summarised",
    },
    {
        "name": "LetsGo Tours",
        "url": "https://letsgotours.com/en/home",
        "cat": "Tour operator (Kenya/Africa)",
        "does": "Tour operations (site not fully readable this pass).",
        "customers": "Unknown from this pass — not inferred.",
        "attract": "Not observed — fetch returned empty content.",
        "services": "Not verified this pass.",
        "present": "Not verified this pass.",
        "process": "Not verified this pass.",
        "marketing": "Not verified this pass.",
        "social": "Not verified this pass.",
        "trust": "Not verified this pass.",
        "learn": "Document access limitations; revisit with browser QA.",
        "avoid": "Inventing observations when blocked.",
        "diff": "N/A until verified.",
        "access": "BLOCKED/EMPTY — limitation recorded " + RESEARCH_DATE,
    },
    {
        "name": "Booking.com",
        "url": "https://www.booking.com",
        "cat": "Global OTA — accommodation",
        "does": "Instant bookable lodging inventory worldwide.",
        "customers": "Self-serve travellers seeking confirmed hotels/stays.",
        "attract": "Search, filters, live prices, reviews at scale.",
        "services": "Hotels, apartments, some experiences via ecosystem.",
        "present": "Map + list + price-first cards.",
        "process": "Search → select → pay → confirmation.",
        "marketing": "Massive SEM/SEO brand; app; loyalty.",
        "social": "Global brand presence (metrics not verified here).",
        "trust": "Reviews, Genius programme, payment protections.",
        "learn": "Price transparency sets user expectations.",
        "avoid": "Pretending Neptune has live global lodging inventory.",
        "diff": "Neptune = curated Kenya + concierge quote, not OTA clone.",
        "access": "Category benchmark (publicly known model)",
    },
    {
        "name": "Expedia",
        "url": "https://www.expedia.com",
        "cat": "Global OTA — packages",
        "does": "Flights, hotels, packages, cars in one checkout narrative.",
        "customers": "Package-oriented leisure travellers.",
        "attract": "Bundle discounts messaging; brand SEM.",
        "services": "Multi-product travel packaging.",
        "present": "Package search and deal modules.",
        "process": "Build trip → pay → manage booking.",
        "marketing": "Paid search + brand apps.",
        "social": "Global (not quantified here).",
        "trust": "Brand scale + policies.",
        "learn": "Package storytelling works when inventory is real.",
        "avoid": "Fake 'package deals' without supplier confirmation.",
        "diff": "Neptune packages should be enquiry-led and advisor-confirmed.",
        "access": "Category benchmark",
    },
    {
        "name": "Viator / GetYourGuide / Klook",
        "url": "https://www.viator.com ; https://www.getyourguide.com ; https://www.klook.com",
        "cat": "Experiences marketplaces",
        "does": "Bookable tours/activities with reviews and vouchers.",
        "customers": "Travellers adding day tours/experiences.",
        "attract": "Mobile-first book buttons; review density.",
        "services": "Day tours, tickets, transfers in many cities.",
        "present": "Product cards with duration, rating, price.",
        "process": "Book → voucher → redeem.",
        "marketing": "App + SEM + partner distribution.",
        "social": "Strong visual UGC culture (qualitative).",
        "trust": "Ratings + cancellation policies.",
        "learn": "Short product clarity + mobile CTA.",
        "avoid": "Listing experiences Neptune cannot operate/fulfil.",
        "diff": "Neptune can curate Kenya experiences as quote packages.",
        "access": "Category benchmarks",
    },
    {
        "name": "Skyscanner / Google Flights",
        "url": "https://www.skyscanner.net ; https://www.google.com/travel/flights",
        "cat": "Flight meta-search",
        "does": "Compare fares across airlines/OTAs.",
        "customers": "Price-sensitive and schedule-sensitive flyers.",
        "attract": "Fare calendars, filters, redirect to book.",
        "services": "Flight discovery (not always the ticket seller).",
        "present": "Grid/calendar of prices.",
        "process": "Search → select → leave to seller.",
        "marketing": "Brand SEO/SEM; product utility.",
        "social": "Utility brand.",
        "trust": "Price transparency.",
        "learn": "Users expect indicative vs live distinction.",
        "avoid": "Showing static fares as live confirmed tickets.",
        "diff": "Neptune flights = advisor-confirmed quotes from Nairobi context.",
        "access": "Category benchmarks",
    },
    {
        "name": "Royal Caribbean Group",
        "url": "https://www.royalcaribbean.com",
        "cat": "Cruise line / supplier",
        "does": "Operates cruise ships; sells itineraries, cabins, onboard products.",
        "customers": "Global cruise leisure travellers.",
        "attract": "Ship-forward hero, deals, ports, cabin storytelling.",
        "services": "Cruise vacations; private destinations; packages.",
        "present": "Ship classes, destinations, price-from modules.",
        "process": "Browse → book cabin (direct) or via travel partners.",
        "marketing": "Heavy brand + performance marketing.",
        "social": "Large social footprint (size not independently counted here).",
        "trust": "Global brand recognition; operational scale.",
        "learn": "Cabin education and destination aspiration drive demand.",
        "avoid": "Claiming exclusive supplier status before onboarding completes.",
        "diff": "Neptune: Africa–Europe coordination + RCL onboarding narrative (honest).",
        "access": "Fetched successfully (homepage content)",
    },
    {
        "name": "MSC Cruises / NCL",
        "url": "https://www.msccruises.com ; https://www.ncl.com",
        "cat": "Cruise lines",
        "does": "Compete in global cruise leisure market.",
        "customers": "Cruise holiday seekers.",
        "attract": "Deal-led and ship-experience marketing (industry pattern).",
        "services": "Cruise itineraries and cabins.",
        "present": "Ship/destination catalogues.",
        "process": "Direct book or agency distribution.",
        "marketing": "Brand campaigns; trade partners.",
        "social": "Industry-standard presence.",
        "trust": "Brand + fleet scale.",
        "learn": "Multi-line advisory positioning for agents.",
        "avoid": "MSC site returned 401 to automated fetch — do not invent UI details.",
        "diff": "Neptune can advise across lines with Nairobi-origin planning.",
        "access": "MSC: 401 Unauthorized to fetch; NCL: category peer",
    },
    {
        "name": "MylesPort International",
        "url": "https://mylesport.co.ke/",
        "cat": "Kenya international recruitment / mobility",
        "does": "Ethical recruitment and talent mobility from Kenya to global employers; source/assess/prepare/deploy.",
        "customers": "International employers + Kenyan skilled professionals.",
        "attract": "Clear two-sided platform narrative; industry grids; process stages; candidate fee transparency claims.",
        "services": "Recruitment across many industries; Gulf-heavy vacancy examples on site; training routes disclosed as fee-paying where applicable.",
        "present": "Employer vs candidate CTAs; 7-stage process; sector cards.",
        "process": "Understand → source → assess → prepare → compliance → deploy → support.",
        "marketing": "Website-led B2B/B2C; appointment booking; phone CTAs.",
        "social": "Not independently audited this pass.",
        "trust": "Nairobi HQ address; '0 placement fees to candidates' claim; named process accountability.",
        "learn": "Separate employer/candidate journeys; process transparency; no job-fee ambiguity.",
        "avoid": "Blurring training products with guaranteed jobs.",
        "diff": "Neptune pairs recruitment with travel/cruise brand — unique if kept ethical.",
        "access": "Fetched successfully",
    },
    {
        "name": "Tufahakhdar Recruitment Agency",
        "url": "https://tufahakhdaragency.com/",
        "cat": "Ethical workforce mobility Kenya",
        "does": "International labour mobility; KAPEA membership claimed; multi-corridor destinations.",
        "customers": "Employers in GCC/Europe/UK/Canada; Kenyan workers.",
        "attract": "Ethical messaging (ILO Fair Recruitment cited); destination flags; SLA claims on site.",
        "services": "Hospitality, construction, healthcare, logistics, agriculture, security categories.",
        "present": "Stats strip; destination markets; employer/candidate paths.",
        "process": "Job-order acknowledgement SLA claimed; deployment pipelines described.",
        "marketing": "Compliance-first positioning.",
        "social": "Not independently audited.",
        "trust": "KAPEA certificate number claimed on site; '0 worker-paid fees' claim.",
        "learn": "Certification badges + destination clarity + fee ethics.",
        "avoid": "Publishing certifications Neptune does not hold.",
        "diff": "Neptune must match compliance storytelling for workforce credibility.",
        "access": "Fetched via search snippet + site summary",
    },
    {
        "name": "Keystone Global Manpower",
        "url": "https://keystonemanpower.com/",
        "cat": "NEA-licensed international recruitment (Kenya)",
        "does": "Recruits/screens/deploys Kenyans abroad; Gulf focus with Europe expansion narrative.",
        "customers": "Employers abroad; candidates seeking placement.",
        "attract": "NEA licence claim; checkable Nairobi address; vacancy by country.",
        "services": "Placement, screening, documentation, visa guidance, pre-departure.",
        "present": "Licence-forward homepage; market cards.",
        "process": "Employer order / candidate apply → screening → deployment support.",
        "marketing": "Compliance and verifiability as brand.",
        "social": "Not independently audited.",
        "trust": "National Employment Authority accreditation claim; physical address.",
        "learn": "Make licences and address prominent.",
        "avoid": "Workforce marketing without regulatory clarity.",
        "diff": "Neptune travel brand can add mobility logistics after placement.",
        "access": "Fetched via search summary",
    },
    {
        "name": "Euroscot Recruitment",
        "url": "https://euroscotrecruitment.com/who-we-are",
        "cat": "Hospitality/healthcare recruitment KE–UK",
        "does": "Specialist hospitality and healthcare matching with Kenya and UK offices stated.",
        "customers": "UK hospitality/healthcare employers; African hospitality talent.",
        "attract": "Niche specialist story; dual-market presence claim.",
        "services": "Hospitality roles; nurses/healthcare stated.",
        "present": "About-led trust page; contact form.",
        "process": "Enquiry/contact → matching (details limited on About page).",
        "marketing": "Relationship/niche positioning.",
        "social": "Not verified.",
        "trust": "Experience narrative (30+ years combined claimed).",
        "learn": "Niche industry pages convert better than generic 'jobs abroad'.",
        "avoid": "Vague process without employer/candidate separation.",
        "diff": "Neptune already has industry pages — keep deepening them.",
        "access": "Fetched About page",
    },
]

MATRIX_ROWS = [
    ["Homepage clarity", "Improved locally (multi-pillar); live prod may lag", "Single clear promise or guided paths", "High"],
    ["Service clarity", "Strong IA across tourism/cruise/workforce", "Deep single-category depth", "Medium"],
    ["Branding", "Navy/gold cinematic system", "Consistent luxury/safari brands", "Low"],
    ["Navigation", "Primary + footer dense", "Simpler mobile menus", "Medium"],
    ["Search", "Static discovery catalogue", "Live inventory / planner", "Medium"],
    ["Packages", "Enquiry-led tourism packages", "Ready-to-book + custom", "Medium"],
    ["Pricing transparency", "Indicative + local InventoryNotice", "Live or clear ranges", "High"],
    ["Enquiry forms", "Quote API; workforce labels local", "Structured multi-step planners", "High"],
    ["WhatsApp", "Float; path-aware local", "SLA + multi-CTA WA", "High"],
    ["Booking", "Quote not instant book", "Instant book / deposit", "Own model"],
    ["Mobile", "Responsive SPA", "App-like OTAs", "Medium"],
    ["Performance", "Heavy media risk", "Optimised media", "Medium"],
    ["SEO", "Client SEO + sitemap", "Content clusters + SSR", "High"],
    ["Trust signals", "Directors/Nairobi; licenses weak", "TRA/KATO/NEA badges", "Critical"],
    ["Social proof", "Testimonials not proven verified", "TripAdvisor/SafariBookings/Feefo", "Critical"],
    ["Support", "WA/phone/email", "Chat + emergency lines", "Medium"],
    ["Conversion tracking", "Helper ready; GA4 not wired", "GA4/GTM standard", "Critical"],
]

GAPS = [
    ("Catalogue looks bookable", "Booking.com / Skyscanner set live-price norms", "Trust damage if users expect instant confirm", "Inventory honesty notices + 'quote not booking' copy", "High", "Implemented locally — not assumed live"),
    ("Weak public licenses", "Annest/Imara/Keystone/Tufahakhdar show licences", "Lower conversion vs Kenyan peers", "Publish approved TRA/KATO/NEA only", "Critical", "Missing — needs management assets"),
    ("No GA4", "Industry standard measurement", "Cannot manage CAC/ROI", "Install GA4+GTM+Search Console", "Critical", "Proposed — approval blocked"),
    ("Generic social proof", "SafariBookings/Go2Africa review ecosystems", "Low belief", "Real reviews + third-party links", "High", "Missing — consent required"),
    ("Safari enquiry not multi-step", "Imara planner / Annest how-to-book", "Lower safari lead quality", "Structured safari enquiry wizard", "High", "Proposed future"),
    ("Partner overclaim risk", "Supplier sites are inventory owners", "Compliance/reputation", "RCL onboarding disclaimer", "High", "Implemented locally"),
]

SEGMENTS = [
    ("International tourists", "Wildlife, culture, beaches", "Trust & opaque pricing", "Tourism/safaris", "Quote/WA", "1"),
    ("Kenyan domestic/outbound", "Holidays, flights, hotels", "Convenience", "Flights/hotels", "WA", "4"),
    ("Cruise travellers", "Cabins + logistics", "Complexity", "Cruises", "Quote", "2"),
    ("Corporate", "Group travel", "Reliability", "Business", "Proposal", "5"),
    ("Employers (workforce)", "Verified Kenyan talent", "Compliance risk", "Workforce", "Employer form", "3"),
    ("Job seekers", "Legitimate opportunities", "Scams", "Workforce candidates", "Enquiry (no guarantee)", "6"),
    ("Students", "Logistics post-admission", "Arrival risk", "Student", "Quote", "5"),
]


def build_pdf():
    styles = getSampleStyleSheet()
    styles.add(ParagraphStyle(name="CoverTitle", fontName="Times-Bold", fontSize=20, leading=24, textColor=white, alignment=TA_CENTER, spaceAfter=8))
    styles.add(ParagraphStyle(name="CoverSub", fontName="Helvetica", fontSize=10, leading=14, textColor=GOLD, alignment=TA_CENTER, spaceAfter=5))
    styles.add(ParagraphStyle(name="H1NQ", fontName="Times-Bold", fontSize=14, leading=18, textColor=NAVY, spaceBefore=12, spaceAfter=6))
    styles.add(ParagraphStyle(name="H2NQ", fontName="Times-Bold", fontSize=11, leading=14, textColor=ROYAL, spaceBefore=8, spaceAfter=4))
    styles.add(ParagraphStyle(name="BodyNQ", fontName="Helvetica", fontSize=9, leading=12, textColor=black, alignment=TA_JUSTIFY, spaceAfter=5))
    styles.add(ParagraphStyle(name="BulletNQ", fontName="Helvetica", fontSize=9, leading=11.5, textColor=black, leftIndent=8, spaceAfter=2))
    styles.add(ParagraphStyle(name="Small", fontName="Helvetica", fontSize=7.5, leading=9.5, textColor=MUTED, spaceAfter=3))
    styles.add(ParagraphStyle(name="Cell", fontName="Helvetica", fontSize=7, leading=9, textColor=black))
    styles.add(ParagraphStyle(name="CellH", fontName="Helvetica-Bold", fontSize=7, leading=9, textColor=white))
    styles.add(ParagraphStyle(name="Caption", fontName="Helvetica-Oblique", fontSize=7.5, leading=9, textColor=MUTED, spaceAfter=6))

    story = []

    def h1(t):
        story.append(Paragraph(t, styles["H1NQ"]))
        story.append(HRFlowable(width="100%", thickness=1, color=GOLD, spaceAfter=6))

    def h2(t):
        story.append(Paragraph(t, styles["H2NQ"]))

    def p(t):
        story.append(Paragraph(t, styles["BodyNQ"]))

    def b(t):
        story.append(Paragraph("• " + t, styles["BulletNQ"]))

    def note(t):
        story.append(Paragraph(t, styles["Small"]))

    def table(data, widths):
        rows = []
        for i, row in enumerate(data):
            st = styles["CellH"] if i == 0 else styles["Cell"]
            rows.append([Paragraph(str(c).replace("\n", "<br/>"), st) for c in row])
        t = Table(rows, colWidths=widths, repeatRows=1)
        cmds = [
            ("BACKGROUND", (0, 0), (-1, 0), NAVY),
            ("GRID", (0, 0), (-1, -1), 0.35, HexColor("#CCD5E0")),
            ("VALIGN", (0, 0), (-1, -1), "TOP"),
            ("LEFTPADDING", (0, 0), (-1, -1), 3),
            ("RIGHTPADDING", (0, 0), (-1, -1), 3),
            ("TOPPADDING", (0, 0), (-1, -1), 3),
            ("BOTTOMPADDING", (0, 0), (-1, -1), 3),
        ]
        for r in range(1, len(rows)):
            if r % 2 == 0:
                cmds.append(("BACKGROUND", (0, r), (-1, r), OFF))
        t.setStyle(TableStyle(cmds))
        story.append(t)
        story.append(Spacer(1, 6))

    # Cover
    cover = Table(
        [
            [Paragraph("NEPTUNE QUEST LIMITED", styles["CoverTitle"])],
            [Paragraph("Competitor Research &amp; Customer Acquisition Strategy", styles["CoverSub"])],
            [Paragraph("Evidence-Based Digital Growth | Website Benchmarking | 90-Day Roadmap", styles["CoverSub"])],
            [Spacer(1, 6)],
            [Paragraph(f"Research date: {RESEARCH_DATE}", styles["CoverSub"])],
            [Paragraph("Westlands, Nairobi · neptunequest.com", styles["CoverSub"])],
            [Paragraph("DEPLOYMENT STATUS: NOT AUTHORIZED / NOT DEPLOYED", styles["CoverSub"])],
        ],
        colWidths=[170 * mm],
    )
    cover.setStyle(
        TableStyle(
            [
                ("BACKGROUND", (0, 0), (-1, -1), NAVY),
                ("BOX", (0, 0), (-1, -1), 2, GOLD),
                ("TOPPADDING", (0, 0), (-1, -1), 8),
                ("BOTTOMPADDING", (0, 0), (-1, -1), 8),
                ("LEFTPADDING", (0, 0), (-1, -1), 10),
                ("RIGHTPADDING", (0, 0), (-1, -1), 10),
            ]
        )
    )
    story.append(Spacer(1, 22 * mm))
    story.append(cover)
    story.append(Spacer(1, 12 * mm))
    p(
        "Confidential management research report for directors, investors and strategic partners. "
        "Distinguishes verified observations, recommendations and modelling assumptions. "
        "The YourHomeCare PDF in the same folder is a formatting sample only and is not a source of Neptune Quest facts."
    )
    note("Brand colours: Deep Navy #021126 · Royal Blue #1A3F73 · Gold #B4853C · White.")
    story.append(PageBreak())

    # TOC
    h1("Contents")
    toc = [
        "1. Executive Summary",
        "2. Introduction to Neptune Quest",
        "3. Research Objectives and Methodology",
        "4. Kenyan Travel and Tourism Landscape",
        "5. International Travel Industry Benchmarks",
        "6. Cruise Industry Competitor Research",
        "7. Global Workforce Competitor Research",
        "8. Competitor Comparison Matrix",
        "9. Neptune Quest Website Assessment",
        "10. Key Competitive Gaps",
        "11. Opportunities for Differentiation",
        "12. Customer Segmentation",
        "13. Search and SEO Strategy",
        "14. Social Media Research",
        "15. WhatsApp and Enquiry Conversion",
        "16. B2B Partnerships and Employer Acquisition",
        "17. Content Marketing Recommendations",
        "18. Paid Advertising Strategy",
        "19. Customer Acquisition Funnel",
        "20. Website Improvement Priorities",
        "21. 90-Day Implementation Roadmap",
        "22. Marketing Budget Scenarios",
        "23. KPI Dashboard and Measurement",
        "24. Risks and Mitigation",
        "25. Five Most Important Management Decisions",
        "26. Conclusion",
        "27. Sources and References",
        "Appendix A — Company dossiers (12+)",
    ]
    for item in toc:
        b(item)
    story.append(PageBreak())

    # 1
    h1("1. Executive Summary")
    p(
        "Neptune Quest Limited (trading as Neptune Quest) is a Nairobi-based premium travel and tourism business "
        "with an expanding Global Workforce Solutions division. The commercial problem this report addresses is not "
        "merely website aesthetics or traffic volume — it is how to attract qualified enquiries and convert them into "
        "paying travel clients and signed workforce contracts."
    )
    p(
        "Competitor research across Kenyan safari operators, global OTAs, cruise brands and Kenya-based international "
        "recruitment firms shows a consistent pattern: winners combine clear service promise, trust assets (licences, "
        "reviews, addresses), structured enquiry journeys and measurable follow-up. Neptune Quest already has a multi-pillar "
        "product surface and a distinctive combination of travel + ethical recruitment + arrival protection. Gaps are "
        "primarily trust hygiene, measurement, inventory honesty and disciplined channel execution."
    )
    h2("Headline findings")
    b("Kenya tourism demand is expanding based on TRI/Magical Kenya published statistics (cited in §4) — a favourable backdrop for safari/package acquisition.")
    b("Local safari operators convert with WhatsApp, quote SLAs and licence badges — Neptune must match this hygiene.")
    b("OTAs set user expectations of live prices; Neptune must own an explicit concierge-quote model rather than imitate fake inventory.")
    b("Workforce peers emphasise NEA/KAPEA compliance, employer-paid fees and separate employer/candidate journeys.")
    b("Local website conversion improvements exist in the repository but must not be described as live production features until deployed.")
    h2("Top five recommendations")
    b("1) Instrument GA4/GTM/Search Console before scaling paid media.")
    b("2) Publish only approved licences and real reviews; remove ambiguity on partnerships (esp. Royal Caribbean Group onboarding).")
    b("3) Prioritise 90-day spend: Kenya safari/packages → cruises → workforce employers.")
    b("4) Implement structured safari enquiry + WhatsApp ops SLA (click ≠ lead).")
    b("5) Choose Lean or Moderate budget scenario; unlock Aggressive only after qualified CPL proof.")
    story.append(PageBreak())

    # 2
    h1("2. Introduction to Neptune Quest")
    table(
        [
            ["Attribute", "Verified detail", "Source type"],
            ["Brand", "Neptune Quest — Sail Beyond Horizons", "Brand system"],
            ["Location", "Westlands, Nairobi, Kenya", "Brand system"],
            ["Directors", "Michalis Georgiou; Mercy Simiyu", "Brand system"],
            ["Contact", "+254 736 850 671 · WhatsApp · sales email", "Brand system"],
            ["Heritage offer", "Luxury Mediterranean cruises Africa → Europe", "Brand card"],
            ["Expanded pillars", "Kenya tourism, flights, student logistics, business directory, workforce", "Website implementation"],
            ["Workforce claims", "Cyprus placements stated; RCL supplier onboarding in progress", "Workforce module copy"],
        ],
        [35 * mm, 85 * mm, 50 * mm],
    )
    p(
        "Neptune Quest should be understood as an enquiry-led concierge platform rather than a full OTA. That is a "
        "strategic choice — not a defect — provided the website communicates it clearly."
    )

    # 3
    h1("3. Research Objectives and Methodology")
    h2("Objectives")
    b("Map Neptune Quest against at least 12 real competitors/benchmarks.")
    b("Identify conversion and trust gaps with evidence.")
    b("Produce a practical customer acquisition and 90-day plan with illustrative budgets.")
    h2("Methods")
    b("Review of repository audits, strategy Markdown, branding and workforce module (Oct 2026).")
    b("Public website fetches and industry search on " + RESEARCH_DATE + ".")
    b("Government/industry tourism publications for market context (TRI; Magical Kenya press).")
    b("YHC sample PDF used only for structure/quality benchmark — not for facts.")
    h2("Limitations")
    b("Automated fetch of neptunequest.com returned a loading shell (SPA) — implementation audited via codebase.")
    b("LetsGo Tours homepage returned empty content — no invented observations.")
    b("MSC Cruises returned HTTP 401 to automated fetch — cruise comments limited to accessible peers/patterns.")
    b("Screenshots: automated capture not available in this environment; observation dates recorded instead of fabricated images.")
    b("Social follower counts, ad spends and conversion rates are not inferred from public sites.")
    note(f"Observation window: {RESEARCH_DATE}.")
    story.append(PageBreak())

    # 4
    h1("4. Kenyan Travel and Tourism Landscape")
    p(
        "According to Kenya’s Tourism Research Institute Annual Tourism Sector Performance Report 2024, international "
        "tourist arrivals reached 2,394,376 in 2024 compared with 2,089,259 in 2023 (about +14.6%). Inbound tourism "
        "earnings are reported at Ksh 452.20 billion in 2024 versus Ksh 377.49 billion in 2023 (about +19.8%). "
        "JKIA remained the dominant entry point in that report."
    )
    p(
        "A Magical Kenya / Ministry of Tourism & Wildlife press release dated 2 April 2026 states that in 2025 Kenya "
        "welcomed an estimated 7.9 million tourists comprising about 2.7 million international visitors and 5.2 million "
        "domestic travellers, with total tourism earnings of approximately Ksh 0.5 trillion. These figures are cited as "
        "published claims; Neptune Quest’s own market share is unknown and not estimated here."
    )
    p(
        "Implication for Neptune Quest: demand conditions support investment in Kenya safari/package acquisition and "
        "domestic travel messaging, provided trust and quote operations keep pace."
    )
    note("Sources: TRI Tourism Sector Performance Report 2024 (tri.go.ke); Magical Kenya press PDF April 2026.")

    # 5
    h1("5. International Travel Industry Benchmarks")
    p(
        "Global OTAs and experience marketplaces (Booking, Expedia, Viator, GetYourGuide, Klook) train customers to expect "
        "instant confirmation, transparent prices and dense reviews. Meta-search (Skyscanner, Google Flights) reinforces "
        "price comparison behaviour. Neptune Quest cannot win by cloning their inventory depth in the near term."
    )
    p(
        "Recommended competitive stance: premium curated Kenya + Mediterranean cruise coordination + ethical workforce, "
        "with explicit 'request a quote — advisor confirms' language. Use OTA UX lessons (clarity, mobile CTA, honesty) "
        "without fake live booking."
    )

    # 6
    h1("6. Cruise Industry Competitor Research")
    p(
        "Royal Caribbean’s public site centres ships, destinations and commercial offers. Cruise lines are inventory "
        "owners; travel agents succeed through advisory, packaging and origin-market expertise. MSC’s site was not fully "
        "inspectable via automated fetch (401). Norwegian Cruise Line is treated as a peer brand in the same category."
    )
    p(
        "Neptune Quest relevance: Africa-to-Europe cruise planning from Nairobi is a niche. Royal Caribbean Group supplier "
        "onboarding — if accurately described as in progress — can support future cruise workforce and packaging "
        "credibility, but must not be presented as a live exclusive partnership."
    )
    story.append(PageBreak())

    # 7
    h1("7. Global Workforce Competitor Research")
    p(
        "Kenya-based international recruitment firms such as MylesPort, Tufahakhdar, Keystone Global Manpower and "
        "Euroscot emphasise compliance language (NEA/KAPEA claims where stated), separate employer/candidate journeys, "
        "process stages and fee ethics (employer-paid recruitment fees claimed by several)."
    )
    p(
        "What Neptune Quest can learn: make regulatory status and physical address unmistakable; never blur training "
        "products with job guarantees; keep candidate copy scam-aware. Differentiation: combine recruitment with Neptune "
        "Quest travel/mobility (flights, transfers, arrival) after placement — rare among pure recruiters — while "
        "preserving ethical boundaries."
    )

    # 8
    h1("8. Competitor Comparison Matrix")
    table(
        [["Feature", "Neptune Quest (repo/local)", "Competitor pattern", "Priority"]]
        + MATRIX_ROWS,
        [32 * mm, 55 * mm, 50 * mm, 23 * mm],
    )
    note("Local improvements are repository changes unless/until deployed. Production may differ.")

    # 9
    h1("9. Neptune Quest Website Assessment")
    h2("Strengths (existing / working in codebase)")
    b("Multi-service information architecture with tourism, cruises, flights, student, business, workforce, arrival.")
    b("Brand system (navy/gold) and cinematic heroes.")
    b("Quote forms posting to Express leads API pattern.")
    b("Workforce industries + partnerships pages; ethical recruitment positioning.")
    b("Client-side SEO component and sitemap generator.")
    h2("Already implemented locally (not assumed live)")
    b("Homepage multi-pillar value proposition, trust strip, WhatsApp advisor CTA.")
    b("InventoryNotice on Home/Flights/Cruises.")
    b("Path-aware WhatsApp messages + analytics dataLayer helper.")
    b("Workforce QuoteForm label customisation; RCL onboarding disclaimer on partners.")
    h2("Missing / proposed / blocked")
    b("GA4/GTM IDs — blocked pending approval.")
    b("Published licences & verified testimonials — blocked pending assets/consent.")
    b("Structured multi-step safari enquiry wizard — proposed.")
    b("Payments/deposits & live GDS/cruise APIs — future, needs commercial agreements.")
    story.append(PageBreak())

    # 10
    h1("10. Key Competitive Gaps")
    table(
        [
            ["Observed problem", "Competitor evidence", "Business impact", "Recommended improvement", "Priority", "Status"],
            *[[a, b_, c, d, e, f] for a, b_, c, d, e, f in GAPS],
        ],
        [28 * mm, 30 * mm, 28 * mm, 35 * mm, 18 * mm, 25 * mm],
    )

    # 11
    h1("11. Opportunities for Differentiation")
    b("Travel + ethical workforce under one Kenyan brand.")
    b("Scam-Shield arrival for students and first-time international travellers.")
    b("Africa–Europe cruise coordination from Nairobi.")
    b("Honest Cyprus placement + RCL onboarding narrative (no overclaim).")
    b("Concierge quote sold as premium advice — not a failed OTA.")

    # 12
    h1("12. Customer Segmentation")
    table(
        [["Segment", "Needs", "Pain points", "Landing", "CTA", "90d priority"]] + [list(s) for s in SEGMENTS],
        [32 * mm, 32 * mm, 30 * mm, 28 * mm, 25 * mm, 18 * mm],
    )
    story.append(PageBreak())

    # 13-18 channels
    h1("13. Search and SEO Strategy")
    p(
        "Prioritise high-intent clusters: Kenya safari packages, Maasai Mara safari, Kenya holiday packages, "
        "Mediterranean cruise from Kenya, corporate travel Nairobi, ethical recruitment Kenya hospitality/healthcare. "
        "Technical: Search Console, sitemap (exists), Core Web Vitals via media compression, unique titles (mostly present). "
        "Google Business Profile for Westlands NAP consistency is foundational."
    )
    note("Recommendation — keyword volumes not purchased in this pass; validate with Search Console after setup.")

    h1("14. Social Media Research")
    p(
        "Verified pattern among travel peers: Instagram/Facebook for visual aspiration; LinkedIn for B2B workforce/corporate; "
        "short-form video for awareness. Exact competitor budgets and ROAS are not public and are not estimated here."
    )
    p(
        "Recommendation: every commercial post needs landing URL or WhatsApp intent + UTM. TikTok/Shorts = awareness with CTA destination, not vanity growth."
    )

    h1("15. WhatsApp and Enquiry Conversion")
    p(
        "Kenyan operators treat WhatsApp as a primary sales desk. Neptune Quest has a float; local path-aware pretills improve relevance. "
        "Operations must add Business labels, saved replies, ownership and quote follow-ups."
    )
    b("Track separately: WA click → meaningful message → qualified lead → quote → close.")
    b("Never treat a button click as revenue.")

    h1("16. B2B Partnerships and Employer Acquisition")
    p(
        "For workforce: LinkedIn outreach, industry pages, transparent process, compliance proof. For travel: lodge/operator MOUs, "
        "university logistics partners, corporate HR. Do not publish partner logos without agreements."
    )

    h1("17. Content Marketing Recommendations")
    b("Safari cost education (only with verified ranges).")
    b("How Neptune Quest quoting works (process trust).")
    b("Cruise cabin guide for first-time African-origin travellers.")
    b("Candidate ethics: how enquiries work / no job guarantees.")
    b("Migration/seasonality guides for SEO (Kenya parks).")

    h1("18. Paid Advertising Strategy")
    p(
        "Start with Google Search on safari/cruise intent; small Meta tests; LinkedIn for employers. Scale only on qualified lead cost. "
        "Ad budgets below are planning scenarios — not recommended as guaranteed CPCs."
    )
    story.append(PageBreak())

    # 19 funnel
    h1("19. Customer Acquisition Funnel")
    p(
        "Awareness → Website Visit → Enquiry (form or substantive WhatsApp) → Qualified Lead → Quotation → "
        "Follow-up → Confirmed Client → Revenue → Referral"
    )
    table(
        [
            ["Stage", "Customer action", "Company action", "Metric"],
            ["Awareness", "Sees content/ad", "Publish/promote", "Reach, CTR"],
            ["Visit", "Lands on site", "Clear CTA, speed", "Sessions"],
            ["Enquiry", "Form/WA message", "Capture + ack", "Enquiries"],
            ["Qualified", "Fit confirmed", "Score lead", "SQL rate"],
            ["Quote", "Receives proposal", "Send in SLA", "Quotes sent"],
            ["Client", "Pays/signs", "Contract/ops", "Bookings/contracts"],
            ["Referral", "Reviews/refers", "Ask + incentivise carefully", "Reviews, referrals"],
        ],
        [28 * mm, 40 * mm, 50 * mm, 45 * mm],
    )
    p("Tracking: GA4 events, UTMs, lead-source fields on API payloads, CRM/sheet statuses.")

    # 20
    h1("20. Website Improvement Priorities")
    table(
        [
            ["Priority", "Item", "Status"],
            ["P0", "GA4/GTM/Search Console", "Proposed — approval needed"],
            ["P0", "Publish approved licences", "Missing assets"],
            ["P0", "Real testimonials / third-party reviews", "Missing consent"],
            ["P1", "Structured safari enquiry", "Proposed"],
            ["P1", "WhatsApp ops SLA playbook", "Ops process"],
            ["P1", "Deploy local honesty/CTA fixes", "Local done — deploy TBD"],
            ["P2", "Media performance pass", "Proposed"],
            ["P2", "Payments/deposits", "Future"],
        ],
        [22 * mm, 90 * mm, 55 * mm],
    )

    # 21 roadmap
    h1("21. 90-Day Implementation Roadmap")
    h2("Month 1 — Foundation")
    table(
        [
            ["Action", "Owner", "Est. cost", "KPI", "Dependencies"],
            ["Approve/deploy local conversion fixes", "Tech+Directors", "Internal", "Staging → live sign-off", "Deploy auth"],
            ["GBP claim + NAP match", "Marketing", "0–10k", "Profile verified", "Business docs"],
            ["GA4+GTM+GSC", "Tech", "0–20k", "Events firing", "Consent"],
            ["WA labels + saved replies", "Ops", "0–5k", "Reply <1 business hour", "Phone ownership"],
            ["Licence/trust page assets", "Legal+Web", "20–40k", "Trust CTR", "Certificates"],
        ],
        [48 * mm, 28 * mm, 25 * mm, 35 * mm, 30 * mm],
    )
    h2("Month 2 — Acquisition")
    table(
        [
            ["Action", "Owner", "Est. cost", "KPI", "Dependencies"],
            ["SEO cluster publish", "Content", "60–120k", "Organic clicks", "GA4"],
            ["Lean Google Ads test", "Performance", "100–250k media", "Qualified CPL", "Landings"],
            ["Meta organic + light boosts", "Social", "40–150k", "CTR to site", "Creatives"],
            ["Employer LinkedIn outreach", "BD", "40–80k", "Employer enquiries", "Workforce pages"],
            ["Partner meetings (10+)", "BD", "10–40k", "MOU pipeline", "List"],
        ],
        [48 * mm, 28 * mm, 30 * mm, 32 * mm, 28 * mm],
    )
    h2("Month 3 — Optimization")
    table(
        [
            ["Action", "Owner", "Est. cost", "KPI", "Dependencies"],
            ["Scale winning keywords only", "Performance", "Variable", "CAC vs target", "30d data"],
            ["CRO on forms", "Tech+CRO", "Internal", "Enquiry rate ↑", "Analytics"],
            ["Referral MOUs (3)", "BD", "20k+", "Referral leads", "Legal"],
            ["Commercial outcomes report", "Analytics", "Internal", "Dashboard", "Lead statuses"],
        ],
        [48 * mm, 28 * mm, 28 * mm, 32 * mm, 30 * mm],
    )
    story.append(PageBreak())

    # 22 budget
    h1("22. Marketing Budget Scenarios")
    p(
        "Illustrative 90-day planning envelopes in Kenyan Shillings. These are assumptions for decision-making — "
        "not vendor quotations, approved budgets, or historical Neptune Quest spend."
    )
    table(
        [
            ["Scenario", "90-day total (KES)", "Intent"],
            ["Lean", "~350,000", "Foundation + learning"],
            ["Moderate", "~900,000", "Balanced acquisition"],
            ["Aggressive", "~2,200,000", "Scale only proven channels"],
        ],
        [40 * mm, 45 * mm, 80 * mm],
    )
    h2("Example Lean allocation")
    table(
        [
            ["Line", "KES"],
            ["Content/SEO", "60,000"],
            ["Basic video/photo", "40,000"],
            ["Google Ads test", "100,000"],
            ["Meta boosts", "40,000"],
            ["Tools", "25,000"],
            ["Partnership outreach", "15,000"],
            ["Design", "30,000"],
            ["Analytics labour", "20,000"],
            ["Contingency", "20,000"],
        ],
        [100 * mm, 40 * mm],
    )
    h2("Unit economics worksheet (editable assumptions — not actuals)")
    table(
        [
            ["Assumption", "Example", "Formula / note"],
            ["Cost per lead (CPL)", "KES 2,500", "Media+content / enquiries"],
            ["Qualification rate", "40%", "SQL / enquiries"],
            ["Quote rate", "70%", "Quotes / SQL"],
            ["Close rate", "25%", "Clients / quotes (travel; workforce differs)"],
            ["Average booking value", "KES 180,000", "Highly variable — do not treat as forecast"],
            ["Gross margin", "18%", "Assumption only"],
            ["CAC", "—", "Total acquisition cost / new clients"],
            ["Marketing ROI", "—", "(Contribution − marketing) / marketing"],
        ],
        [45 * mm, 35 * mm, 85 * mm],
    )

    # 23 KPI
    h1("23. KPI Dashboard and Measurement")
    b("Leading: service page views, search submits, quote starts/completes, WA clicks, phone clicks.")
    b("Commercial: qualified leads, quotes issued, bookings/contracts, attributable revenue.")
    b("Baseline first 30 days after GA4 live. Do not equate WA clicks with sales.")

    # 24 risks
    h1("24. Risks and Mitigation")
    table(
        [
            ["Risk", "Mitigation"],
            ["Partner overclaim (e.g. RCL)", "Onboarding-only language until contract live"],
            ["Fake-job perception", "Candidate disclaimers; no employment promises"],
            ["Catalogue confusion", "Inventory notices; quote-not-booking copy"],
            ["Unmeasured paid spend", "Analytics before scaling"],
            ["Slow WA response", "Ownership + SLA + saved replies"],
            ["Licence non-display", "Obtain and publish approved certificates only"],
        ],
        [55 * mm, 110 * mm],
    )

    # 25 decisions
    h1("25. Five Most Important Management Decisions")
    b("1. Authorise deployment of local conversion fixes to production?")
    b("2. Primary 90-day revenue bet: safari/packages, cruises, or workforce employers?")
    b("3. Select Lean / Moderate / Aggressive budget envelope?")
    b("4. Approve GA4/GTM/Meta Pixel and privacy wording?")
    b("5. Supply licences, office photos and consented testimonials for publication?")
    story.append(PageBreak())

    # Extra depth sections to ensure management detail
    h1("Evidence Notes — Screenshots & Site Access")
    p(
        "This environment could not reliably capture full-page competitor screenshots for embedding. Instead, each "
        "dossier records source URL, observation date and access outcome. Recommended follow-up for directors: a "
        "browser-based screenshot appendix during the next board pack, with captions Company | URL | Date | Observation."
    )
    table(
        [
            ["Company", "URL", "Access outcome", "Date"],
            ["Go2Africa", "go2africa.com", "Content retrieved", RESEARCH_DATE],
            ["SafariBookings", "safaribookings.com", "Content retrieved", RESEARCH_DATE],
            ["Annest Kenya Safaris", "annestkenyasafaris.com", "Content retrieved", RESEARCH_DATE],
            ["LetsGo Tours", "letsgotours.com/en/home", "Empty/blocked", RESEARCH_DATE],
            ["Royal Caribbean", "royalcaribbean.com", "Content retrieved", RESEARCH_DATE],
            ["MSC Cruises", "msccruises.com", "HTTP 401", RESEARCH_DATE],
            ["MylesPort", "mylesport.co.ke", "Content retrieved", RESEARCH_DATE],
            ["Neptune Quest (live)", "neptunequest.com", "SPA loading shell to bot", RESEARCH_DATE],
        ],
        [40 * mm, 45 * mm, 40 * mm, 35 * mm],
    )

    h1("Service-Line Playbooks (Summary)")
    h2("Tourism & safari")
    p(
        "Build destination landing pages (Mara, Amboseli, coast), publish a structured enquiry (dates, travellers, "
        "budget, interests), answer via WhatsApp/email within a published SLA, and convert to itemised quote. Partner "
        "with lodges only under written terms. Use Google Search for high-intent 'Kenya safari' queries after analytics."
    )
    h2("Cruise")
    p(
        "Educate on cabin categories and embarkation cities; collect destination/date/passengers/cabin preference; "
        "confirm with suppliers before promising inventory. Keep RCL onboarding language accurate. Seasonal promotions "
        "only when supplier-backed."
    )
    h2("Corporate travel")
    p(
        "LinkedIn + proposal PDF; corporate landing page; account ownership; group flight/hotel coordination via quote. "
        "Referrals from existing business directory relationships where appropriate."
    )
    h2("Workforce employers")
    p(
        "Industry pages already exist — drive LinkedIn and outbound to hospitality/healthcare/trades employers. Show "
        "process transparency, credentials verification narrative, and compliance posture. Do not invent placement KPIs."
    )
    h2("Kenyan job seekers")
    p(
        "Publish clear eligibility, scam-prevention messaging, and 'no job guarantee' language. Collect profession, "
        "experience and preferred destination only — not passports via marketing forms."
    )
    story.append(PageBreak())

    h1("Channel Fit by Service")
    table(
        [
            ["Channel", "Safari/Tourism", "Cruise", "Workforce employers", "Candidates"],
            ["Google Search/SEO", "Primary", "Primary", "Secondary", "Secondary"],
            ["Instagram/Facebook", "Primary", "Primary", "Low", "Medium"],
            ["TikTok/Shorts", "Awareness", "Awareness", "Low", "Awareness"],
            ["LinkedIn", "Low", "Low", "Primary", "Low"],
            ["WhatsApp", "Primary conversion", "Primary conversion", "Secondary", "Primary inbound"],
            ["Email nurture", "Medium", "Medium", "Medium", "Low"],
            ["Partners/referrals", "High", "Medium", "High", "Medium"],
        ],
        [35 * mm, 30 * mm, 28 * mm, 35 * mm, 32 * mm],
    )

    h1("Sales Follow-up Cadence (Recommended)")
    table(
        [
            ["Trigger", "Action", "Owner", "Timing"],
            ["Form submit", "Auto-ack + CRM row", "System/Ops", "Immediate"],
            ["WA click without message", "Do not count as lead", "Analytics", "—"],
            ["WA message with intent", "Human reply + label", "Sales", "< 1 business hour"],
            ["+24h no quote yet", "Status update message", "Sales", "Day 1"],
            ["Quote sent", "Follow-up #1", "Sales", "+48h"],
            ["No response", "Follow-up #2 then close-lost reason", "Sales", "+5–7 days"],
            ["Won", "Ops handover + review ask", "Ops", "After service"],
        ],
        [40 * mm, 50 * mm, 30 * mm, 35 * mm],
    )
    story.append(PageBreak())

    # 26 conclusion
    h1("26. Conclusion")
    p(
        "Neptune Quest operates in growing Kenyan tourism conditions and a competitive enquiry market. The firm’s "
        "advantage is a credible multi-pillar offer spanning travel and ethical workforce solutions. Closing the gap "
        "with competitors requires trust assets, measurement, honest inventory communication and disciplined "
        "WhatsApp/sales operations — not a platform rewrite. Execute the 90-day roadmap, protect brand integrity on "
        "workforce and partnership claims, and scale only channels that produce qualified commercial outcomes."
    )

    # 27 sources
    h1("27. Sources and References")
    b("Neptune Quest brand system — branding/BRAND.md (repository).")
    b("Repository audits — docs/NEPTUNE_WEBSITE_AUDIT.md; docs/NEPTUNE_COMPETITOR_ANALYSIS.md; strategy docs (Oct 2026).")
    b("TRI — Annual Tourism Sector Performance Report 2024 — https://tri.go.ke/wp-content/uploads/2025/02/TRI-Tourism-Sector-Performance-Report-2024.pdf")
    b("Magical Kenya / Ministry press — tourism earnings 2025 release (PDF dated Apr 2026) — magicalkenya.com")
    b("Go2Africa — https://www.go2africa.com — fetched " + RESEARCH_DATE)
    b("SafariBookings — https://www.safaribookings.com — fetched " + RESEARCH_DATE)
    b("Annest Kenya Safaris — https://annestkenyasafaris.com/ — fetched " + RESEARCH_DATE)
    b("Imara Africa Safaris planner — https://imaraafricasafaris.com/ — researched " + RESEARCH_DATE)
    b("LetsGo Tours — https://letsgotours.com/en/home — empty/blocked fetch " + RESEARCH_DATE)
    b("Royal Caribbean — https://www.royalcaribbean.com — fetched " + RESEARCH_DATE)
    b("MSC Cruises — https://www.msccruises.com — HTTP 401 " + RESEARCH_DATE)
    b("MylesPort — https://mylesport.co.ke/ — fetched " + RESEARCH_DATE)
    b("Tufahakhdar — https://tufahakhdaragency.com/ — researched " + RESEARCH_DATE)
    b("Keystone Global Manpower — https://keystonemanpower.com/ — researched " + RESEARCH_DATE)
    b("Euroscot Recruitment — https://euroscotrecruitment.com/who-we-are — fetched " + RESEARCH_DATE)
    b("OTA/meta category benchmarks: Booking.com, Expedia, Viator, GetYourGuide, Klook, Skyscanner, Google Flights")
    b("YHC_DIGITAL_GROWTH_CONVERSION.pdf — sample structure only; not a Neptune Quest source.")
    story.append(Spacer(1, 8))
    story.append(Paragraph("DEPLOYMENT: NOT AUTHORIZED", styles["H2NQ"]))

    # Appendix dossiers
    story.append(PageBreak())
    h1("Appendix A — Company Dossiers")
    note("Each dossier: observation date " + RESEARCH_DATE + ". Access limitations noted. No screenshots attached (capture unavailable).")
    for c in COMPANIES:
        h2(f"{c['name']} — {c['cat']}")
        note(f"Source URL: {c['url']} | Access: {c['access']}")
        b(f"What they do: {c['does']}")
        b(f"Target customers: {c['customers']}")
        b(f"How website attracts: {c['attract']}")
        b(f"Services: {c['services']}")
        b(f"Presentation: {c['present']}")
        b(f"Enquiry/booking: {c['process']}")
        b(f"Visible marketing: {c['marketing']}")
        b(f"Social (where verifiable): {c['social']}")
        b(f"Trust techniques: {c['trust']}")
        b(f"Learn: {c['learn']}")
        b(f"Avoid: {c['avoid']}")
        b(f"Neptune differentiation: {c['diff']}")
        story.append(Spacer(1, 4))

    def footer(canvas, doc_):
        canvas.saveState()
        canvas.setFillColor(NAVY)
        canvas.rect(0, 0, A4[0], 11 * mm, fill=1, stroke=0)
        canvas.setStrokeColor(GOLD)
        canvas.setLineWidth(1.5)
        canvas.line(0, 11 * mm, A4[0], 11 * mm)
        canvas.setFillColor(GOLD)
        canvas.setFont("Helvetica", 7.5)
        canvas.drawString(16 * mm, 4 * mm, "Neptune Quest Limited — Competitor Research & Growth Strategy")
        canvas.drawRightString(A4[0] - 16 * mm, 4 * mm, f"Page {doc_.page}")
        canvas.restoreState()

    doc = SimpleDocTemplate(
        str(PDF_PATH),
        pagesize=A4,
        leftMargin=16 * mm,
        rightMargin=16 * mm,
        topMargin=14 * mm,
        bottomMargin=16 * mm,
        title="Neptune Quest Competitor Research & Growth Strategy",
        author="Neptune Quest Research Pack",
    )
    doc.build(story, onFirstPage=footer, onLaterPages=footer)
    # repo copy
    import shutil

    shutil.copy2(PDF_PATH, REPO_COPY_PDF)
    return doc.page


def set_run_font(run, name="Calibri", size=11, bold=False, color=None):
    run.font.name = name
    run._element.rPr.rFonts.set(qn("w:eastAsia"), name)
    run.font.size = Pt(size)
    run.bold = bold
    if color:
        run.font.color.rgb = color


def add_heading_nq(doc, text, level=1):
    p = doc.add_paragraph()
    run = p.add_run(text)
    if level == 1:
        set_run_font(run, "Georgia", 16, True, RGBColor(0x02, 0x11, 0x26))
    else:
        set_run_font(run, "Georgia", 12, True, RGBColor(0x1A, 0x3F, 0x73))
    p.paragraph_format.space_before = Pt(12)
    p.paragraph_format.space_after = Pt(6)
    return p


def add_body(doc, text):
    p = doc.add_paragraph()
    run = p.add_run(text)
    set_run_font(run, "Calibri", 10, False, RGBColor(0x0B, 0x12, 0x20))
    p.paragraph_format.space_after = Pt(6)
    p.alignment = WD_ALIGN_PARAGRAPH.JUSTIFY
    return p


def add_bullet(doc, text):
    p = doc.add_paragraph(style="List Bullet")
    # clear default and set run
    if p.runs:
        p.runs[0].text = text
        set_run_font(p.runs[0], "Calibri", 10)
    else:
        run = p.add_run(text)
        set_run_font(run, "Calibri", 10)
    return p


def shade_header(cell, hex_color="021126"):
    shading = OxmlElement("w:shd")
    shading.set(qn("w:fill"), hex_color)
    shading.set(qn("w:val"), "clear")
    cell._tePr = cell._tc.get_or_add_tcPr()
    cell._tc.get_or_add_tcPr().append(shading)
    for p in cell.paragraphs:
        for r in p.runs:
            r.font.color.rgb = RGBColor(255, 255, 255)
            r.bold = True


def add_table(doc, rows):
    table = doc.add_table(rows=len(rows), cols=len(rows[0]))
    table.style = "Table Grid"
    table.alignment = WD_TABLE_ALIGNMENT.CENTER
    for i, row in enumerate(rows):
        for j, val in enumerate(row):
            cell = table.rows[i].cells[j]
            cell.text = str(val)
            for p in cell.paragraphs:
                for r in p.runs:
                    set_run_font(r, "Calibri", 8, i == 0)
            if i == 0:
                shade_header(cell)
    doc.add_paragraph()


def build_docx():
    doc = Document()
    section = doc.sections[0]
    section.top_margin = Cm(1.8)
    section.bottom_margin = Cm(1.8)
    section.left_margin = Cm(1.8)
    section.right_margin = Cm(1.8)

    # Cover
    t = doc.add_paragraph()
    t.alignment = WD_ALIGN_PARAGRAPH.CENTER
    r = t.add_run("NEPTUNE QUEST LIMITED")
    set_run_font(r, "Georgia", 22, True, RGBColor(0x02, 0x11, 0x26))
    s = doc.add_paragraph()
    s.alignment = WD_ALIGN_PARAGRAPH.CENTER
    r = s.add_run("Competitor Research & Customer Acquisition Strategy")
    set_run_font(r, "Calibri", 14, True, RGBColor(0xB4, 0x85, 0x3C))
    s2 = doc.add_paragraph()
    s2.alignment = WD_ALIGN_PARAGRAPH.CENTER
    r = s2.add_run(f"Research date: {RESEARCH_DATE}  |  Westlands, Nairobi  |  neptunequest.com")
    set_run_font(r, "Calibri", 10, False, RGBColor(0x1A, 0x3F, 0x73))
    s3 = doc.add_paragraph()
    s3.alignment = WD_ALIGN_PARAGRAPH.CENTER
    r = s3.add_run("DEPLOYMENT STATUS: NOT AUTHORIZED / NOT DEPLOYED")
    set_run_font(r, "Calibri", 10, True, RGBColor(0xB4, 0x85, 0x3C))
    add_body(
        doc,
        "Confidential management research report. The YourHomeCare PDF in this folder is a formatting sample only "
        "and is not used as a source of Neptune Quest facts, competitors or recommendations.",
    )
    doc.add_page_break()

    add_heading_nq(doc, "1. Executive Summary")
    add_body(
        doc,
        "Neptune Quest Limited is a Nairobi-based premium travel and tourism business with Global Workforce Solutions. "
        "This report benchmarks 12+ competitors and recommends a practical customer acquisition system focused on "
        "qualified enquiries, quotes and contracts — not vanity metrics.",
    )
    add_heading_nq(doc, "Top five recommendations", 2)
    for x in [
        "Instrument GA4/GTM/Search Console before scaling paid media.",
        "Publish approved licences and real reviews; keep RCL language as onboarding-only until live.",
        "90-day priority: Kenya safari/packages → cruises → workforce employers.",
        "Structured safari enquiry + WhatsApp ops SLA (click ≠ lead).",
        "Choose Lean or Moderate budget; unlock Aggressive only after qualified CPL proof.",
    ]:
        add_bullet(doc, x)

    add_heading_nq(doc, "2. Introduction to Neptune Quest")
    add_table(
        doc,
        [
            ["Attribute", "Detail"],
            ["Brand", "Neptune Quest — Sail Beyond Horizons"],
            ["Location", "Westlands, Nairobi, Kenya"],
            ["Directors", "Michalis Georgiou; Mercy Simiyu"],
            ["Contact", "+254 736 850 671 / WhatsApp / sales email"],
            ["Pillars", "Tourism, cruises, flights, student, business, workforce, arrival"],
        ],
    )

    add_heading_nq(doc, "3. Research Methodology")
    add_bullet(doc, f"Public website research and repository audit ({RESEARCH_DATE}).")
    add_bullet(doc, "TRI 2024 tourism report and Magical Kenya Apr 2026 press for market context.")
    add_bullet(doc, "Limitations: SPA fetch shell; LetsGo empty; MSC 401; no automated screenshots.")
    add_bullet(doc, "YHC sample used for structure/quality only.")

    add_heading_nq(doc, "4. Kenyan Travel and Tourism Landscape")
    add_body(
        doc,
        "TRI (2024 report): international arrivals 2,394,376 in 2024 vs 2,089,259 in 2023 (+14.6%); earnings "
        "Ksh 452.20bn vs 377.49bn. Magical Kenya press (2 Apr 2026): 2025 ~2.7M international and 5.2M domestic "
        "visitors; ~Ksh 0.5 trillion earnings. Neptune Quest market share is unknown and not estimated.",
    )

    add_heading_nq(doc, "5–7. Benchmarks (Travel, Cruise, Workforce)")
    add_body(
        doc,
        "OTAs train users for live prices; cruise lines own inventory; Kenya recruitment firms emphasise NEA/KAPEA "
        "claims, fee ethics and split employer/candidate journeys. Neptune should own concierge quote + ethical "
        "workforce + mobility, without fake inventory or partnership overclaims.",
    )

    add_heading_nq(doc, "8. Competitor Comparison Matrix")
    add_table(doc, [["Feature", "Neptune Quest", "Competitor pattern", "Priority"]] + MATRIX_ROWS)

    add_heading_nq(doc, "9–11. Website Assessment, Gaps, Differentiation")
    add_body(
        doc,
        "Strengths: multi-pillar IA, brand system, quote API pattern, workforce module. Local (not live by default): "
        "honesty notices, path-aware WhatsApp, trust strip, workforce form labels, RCL disclaimer. Missing: GA4, "
        "licences, verified reviews. Differentiation: travel+workforce+Scam-Shield under one Nairobi brand.",
    )
    add_table(
        doc,
        [["Problem", "Evidence", "Impact", "Fix", "Priority", "Status"]]
        + [[a, b, c, d, e, f] for a, b, c, d, e, f in GAPS],
    )

    add_heading_nq(doc, "12. Customer Segmentation")
    add_table(doc, [["Segment", "Needs", "Pain", "Landing", "CTA", "Priority"]] + [list(s) for s in SEGMENTS])

    add_heading_nq(doc, "13–18. Channel Strategies")
    add_bullet(doc, "SEO: Mara/packages/cruise/corporate/recruitment clusters + GBP.")
    add_bullet(doc, "Social: IG/FB visual; LinkedIn B2B; Shorts awareness with UTMs.")
    add_bullet(doc, "WhatsApp: path intents + ops SLA; click ≠ enquiry ≠ SQL.")
    add_bullet(doc, "Partnerships: lodges/operators/HR/universities via MOUs only.")
    add_bullet(doc, "Paid: Google Search first; scale on qualified CPL only.")

    add_heading_nq(doc, "19. Customer Acquisition Funnel")
    add_body(
        doc,
        "Awareness → Visit → Enquiry → Qualified Lead → Quotation → Follow-up → Confirmed Client → Revenue → Referral. "
        "Track with GA4, UTMs, lead-source fields and CRM statuses.",
    )

    add_heading_nq(doc, "20–21. Website Priorities & 90-Day Roadmap")
    add_bullet(doc, "Month 1: deploy-ready conversion, GBP, GA4, WA SOP, licence assets.")
    add_bullet(doc, "Month 2: SEO publish, lean ads, LinkedIn employers, partner meetings.")
    add_bullet(doc, "Month 3: scale winners, CRO, referral MOUs, commercial reporting.")

    add_heading_nq(doc, "22. Marketing Budget Scenarios (illustrative KES / 90 days)")
    add_table(
        doc,
        [
            ["Scenario", "Total", "Intent"],
            ["Lean", "~350,000", "Foundation + learning"],
            ["Moderate", "~900,000", "Balanced acquisition"],
            ["Aggressive", "~2,200,000", "Scale proven channels"],
        ],
    )
    add_body(doc, "Unit economics (CPL, qualification, close, AOV, margin, CAC, ROI) are editable assumptions — not Neptune actuals.")

    add_heading_nq(doc, "23–25. KPIs, Risks, Management Decisions")
    add_bullet(doc, "KPIs: enquiries, SQL, quotes, bookings/contracts, revenue — not WA clicks alone.")
    add_bullet(doc, "Risks: overclaim, fake jobs, catalogue confusion, unmeasured spend, slow WA.")
    add_bullet(doc, "Decisions: deploy? primary segment? budget? analytics? trust assets?")

    add_heading_nq(doc, "Service-Line Playbooks & Channel Fit")
    add_body(
        doc,
        "Tourism: destination landings + structured enquiry + WA SLA. Cruise: cabin education + supplier-confirmed quotes; "
        "RCL onboarding language only. Corporate: LinkedIn + proposals. Employers: industry pages + compliance narrative. "
        "Candidates: scam-prevention and no job guarantees; no passport collection on marketing forms.",
    )
    add_table(
        doc,
        [
            ["Channel", "Safari", "Cruise", "Employers", "Candidates"],
            ["Google/SEO", "Primary", "Primary", "Secondary", "Secondary"],
            ["IG/FB", "Primary", "Primary", "Low", "Medium"],
            ["LinkedIn", "Low", "Low", "Primary", "Low"],
            ["WhatsApp", "Primary", "Primary", "Secondary", "Primary inbound"],
        ],
    )
    add_heading_nq(doc, "Sales Follow-up Cadence")
    add_table(
        doc,
        [
            ["Trigger", "Action", "Timing"],
            ["Form submit", "Auto-ack + CRM", "Immediate"],
            ["WA click only", "Not a lead", "—"],
            ["WA message", "Human reply", "<1 business hour"],
            ["Quote sent", "Follow-up", "+48h"],
            ["No response", "Close-lost reason", "+5–7 days"],
        ],
    )

    add_heading_nq(doc, "26. Conclusion")
    add_body(
        doc,
        "Neptune Quest can compete as a trusted Nairobi concierge for Kenya journeys, Mediterranean cruises and ethical "
        "workforce solutions. Close trust and measurement gaps, execute the 90-day plan, and scale only proven channels.",
    )

    add_heading_nq(doc, "27. Sources and References")
    for s in [
        "TRI Tourism Sector Performance Report 2024 (tri.go.ke PDF)",
        "Magical Kenya / Ministry press — Apr 2026 tourism earnings (magicalkenya.com PDF)",
        "Repository brand + audit docs (Oct 2026)",
        "Competitor URLs listed in Appendix / PDF with observation dates",
        "YHC sample PDF — structure only",
    ]:
        add_bullet(doc, s)

    add_heading_nq(doc, "Appendix A — Company Dossiers")
    for c in COMPANIES:
        add_heading_nq(doc, f"{c['name']} ({c['cat']})", 2)
        add_body(doc, f"URL: {c['url']} | Access: {c['access']} | Observed: {RESEARCH_DATE}")
        add_bullet(doc, f"Does: {c['does']}")
        add_bullet(doc, f"Customers: {c['customers']}")
        add_bullet(doc, f"Attracts via: {c['attract']}")
        add_bullet(doc, f"Services: {c['services']}")
        add_bullet(doc, f"Presentation: {c['present']}")
        add_bullet(doc, f"Process: {c['process']}")
        add_bullet(doc, f"Marketing: {c['marketing']}")
        add_bullet(doc, f"Social: {c['social']}")
        add_bullet(doc, f"Trust: {c['trust']}")
        add_bullet(doc, f"Learn: {c['learn']}")
        add_bullet(doc, f"Avoid: {c['avoid']}")
        add_bullet(doc, f"Differentiate: {c['diff']}")

    footer = doc.add_paragraph()
    r = footer.add_run("DEPLOYMENT: NOT AUTHORIZED")
    set_run_font(r, "Calibri", 11, True, RGBColor(0xB4, 0x85, 0x3C))

    doc.save(DOCX_PATH)
    import shutil

    shutil.copy2(DOCX_PATH, REPO_COPY_DOCX)


def main():
    pages = build_pdf()
    build_docx()
    # reportlab SimpleDocTemplate doesn't expose final page easily after build in all versions
    # Re-open with pypdf for page count
    from pypdf import PdfReader

    pages = len(PdfReader(str(PDF_PATH)).pages)
    assert PDF_PATH.exists() and DOCX_PATH.exists()
    print("PDF", PDF_PATH, PDF_PATH.stat().st_size, "pages", pages)
    print("DOCX", DOCX_PATH, DOCX_PATH.stat().st_size)
    print("REPO_PDF", REPO_COPY_PDF.exists())
    print("REPO_DOCX", REPO_COPY_DOCX.exists())


if __name__ == "__main__":
    main()
