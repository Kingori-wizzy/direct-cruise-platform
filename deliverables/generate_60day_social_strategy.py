# -*- coding: utf-8 -*-
"""Neptune Quest — Social Media & 60-Day Client Acquisition Strategy (PDF+DOCX)."""
from pathlib import Path
from reportlab.lib.pagesizes import A4
from reportlab.lib.styles import getSampleStyleSheet, ParagraphStyle
from reportlab.lib.colors import HexColor, white, black
from reportlab.lib.units import mm
from reportlab.platypus import SimpleDocTemplate, Paragraph, Spacer, Table, TableStyle, PageBreak, HRFlowable
from reportlab.lib.enums import TA_CENTER, TA_JUSTIFY, TA_LEFT
from pypdf import PdfReader
from docx import Document
from docx.shared import Pt, Cm, RGBColor
from docx.enum.text import WD_ALIGN_PARAGRAPH
from docx.enum.table import WD_TABLE_ALIGNMENT
from docx.oxml.ns import qn
from docx.oxml import OxmlElement
import shutil

OUT = Path(r"C:\Users\USER\OneDrive\Desktop\shishivideo\neptune")
OUT.mkdir(parents=True, exist_ok=True)
PDF = OUT / "NEPTUNE_QUEST_SOCIAL_MEDIA_AND_60_DAY_CLIENT_ACQUISITION_STRATEGY.pdf"
DOCX = OUT / "NEPTUNE_QUEST_SOCIAL_MEDIA_AND_60_DAY_CLIENT_ACQUISITION_STRATEGY.docx"
REPO = Path(__file__).resolve().parent
NAVY = HexColor("#021126")
GOLD = HexColor("#B4853C")
ROYAL = HexColor("#1A3F73")
MUTED = HexColor("#5C6B7A")
OFF = HexColor("#F5F7FA")
DATE = "13 October 2026"
WA = "+254 736 850 671"
EMAIL = "neptune.quest.marketing.sales@gmail.com"
SITE = "neptunequest.com"

SCENARIOS = {
    "A Lean": {"total": 30000, "meta": 20000, "google": 10000, "li": 0, "tiktok": 0, "note": "1–2 geos; Meta+Google only"},
    "B Starter": {"total": 60000, "meta": 35000, "google": 25000, "li": 0, "tiktok": 0, "note": "Recommended minimum meaningful test"},
    "C Growth": {"total": 120000, "meta": 55000, "google": 45000, "li": 20000, "tiktok": 0, "note": "Add LinkedIn employer test"},
    "D Expansion": {"total": 300000, "meta": 120000, "google": 100000, "li": 60000, "tiktok": 20000, "note": "Only after Day-30 proof"},
}

CAMPAIGNS = [
    {
        "name": "Discover Magical Kenya",
        "obj": "Awareness + safari/tourism enquiries",
        "aud": "UK/US/DE/NL leisure 28–55, interest: wildlife travel",
        "geo": "UK, US, DE, NL",
        "plat": "Meta (FB/IG)",
        "fmt": "Reel / carousel / video",
        "creative": "Kenya wildlife + coast montage; navy/gold end card with Sail Beyond Horizons",
        "headline": "Discover Kenya with a Nairobi concierge",
        "copy": "Safari mornings. Coast evenings. Planned by Neptune Quest advisors in Westlands — quote-led, not fake instant booking.",
        "cta": "Request safari quote",
        "lp": "/tourism",
        "daily": "Scenario B ≈ KES 400–600 Meta",
        "dur": "Days 8–45",
        "kpi": "Outbound clicks + WA/form starts",
        "success": "≥10 tourism enquiries in learning window (hypothesis)",
        "flag": "Ops capacity for quotes",
    },
    {
        "name": "Your Maasai Mara Adventure Starts Here",
        "obj": "Safari itinerary enquiries",
        "aud": "High-intent safari planners",
        "geo": "UK, US",
        "plat": "Google Search + Meta",
        "fmt": "RSA + carousel",
        "creative": "Mara wildlife stills; sitelinks to FAQ/quote",
        "headline": "Plan your Maasai Mara safari",
        "copy": "Share dates and travellers — Nairobi advisors return a clear itinerary quote in 24–48 hours.",
        "cta": "Get itinerary quote",
        "lp": "/tourism/kenya/safaris",
        "daily": "Google ≈ KES 350–500 + Meta support",
        "dur": "Days 9–60",
        "kpi": "Qualified safari SQLs",
        "success": "SQL rate ≥40% of enquiries (assumption to test)",
        "flag": "Landing exists",
    },
    {
        "name": "Kenya Beyond the Safari",
        "obj": "Beach/culture package enquiries",
        "aud": "Intl + diaspora holiday planners",
        "geo": "UK, US, KE diaspora geos",
        "plat": "Meta",
        "fmt": "Carousel",
        "creative": "Diani/coast + cultural moments",
        "headline": "Kenya holidays beyond the Mara",
        "copy": "Combine wildlife with coastline and culture — one quote from Neptune Quest.",
        "cta": "Request package quote",
        "lp": "/tourism/packages",
        "daily": "From Meta pool",
        "dur": "Days 15–50",
        "kpi": "Package enquiries",
        "success": "Secondary offer after Mara creatives prove",
        "flag": "Landing exists",
    },
    {
        "name": "Your First Cruise Holiday",
        "obj": "Cruise education + enquiry",
        "aud": "KE + UK first-cruise considerers",
        "geo": "Kenya, UK",
        "plat": "Meta + YouTube Shorts",
        "fmt": "Video + carousel",
        "creative": "Cabin types explainer; embarkation cities",
        "headline": "Mediterranean cruise, planned from Nairobi",
        "copy": "Cabin clarity before you commit. Ask Neptune Quest for a cruise consultation — supplier-confirmed options only.",
        "cta": "Cruise consultation",
        "lp": "/cruises",
        "daily": "Light Meta + organic Shorts",
        "dur": "Days 12–60",
        "kpi": "Cruise page enquiries",
        "success": "Enquiries with month + pax stated",
        "flag": "Supplier confirm before named deals",
    },
    {
        "name": "Travel Made Personal",
        "obj": "Brand trust / remarketing",
        "aud": "Site visitors + engagers 7–30d",
        "geo": "Retargeting geos only",
        "plat": "Meta remarketing",
        "fmt": "Video",
        "creative": "Team/office/process; honesty on quoting",
        "headline": "Quote-led travel, not fake instant booking",
        "copy": "Meet the Nairobi desk that builds your itinerary. Talk to an advisor on WhatsApp.",
        "cta": "Talk to an advisor",
        "lp": "/request-quote",
        "daily": "20–30% of Meta",
        "dur": "Days 15–60",
        "kpi": "WA/form starts from warm traffic",
        "success": "Higher CVR than cold ads",
        "flag": "Needs Pixel or list — privacy approval",
    },
    {
        "name": "Corporate Travel Without the Hassle",
        "obj": "B2B travel proposals",
        "aud": "KE corporates, NGOs, event planners",
        "geo": "Kenya (+ regional as needed)",
        "plat": "LinkedIn organic + Meta",
        "fmt": "Single image + lead/DM",
        "creative": "Calm group-travel visual",
        "headline": "Group flights & stays, coordinated",
        "copy": "Conference and team travel planned from Westlands. Request a corporate proposal.",
        "cta": "Corporate proposal",
        "lp": "/business",
        "daily": "Organic first; boost if replies",
        "dur": "Days 10–60",
        "kpi": "Meetings / proposals",
        "success": "≥3 proposal conversations in 60d (hypothesis)",
        "flag": "Named account owner needed",
    },
    {
        "name": "Kenya's Talent, Global Opportunities",
        "obj": "Employer recruitment SQLs",
        "aud": "EU hospitality/healthcare HR",
        "geo": "Germany, UK, Cyprus/EU corridors",
        "plat": "LinkedIn",
        "fmt": "Sponsored content",
        "creative": "Professional talent + process diagram",
        "headline": "Ethical recruitment from Kenya",
        "copy": "Screened Kenyan talent for verified employers. Transparent process — no placement guarantees. Book a consultation.",
        "cta": "Employer consultation",
        "lp": "/workforce",
        "daily": "Scenario C+ only ≈ KES 300–1,000",
        "dur": "Days 22–60 if C+",
        "kpi": "Employer SQLs",
        "success": "Qualified employer conversations",
        "flag": "SEPARATE from travel ads; compliance review",
    },
    {
        "name": "Meet Neptune Quest",
        "obj": "Awareness / trust",
        "aud": "Warm + local + followers",
        "geo": "Organic always-on",
        "plat": "IG/FB/GBP",
        "fmt": "Reel + Stories + GBP",
        "creative": "Founders, office, Westlands desk",
        "headline": "Sail Beyond Horizons — Nairobi",
        "copy": "Directors and advisors you can message. Real office. Real WhatsApp: " + WA,
        "cta": "Follow / WhatsApp",
        "lp": "/about",
        "daily": "Organic",
        "dur": "Days 1–60",
        "kpi": "Profile visits, follows",
        "success": "Steady local trust signals",
        "flag": "Needs real office photos",
    },
    {
        "name": "Safari Quote in 48 Hours",
        "obj": "Direct-response search",
        "aud": "Keyword intent",
        "geo": "UK, US",
        "plat": "Google Search",
        "fmt": "RSA + sitelinks",
        "creative": "Text ads; sitelink FAQ",
        "headline": "Kenya safari quote guidance in 24–48h",
        "copy": "Neptune Quest — Westlands, Nairobi. Request a quote. Not an instant OTA checkout.",
        "cta": "Request quote",
        "lp": "/tourism/kenya/safaris",
        "daily": "From Google pool",
        "dur": "Days 9–60",
        "kpi": "Form completes",
        "success": "Staffed SLA must hold",
        "flag": "SLA must be staffed",
    },
    {
        "name": "Cruise Cabin Clarity",
        "obj": "Education → enquiry",
        "aud": "Cruise considerers",
        "geo": "KE, UK",
        "plat": "YouTube Shorts + Meta",
        "fmt": "Short video",
        "creative": "Interior vs ocean view vs balcony",
        "headline": "Choose the right cabin with an advisor",
        "copy": "Confused by cabin codes? We explain options before you enquire.",
        "cta": "Ask about cabins",
        "lp": "/cruises",
        "daily": "Organic + light boost",
        "dur": "Days 12–55",
        "kpi": "Views + cruise enquiries",
        "success": "Education content that drives WA",
        "flag": "No fabricated prices",
    },
    {
        "name": "Student Arrival Safety",
        "obj": "Student logistics enquiries",
        "aud": "Admitted students + KE families",
        "geo": "Kenya + destination hubs as relevant",
        "plat": "Meta",
        "fmt": "Carousel",
        "creative": "Arrival protection messaging",
        "headline": "Already admitted? We handle travel logistics",
        "copy": "Flights, transfers, arrival support for admitted students — not admissions or visa guarantees.",
        "cta": "Student quote",
        "lp": "/student",
        "daily": "Secondary Meta",
        "dur": "Days 20–60",
        "kpi": "Student enquiries",
        "success": "Clear non-admissions framing",
        "flag": "Not admissions; honest claims only",
    },
    {
        "name": "Employer Hospitality Hiring",
        "obj": "Workforce niche SQLs",
        "aud": "EU hotels / cruise HR",
        "geo": "DE, CY, UK",
        "plat": "LinkedIn",
        "fmt": "Document / carousel",
        "creative": "Hospitality roles process one-pager",
        "headline": "Screened Kenyan hospitality talent",
        "copy": "Shortlist discussions for verified employers. Ethical process. Cyprus corridor experience referenced only where accurate.",
        "cta": "Request shortlist discussion",
        "lp": "/workforce/industries/hospitality",
        "daily": "Scenario C+",
        "dur": "Days 25–60",
        "kpi": "Employer enquiries",
        "success": "Process calls booked",
        "flag": "No guaranteed placements/visas",
    },
]


def styles_pdf():
    s = getSampleStyleSheet()
    s.add(ParagraphStyle("CT", fontName="Times-Bold", fontSize=18, leading=22, textColor=white, alignment=TA_CENTER, spaceAfter=6))
    s.add(ParagraphStyle("CS", fontName="Helvetica", fontSize=10, leading=13, textColor=GOLD, alignment=TA_CENTER, spaceAfter=4))
    s.add(ParagraphStyle("H1", fontName="Times-Bold", fontSize=13, leading=16, textColor=NAVY, spaceBefore=10, spaceAfter=5))
    s.add(ParagraphStyle("H2", fontName="Times-Bold", fontSize=10.5, leading=13, textColor=ROYAL, spaceBefore=7, spaceAfter=3))
    s.add(ParagraphStyle("B", fontName="Helvetica", fontSize=9, leading=11.5, textColor=black, alignment=TA_JUSTIFY, spaceAfter=5))
    s.add(ParagraphStyle("L", fontName="Helvetica", fontSize=8.8, leading=11, textColor=black, leftIndent=6, spaceAfter=2.5))
    s.add(ParagraphStyle("SM", fontName="Helvetica", fontSize=7, leading=9, textColor=MUTED, spaceAfter=2))
    s.add(ParagraphStyle("C", fontName="Helvetica", fontSize=6.5, leading=8.2, textColor=black))
    s.add(ParagraphStyle("CH", fontName="Helvetica-Bold", fontSize=6.5, leading=8.2, textColor=white))
    return s


def build_pdf():
    st = styles_pdf()
    story = []

    def h1(t):
        story.append(Paragraph(t, st["H1"]))
        story.append(HRFlowable(width="100%", thickness=1, color=GOLD, spaceAfter=5))

    def h2(t):
        story.append(Paragraph(t, st["H2"]))

    def p(t):
        story.append(Paragraph(t, st["B"]))

    def b(t):
        story.append(Paragraph("• " + t, st["L"]))

    def note(t):
        story.append(Paragraph(t, st["SM"]))

    def table(data, widths):
        rows = []
        for i, row in enumerate(data):
            sty = st["CH"] if i == 0 else st["C"]
            rows.append([Paragraph(str(c).replace("\n", "<br/>"), sty) for c in row])
        t = Table(rows, colWidths=widths, repeatRows=1)
        cmds = [
            ("BACKGROUND", (0, 0), (-1, 0), NAVY),
            ("GRID", (0, 0), (-1, -1), 0.3, HexColor("#CCD5E0")),
            ("VALIGN", (0, 0), (-1, -1), "TOP"),
            ("LEFTPADDING", (0, 0), (-1, -1), 2),
            ("RIGHTPADDING", (0, 0), (-1, -1), 2),
            ("TOPPADDING", (0, 0), (-1, -1), 2),
            ("BOTTOMPADDING", (0, 0), (-1, -1), 2),
        ]
        for r in range(1, len(rows)):
            if r % 2 == 0:
                cmds.append(("BACKGROUND", (0, r), (-1, r), OFF))
        t.setStyle(TableStyle(cmds))
        story.append(t)
        story.append(Spacer(1, 5))

    def plat_table(name, rows):
        h2(name)
        table(
            [["Audience", "Objective", "Content", "Frequency", "CTA", "Budget", "KPI", "Priority"]] + rows,
            [20 * mm, 20 * mm, 22 * mm, 18 * mm, 18 * mm, 18 * mm, 20 * mm, 16 * mm],
        )

    # —— Cover ——
    cover = Table(
        [
            [Paragraph("NEPTUNE QUEST LIMITED", st["CT"])],
            [Paragraph("Social Media, Digital Advertising &amp; 60-Day Customer Acquisition Strategy", st["CS"])],
            [Paragraph("Practical Execution Guide | Organic + Paid | Tourism &amp; Workforce Separated", st["CS"])],
            [Spacer(1, 4)],
            [Paragraph(f"Prepared {DATE} · Westlands, Nairobi · {SITE}", st["CS"])],
            [Paragraph(f"WhatsApp {WA} · {EMAIL}", st["CS"])],
            [Paragraph("NO ADS ACTIVATED · NO DEPLOY · NO GITHUB PUSH", st["CS"])],
        ],
        colWidths=[170 * mm],
    )
    cover.setStyle(
        TableStyle(
            [
                ("BACKGROUND", (0, 0), (-1, -1), NAVY),
                ("BOX", (0, 0), (-1, -1), 2, GOLD),
                ("TOPPADDING", (0, 0), (-1, -1), 7),
                ("BOTTOMPADDING", (0, 0), (-1, -1), 7),
                ("LEFTPADDING", (0, 0), (-1, -1), 8),
            ]
        )
    )
    story += [Spacer(1, 18 * mm), cover, Spacer(1, 8 * mm)]
    p(
        "This is a practical marketing execution guide for Neptune Quest Limited. It builds on the separate Competitor Research "
        "&amp; Growth Strategy pack but does not duplicate competitor matrices. It distinguishes verified advertising-platform rules, "
        "management recommendations, and modelling assumptions. It does <b>not</b> guarantee clients or revenue within 60 days. "
        "The YourHomeCare sample PDF is a formatting/methodology reference only — no healthcare content is reused."
    )
    p(
        "Directors: Michalis Georgiou &amp; Mercy Simiyu. Brand: Sail Beyond Horizons. Positioning: quote-led travel concierge "
        "(safaris, packages, cruises, flights, student logistics, corporate) plus ethical workforce recruitment for verified employers — "
        "advertised in separate campaigns."
    )
    story.append(PageBreak())

    # —— Contents ——
    h1("Contents")
    for t in [
        "1 Executive Summary",
        "2 Marketing Objectives",
        "3 Target International Markets",
        "4 Ideal Customer Profiles",
        "5 Social Platform Comparison",
        "6 Platform Prioritization",
        "7 Global Brand Awareness Strategy",
        "8 Organic Content Strategy",
        "9 Facebook Strategy",
        "10 Instagram Strategy",
        "11 TikTok &amp; YouTube Strategy",
        "12 LinkedIn B2B Strategy",
        "13 Google Search &amp; Google Business Profile",
        "14 WhatsApp Business Conversion Desk",
        "15 Affordable Paid Advertising",
        "16 Advertising Budget Scenarios A–D",
        "17 Campaign Concepts (12)",
        "18 Content Production Workflow",
        "19 Content Banks",
        "20 Landing Pages &amp; Conversion",
        "21 Lead Management &amp; Scripts",
        "22 Influencer &amp; Partnership Strategy",
        "23 Analytics, KPIs &amp; Weekly Review",
        "24 60-Day Execution Roadmap",
        "25 Risks, Legal &amp; Brand Safety",
        "26 Management Decisions Required",
        "27 Final Recommendations",
        "28 Sources &amp; References",
        "Appendix A — Full 60-Day Content Calendar",
        "Appendix B — Message Scripts",
    ]:
        b(t)
    story.append(PageBreak())

    # —— 1 ——
    h1("1. Executive Summary")
    p(
        "Neptune Quest needs a focused 45–60 day acquisition sprint that introduces the brand to relevant international audiences, "
        "generates qualified travel and workforce enquiries, converts follow-ups into quotes and (where possible) bookings or contracts, "
        "and leaves behind a repeatable digital system. This is a measurable sprint with hypotheses, budgets and decision gates — not a revenue promise."
    )
    h2("Recommended focus (60 days)")
    b("Tourism primary markets: United Kingdom, United States, Germany, Netherlands (safari/holiday intent).")
    b("Cruise: Kenya + UK/diaspora first-time cruise considerers; supplier-confirmed offers only.")
    b("Workforce employers: Germany, Cyprus/EU hospitality corridors, UK hospitality — separate campaigns from travel forever.")
    b("Primary channels: WhatsApp (conversion), Meta FB/IG (awareness + leads), Google Search (intent), GBP (local trust), LinkedIn (B2B).")
    b("Starting ad media: Scenario B — KES 60,000 / 60 days (production, tools, VAT/FX separate). Scenario A only if creative + tracking + SLA are already live.")
    h2("Leading vs lagging indicators")
    b("Leading: reach, CTR, LP visits, enquiries, qualified leads (SQLs), quotes issued, WA response time.")
    b("Lagging: bookings, signed employer contracts, attributable revenue, CAC, ROAS (only when attribution is real).")
    h2("Top five acquisition actions (Days 1–14)")
    b("1) Verify Meta Business, Google Ads, GBP, WhatsApp Business, GA4/events — zero paid spend until enquiry routing works.")
    b("2) Point ads to /tourism/kenya/safaris, /tourism/packages, /cruises, /workforce, /business — not only the homepage.")
    b("3) Launch 2 Meta + 1 Google tests (UK/US safari) with ≥3 creative variants each.")
    b("4) Publish daily organic IG/FB; 3×/week LinkedIn employer/corporate education (no mixed creatives).")
    b("5) Staff WA/email SLA (&lt;1 business hour, 08:00–18:00 EAT) with 24h/72h quote follow-ups.")
    note(f"Contacts for operators: WhatsApp {WA} · {EMAIL} · {SITE}")

    # —— 2 ——
    h1("2. Neptune Quest Marketing Objectives (45–60 days)")
    table(
        [
            ["#", "Objective", "Leading indicator", "Commercial result"],
            ["1", "Introduce brand internationally", "Reach, profile visits, video views", "Aided awareness (qual.)"],
            ["2", "Increase service awareness", "Content saves, site depth", "Return visits"],
            ["3", "Tourism / safari enquiries", "Form/WA safari messages", "Quotes → bookings"],
            ["4", "Cruise holiday enquiries", "Cruise page enquiries", "Quotes → bookings"],
            ["5", "Corporate travel customers", "LinkedIn/WA corporate chats", "Proposals"],
            ["6", "Intl employers (Kenyan talent)", "Employer form SQLs", "Recruitment contracts"],
            ["7", "Build credibility", "Reviews, office content, GBP", "Trust → higher CVR"],
            ["8", "Convert to paying outcomes", "Quote follow-up completion", "Bookings/contracts"],
            ["9", "Repeatable system", "UTM+CRM weekly discipline", "Playbook for next 60d"],
        ],
        [10 * mm, 48 * mm, 55 * mm, 48 * mm],
    )
    p(
        "Hypothesis (testable, not guaranteed): Concentrated UK/US/DE safari creatives + honest quote CTAs + staffed WhatsApp will produce "
        "measurable qualified enquiries within 60 days. If lead quality or SLA fails, pause spend before scaling."
    )

    # —— 3 ——
    h1("3. Target International Markets")
    p(
        f"Findings dated {DATE}. Shortlists use tourism source-market demand (Kenya inbound interest historically strong from USA, UK and Europe — "
        "see TRI/tourism board reporting referenced in the competitor pack), English/major EU language accessibility, Meta/Google reach, "
        "payment/booking feasibility for a Nairobi quote desk, and Neptune operational readiness (tourism live; workforce ethical recruitment with "
        "Cyprus corridor experience stated; Royal Caribbean Group onboarding in progress — do not overclaim in ads)."
    )
    table(
        [
            ["Market", "Demand / intent", "Ad cost expect.", "Trust needs", "Ops ready?", "60d role"],
            ["United Kingdom", "High safari + English", "Med–high CPC", "Reviews, real office", "Yes tourism", "Tourism primary"],
            ["United States", "High Kenya source mkt", "Higher CPC", "Clarity vs OTAs", "Yes tourism", "Tourism primary"],
            ["Germany", "EU leisure + employers", "Med–high", "DE language later", "Tourism+WF", "Tourism + employer"],
            ["Netherlands", "EU English leisure", "Medium", "Process honesty", "Yes tourism", "Tourism secondary"],
            ["Kenya", "Domestic/outbound/cruise ed.", "Lower", "Local proof", "Yes", "Always-on organic"],
            ["UAE", "Stopover/luxury later", "Higher", "Premium proof", "Partial", "Hold"],
            ["Canada / Australia", "Opportunity later", "High", "Time-zone ops", "Partial", "Hold"],
            ["France / South Africa", "Selective later", "Varies", "Language/local", "Partial", "Hold"],
            ["Cyprus / EU hotels", "Employer corridor", "LI expensive", "Compliance", "WF process", "Employer (LI)"],
        ],
        [28 * mm, 32 * mm, 26 * mm, 28 * mm, 24 * mm, 28 * mm],
    )
    h2("Recommended initial shortlists")
    b("Tourism ads: UK, US, Germany (± Netherlands). Max 2–3 geos per ad set on Scenarios A–B.")
    b("Cruise: Kenya + UK first; expand only after creative proof.")
    b("Workforce employers: Germany, UK, Cyprus/EU hospitality — LinkedIn from Scenario C only.")
    b("Do not spray budget worldwide. Do not combine recruitment ads with safari promotions.")
    h2("Evaluation criteria applied")
    table(
        [
            ["Criterion", "How we judged", "Implication for 60d"],
            ["Customer demand", "Kenya safari source markets + cruise interest", "UK/US/DE first"],
            ["Purchasing intent", "Search + planning window 3–9 months", "Google + Meta together"],
            ["Audience accessibility", "Meta/Google reach; English first", "DE creatives English initially"],
            ["Language", "EN primary; DE later if budget", "Avoid FR/AR creatives early"],
            ["Ad cost expectations", "US/UK higher CPC than KE", "Fewer geos on lean budgets"],
            ["Competition", "OTAs dominate generic keywords", "Differentiate on concierge/quote"],
            ["Trust requirements", "Office, directors, WA, reviews", "GBP + Meet Neptune content"],
            ["Payment / booking", "Quote-led; cards/M-Pesa locally as ops allow", "No fake checkout ads"],
            ["Operational readiness", "Tourism desk live; WF compliance-sensitive", "Separate WF campaigns"],
            ["Legal / regulatory", "DPA; recruitment claims; supplier truth", "Compliance flags on ads"],
        ],
        [40 * mm, 65 * mm, 55 * mm],
    )
    story.append(PageBreak())

    # —— 4 ——
    h1("4. Ideal Customer Profiles")
    table(
        [
            ["ICP", "Need", "Trigger", "Primary channel", "Offer", "Disqualify if"],
            ["Intl safari planner", "Kenya wildlife trip", "3–9 month window", "Google / Meta", "Itinerary quote", "No dates / tire-kickers only"],
            ["Couple/family holiday", "Package clarity", "School holidays", "Meta", "Package quote", "Unrealistic same-week luxury"],
            ["First cruise traveller", "Cabin education", "Bucket list", "Meta / YT", "Cruise consult", "Demands instant ticket"],
            ["KE corporate admin", "Group travel", "Conference/event", "LinkedIn / WA", "Proposal", "No headcount/dates"],
            ["EU hotel / cruise HR", "Staff shortage", "Season peaks", "LinkedIn", "Employer consult", "Requests guaranteed visas"],
            ["Admitted student family", "Safe logistics", "Admission done", "Meta / WA", "Student quote", "Seeking admissions"],
        ],
        [28 * mm, 28 * mm, 28 * mm, 26 * mm, 26 * mm, 32 * mm],
    )

    # —— 5–6 ——
    h1("5–6. Platform Comparison &amp; Prioritization")
    table(
        [
            ["Platform", "Best for", "60d priority", "Role", "Spend role"],
            ["WhatsApp Business", "All conversion &amp; follow-up", "P0", "Conversion desk", "Ops time (not media)"],
            ["Meta (Facebook/IG)", "Tourism awareness + leads", "P0", "Primary paid + organic", "Largest media share A–D"],
            ["Google Search", "High-intent safari/cruise", "P0", "Primary paid search", "Second media share"],
            ["Google Business Profile", "Nairobi local trust/SEO", "P0", "Trust / discovery", "Organic"],
            ["Instagram organic", "Visual brand", "P0", "Always-on content", "Production time"],
            ["LinkedIn", "Employers + corporate", "P1", "B2B separate", "From Scenario C"],
            ["YouTube Shorts", "Education safari/cruise", "P1", "Awareness / SEO video", "Organic first"],
            ["TikTok", "Discovery / younger travellers", "P2", "Organic first", "Paid only Scenario D"],
            ["Email", "Quote nurture", "P1", "Follow-up", "Ops"],
        ],
        [36 * mm, 40 * mm, 22 * mm, 35 * mm, 35 * mm],
    )
    h2("Tourism customer acquisition stack")
    b("Acquire: Google Search + Meta cold. Warm: Meta remarketing + IG Stories. Convert: WhatsApp + quote form. Trust: GBP + office content.")
    h2("Workforce employer stack (separate)")
    b("Acquire: LinkedIn organic outreach + LinkedIn Ads (C+). Convert: employer form + email/call. Never use safari creatives or tourism pixels for recruitment claims.")
    p("Why not equal spend: LinkedIn CPL is typically high; TikTok learning needs creative volume; lean KES budgets die if split across 6 platforms and 8 countries.")

    # —— 7–8 ——
    h1("7. Global Brand Awareness Strategy")
    p(
        "Use consistent deep navy (#021126), royal blue (#1A3F73), gold (#B4853C), Sail Beyond Horizons, and Westlands credibility. "
        "Weekly founder/office clips beat stock-only feeds. Never present licensed stock as Neptune’s own guest experiences. "
        "Homepage is multi-pillar; paid ads must deep-link to service pages. Message hierarchy: brand → one offer → one CTA."
    )
    b("Awareness content: Meet the directors, office tour, how quoting works, Scam-Shield / honesty messaging.")
    b("Consideration: destination education, cabin explainers, itinerary frameworks.")
    b("Conversion: clear quote CTAs, WA deep links with path intent, FAQ on timing/pricing honesty.")

    h1("8. Organic Content Strategy")
    p(
        "Pillars: (1) Destination discovery (2) Safari &amp; holiday experiences (3) Cruise education (4) Travel tips "
        "(5) Behind-the-scenes (6) Customer education (7) Verified experiences only with consent (8) Corporate travel "
        "(9) Workforce employer education (10) Promotions &amp; enquiries."
    )
    b("Small-team cadence: 5 Reels/week (or 1/day if capacity); 4 carousels/week; Stories 5×/week; LinkedIn 3×/week; GBP 5×/week; Shorts 3×/week.")
    b("Atomize one shoot: Reel → carousel frames → LinkedIn lesson → GBP post → Shorts crop → WA status — rewrite captions per platform; do not clone identical posts.")
    b("Batch: Monday shoot, Tuesday edit, Wednesday–Sunday schedule, Friday analytics + creative kill list.")
    story.append(PageBreak())

    # —— Platforms 9–14 ——
    h1("9. Facebook Strategy")
    p(
        "Segments: international safari/holiday planners 28–55; Kenya domestic outbound; warm site engagers; (separately) local corporate — not mixed with employer recruitment ads. "
        "Post types: destination video, carousels, advisor intros, offer frameworks (no fake prices), event/season tips. "
        "Page optimization: cover with brand, CTA button → WhatsApp, Services listed, About with Westlands address, {EMAIL}, hours. "
        "Groups: participate helpfully in travel communities; no spam. Paid: Leads / Messages / Traffic; Click-to-WhatsApp when ops can answer fast; remarketing 20–30% of Meta."
    )
    plat_table(
        "Facebook operating table",
        [
            ["Intl tourists 28–55", "Leads/messages", "Video + carousel", "4 organic/wk + ads", "WA/quote", "See scenarios", "CPL/SQL", "P0"],
            ["KE domestic", "Engagement", "Tips/offers", "3/wk", "WA", "Organic+", "Messages", "P1"],
            ["Warm visitors", "Remarketing", "Trust/process", "Always-on", "Quote", "20–30% Meta", "CVR", "P0"],
        ],
    )

    h1("10. Instagram Strategy")
    p(
        "Reels for discovery; Stories for polls/WA stickers; carousels for itineraries; travel photography and destination clips; Highlights: Safaris, Cruises, How quoting works, Reviews, Workforce (employers only). "
        "Profile: name Neptune Quest, bio Sail Beyond Horizons + quote CTA + link in bio to key LP. Micro-influencer collabs with #ad disclosure; measurable UTMs."
    )
    plat_table(
        "Instagram operating table",
        [
            ["Visual travellers", "Awareness+DM", "Reels/Stories", "5–7 Reels/wk", "Bio / WA", "Bundled Meta", "Profile actions", "P0"],
            ["Lookalikes", "Consideration", "Carousels", "4/wk", "Quote", "Meta", "Outbound clicks", "P0"],
            ["Warm followers", "Convert", "Stories CTA", "5×/wk", "WA", "Organic", "Replies", "P0"],
        ],
    )

    h1("11. TikTok &amp; YouTube Strategy")
    p(
        "TikTok: travel discovery hooks, short storytelling, native trending formats adapted to Kenya destinations, educational myths vs facts, creator collabs with contracts. Organic reach first; paid only Scenario D after organic proof. "
        "YouTube: Shorts + searchable titles (e.g. How to plan a Maasai Mara safari; Cabin types explained; Kenya beyond safari). CTAs to quote pages in description."
    )
    plat_table(
        "TikTok &amp; YouTube operating table",
        [
            ["Discovery audiences", "Awareness", "Native hooks", "4 TikTok/wk", "Link/WA", "Organic first", "Views→site", "P2"],
            ["Search learners", "Education", "Shorts guides", "3 Shorts/wk", "Subscribe+quote", "Organic/light", "Search views", "P1"],
            ["Cruise considerers", "Education", "Cabin Shorts", "2/wk", "Cruise quote", "Organic", "Enquiries", "P1"],
        ],
    )

    h1("12. LinkedIn B2B Strategy")
    p(
        "Audiences: corporate travel buyers in Kenya; international employers (HR/ops) in hospitality and related shortage sectors; tourism partners (hotels, safari operators); cruise/supplier BD — respectively messaged. "
        "Outreach: 10–15 personalized connection notes/week; follow with process overview; never mass-spam. Example: "
        "“Hello — Neptune Quest helps European hospitality employers access screened Kenyan talent ethically, with mobility support after hire. "
        "Open to a 15-minute process overview? We do not guarantee placements — transparent screening only.”"
    )
    plat_table(
        "LinkedIn operating table",
        [
            ["HR/ops EU hotels", "Employer leads", "Process posts", "3/wk", "Consultation", "C/D only", "SQL", "P1"],
            ["KE corporate", "Travel B2B", "Case-style", "2/wk", "Proposal", "Organic+", "Meetings", "P1"],
            ["Partners", "BD", "Co-content ask", "1/wk", "Call", "Organic", "MOUs", "P2"],
        ],
    )
    note("LinkedIn Ads: published guidance historically cites ~USD 10/day minimum (LinkedIn Advertising best practices); confirm in Campaign Manager. Expensive — Scenario C+ only.")

    h1("13. Google Search &amp; Google Business Profile")
    b("Search themes: kenya safari packages, maasai mara safari, kenya holiday packages, mediterranean cruise from kenya / Nairobi cruise planning.")
    b("Negatives: free, jobs (on tourism accounts), visa guarantee, cheap ticket scam terms as needed.")
    b("GBP: verify Westlands office; category Travel Agency; services; photos of real office/team; weekly posts; review requests after fulfilled trips (consent).")
    b("Google Ads billing: average daily budget; platform may spend up to ~2× on a given day; monthly charges ≤ ~30.4 × daily (Google Ads Help). Kenya: cards typical; confirm payment options in-account. KE billing addresses may attract VAT — budget separately.")
    plat_table(
        "Google / GBP operating table",
        [
            ["Search intent", "Enquiries", "RSA + sitelinks", "Always-on paid", "Quote", "See scenarios", "Conv/SQL", "P0"],
            ["Local Nairobi", "Calls/WA", "GBP posts/photos", "5 posts/wk", "Call/WA", "Organic", "Calls", "P0"],
        ],
    )

    h1("14. WhatsApp Business Conversion Desk")
    p(
        f"Profile: business name Neptune Quest, address Westlands, email {EMAIL}, website {SITE}, hours 08:00–18:00 EAT. "
        "Catalog/service list optional for packages. Quick replies for greetings, safari qualify, cruise qualify, corporate, employer, away. "
        "Labels: New / Tourism / Cruise / Corporate / Employer / Quote sent / Negotiation / Won / Lost / Nurture. "
        "Greeting + away messages mandatory. Quote PDFs named clearly. Track: first response time, SQL flag, quote date, outcome."
    )
    plat_table(
        "WhatsApp operating table",
        [
            ["All inbound", "Qualify+convert", "Chat + docs", "SLA &lt;1 biz hour", "Quote/next step", "Ops time", "SQL→Won", "P0"],
            ["Quote sent", "Follow-up", "24h/72h scripts", "Cadence", "Revise/close", "Ops", "Close rate", "P0"],
        ],
    )
    story.append(PageBreak())

    # —— 15 Paid ——
    h1("15. Affordable Paid Advertising")
    p("Use official platform documentation at account setup. Distinguish technical minima from recommended test budgets. Do not invent CPC/CPM/CPL/CVR — model with explicit assumptions only.")
    h2("Meta Ads Manager")
    b("Objectives: Awareness, Traffic, Engagement, Leads, Messages (incl. Click-to-WhatsApp), Sales (if catalog later).")
    b("Billing: prepaid/threshold depending on account; daily or lifetime budgets. Meta may flex daily spend (Help: up to ~75% above daily on a day; weekly ≤ ~7× daily) — confirm current Help Center language at launch.")
    b("Minima: currency-specific via Meta APIs; third-party KE blogs cite low technical floors (e.g. ~KES 100) — treat as unofficial; learning needs higher.")
    b("Kenya advertisers: Meta Help lists M-Pesa among manual payment methods when account country=Kenya and currency=KES (verify). Cards/other methods depend on setup. FX/fees possible if billed in USD.")
    b("Targeting: geo, age, interests, custom/lookalike (privacy permitting). Creative: 9:16 Reels, 1:1 feed, captions ≤125 chars primary. Tracking: Pixel only after privacy approval; else UTM + WA labels.")
    b("Pause/scale: pause after learning if spend with zero SQLs; scale ≤20–30%/3–4 days when SQL quality holds.")
    h2("Google Ads")
    b("Objectives via goals: leads/website conversions. Daily average budget; overdelivery up to ~2×/day; monthly ≤ ~30.4× daily (Google Help).")
    b("No universal fixed minimum daily — set what you can sustain for learning. KE payment: typically cards; confirm in-account (M-Pesa generally not listed in public KE guides for Google Ads).")
    b("Setup: Search campaigns, RSA, sitelinks, callouts, conversion actions on thank-you/WA click if measurable. Common mistake: broad match without negatives; sending to homepage.")
    h2("YouTube Ads")
    b("Run via Google Ads Video. Skippable in-stream / Shorts options depending on inventory. Creative: first 5 seconds hook; end card CTA. Start organic Shorts before paid.")
    h2("TikTok Ads")
    b("Traffic/Lead/Video views etc. Native creative mandatory. Billing per TikTok country availability — confirm KE advertiser eligibility before planning Scenario D. Organic first.")
    h2("LinkedIn Ads")
    b("Sponsored Content / Message Ads (use carefully). Higher CPL expected. Published best-practice minimum daily often cited ~USD 10 — confirm in UI. Payment: card; currency USD/local depending on account. Use only Scenario C+ for employers.")
    h2("Common mistakes")
    b("Spreading KES 30k across 8 countries; mixing workforce + safari; homepage-only landing; no WA staffing; optimizing to cheap clicks; fabricating prices; guaranteeing visas/jobs.")
    h2("Tracking requirements (before spend)")
    b("UTM standard: utm_source / utm_medium / utm_campaign / utm_content on every ad and bio link.")
    b("GA4 (or equivalent) page_view + generate_lead events; WA click event if measurable.")
    b("Meta Pixel / CAPI only after privacy notice + management approval — otherwise run traffic/message campaigns with manual SQL logging.")
    b("Google conversion action on thank-you or button click; import offline conversions later if CRM matures.")
    b("Weekly sheet columns: Date, Platform, Campaign, Spend, Clicks, Enquiries, SQL, Quotes, Notes.")
    story.append(PageBreak())

    h2("Scenario deep-dives (how to run each)")
    p("Scenario A — Lean (KES 30,000): One tourism offer (Mara), two geos max (UK+US), Meta 20k + Google 10k, three creatives, no LinkedIn ads, organic LI/IG heavy. Learning fragile — protect SLA.")
    p("Scenario B — Starter (KES 60,000): Recommended. Meta 35k + Google 25k. Add remarketing only after Pixel/list approval. Still no TikTok paid. Employer = LinkedIn organic only.")
    p("Scenario C — Growth (KES 120,000): Add LinkedIn 20k for employer test in DE/UK hospitality; keep tourism Meta/Google majority. Separate ad account or at minimum separate campaigns/pixels narratives.")
    p("Scenario D — Expansion (KES 300,000): Only after Day-30 SQL proof. Adds TikTok 20k and larger LI. Requires creative volume and sales capacity — do not unlock on vanity CTR alone.")

    # —— 16 Budgets ——
    h1("16. Advertising Budget Scenarios (60 days, media only)")
    table(
        [["Scenario", "Media KES", "Meta", "Google", "LinkedIn", "TikTok", "Notes"]]
        + [[k, v["total"], v["meta"], v["google"], v["li"], v["tiktok"], v["note"]] for k, v in SCENARIOS.items()],
        [28 * mm, 22 * mm, 22 * mm, 22 * mm, 22 * mm, 20 * mm, 42 * mm],
    )
    table(
        [
            ["Scenario", "≈ Meta /day", "≈ Google /day", "≈ LI /day", "Learning", "Scale rule"],
            ["A", "≈333", "≈167", "—", "14d gate", "Only if SQLs"],
            ["B", "≈583", "≈417", "—", "14d gate", "Recommended start"],
            ["C", "≈917", "≈750", "≈333", "14–21d", "Add employers"],
            ["D", "≈2,000", "≈1,667", "≈1,000 + TT", "After Day-30", "Proof required"],
        ],
        [24 * mm, 28 * mm, 28 * mm, 28 * mm, 28 * mm, 32 * mm],
    )
    h2("Costs outside media totals")
    b("Production: smartphone batch KES 15–40k; light pro shoot KES 40–80k+.")
    b("Tools: Canva, CapCut, Meta Suite (often free tier), domain email — budget KES 5–25k/60d.")
    b("Taxes/FX: Google/Meta VAT or FX markups — hold 10–16% contingency off media if KE VAT applies.")
    p(
        "Lowest realistic budget to test a meaningful acquisition hypothesis: Scenario B (KES 60,000 media) with UK/US safari on Meta+Google, "
        "3 creatives each, staffed WA. Scenario A can smoke-test tracking but often underpowers learning."
    )
    p("Increase spend only when ≥1 week data, positive SQL quality, WA SLA met, LP stable. Pause if learning window ends with zero SQLs, policy risk, or ops backlog.")
    story.append(PageBreak())

    # —— 17 Campaigns ——
    h1("17. Campaign Concepts (12 concrete)")
    for i, c in enumerate(CAMPAIGNS, 1):
        h2(f"Campaign {i}: {c['name']}")
        b(f"Objective: {c['obj']}")
        b(f"Audience: {c['aud']} | Countries: {c['geo']}")
        b(f"Platform: {c['plat']} | Format: {c['fmt']}")
        b(f"Creative: {c['creative']}")
        b(f"Headline: {c['headline']}")
        b(f"Primary copy: {c['copy']}")
        b(f"CTA: {c['cta']} | Landing: {c['lp']}")
        b(f"Daily budget guidance: {c['daily']} | Duration: {c['dur']}")
        b(f"KPI: {c['kpi']} | Success criteria: {c['success']}")
        note(f"Flag / dependency: {c['flag']}")
        if i in (3, 6, 9):
            story.append(PageBreak())

    story.append(PageBreak())
    h2("Campaign sequencing (recommended)")
    p(
        "Days 8–14: Campaigns 2 + 9 (Mara search + Meta) and Campaign 8 organic. "
        "Days 15–30: Add Campaigns 1, 3, 4/10 education; start Campaign 5 remarketing if tracking approved. "
        "Days 22+: Campaigns 6 corporate organic; Campaigns 7/12 only if Scenario C+ approved. "
        "Campaign 11 student as secondary Meta once safari learning is stable."
    )
    table(
        [
            ["Funnel stage", "Campaigns", "Primary KPI"],
            ["Awareness", "1, 8", "Reach / video views"],
            ["Consideration", "3, 4, 10", "LP views / engagement"],
            ["Conversion", "2, 5, 9", "Enquiries / SQLs"],
            ["B2B travel", "6", "Meetings / proposals"],
            ["Employers (separate)", "7, 12", "Employer SQLs"],
            ["Student logistics", "11", "Student enquiries"],
        ],
        [35 * mm, 70 * mm, 55 * mm],
    )

    # —— 18–19 ——
    h1("18. Content Production Workflow")
    b("Smartphone OK: office tours, staff intros, FAQs, website walkthrough, talking-head tips, packing lists, WA status, founder minute.")
    b("Pro preferred: cinematic safari/cruise heroes if budget; otherwise licensed stock clearly labelled — never sold as own guests.")
    b("Assets needed: office photos, director videos, destination stills (owned/licensed), safari clips, cruise explainers, FAQ series, company intro 60–90s.")
    b("Tools: CapCut/VN, Canva, Meta Business Suite, Google Sheets dashboard, UTM builder, WhatsApp Business app.")
    b("Copyright: use owned footage, licensed stock, or partner-provided media with written permission. Disclose partnerships.")
    h2("Weekly production board")
    table(
        [
            ["Day", "Production task", "Owner", "Output"],
            ["Mon", "Shoot 5–8 clips (office + talking head)", "Marketing", "Raw folder"],
            ["Tue", "Edit Reels/Shorts + Canva carousels", "Marketing", "Export pack"],
            ["Wed", "Schedule IG/FB/GBP + LinkedIn", "Marketing", "Queued posts"],
            ["Thu", "Partnership / influencer outreach", "BD", "5 messages"],
            ["Fri", "Analytics + kill/scale list", "Marketing+Sales", "Weekly sheet"],
            ["Sat–Sun", "Stories + WA Status light touch", "Ops", "Engagement"],
        ],
        [22 * mm, 70 * mm, 30 * mm, 40 * mm],
    )
    h2("Shot list (first 14 days)")
    b("Exterior + interior Westlands office; directors welcome (30–45s); advisor at desk quote process; whiteboard 'how quoting works'; phone screen WA greeting (no private data); map of Kenya pointing Mara/coast; cabin comparison cards; packing flat-lay; honesty/Scam-Shield card.")

    h1("19. Content Banks (hooks)")
    h2("30 post concepts")
    posts = [
        ("Mara sunrise checklist", "What to expect at first light", "Golden Mara still", "Safari quote"),
        ("What a game drive includes", "Demystify the day", "Vehicle/guide visual", "Ask dates"),
        ("Beach after safari", "Coast add-on idea", "Diani shoreline", "Package quote"),
        ("Cabin types explained", "Interior vs balcony", "Simple diagram", "Cruise consult"),
        ("Why quote-led travel", "Honesty vs fake OTA", "Team at desk", "WhatsApp"),
        ("Meet our Nairobi desk", "Human advisors", "Office photo", "Follow"),
        ("Packing for Kenya", "Practical list", "Flat-lay bag", "Save"),
        ("Family safari tips", "Kids on safari", "Family-friendly visual", "Family quote"),
        ("Solo traveller safety", "Sensible advice", "Guide + guest silhouettes", "Chat"),
        ("Corporate offsite travel", "Group calm", "Boardroom→airstrip motif", "Proposal"),
        ("Employer hiring process", "3 ethical steps", "Process graphic", "Employer form"),
        ("No fake job offers", "Candidate protection", "Scam-Shield frame", "Learn more"),
        ("Diani day plan", "Coast rhythm", "Beach path", "Holiday quote"),
        ("Amboseli views", "Kilimanjaro backdrop", "Elephant plains", "Safari quote"),
        ("Cruise embarkation cities", "Where trips start", "Map graphic", "Cruise quote"),
        ("Student arrival tips", "Admitted students only", "Airport welcome motif", "Student quote"),
        ("How Scam-Shield helps", "Trust", "Brand iconography", "About"),
        ("Visa tip honesty", "Ask licensed advisors", "Passport abstract (stock ok)", "Enquire"),
        ("Budget bands without fake prices", "Ranges as guidance", "Simple table graphic", "Share dates"),
        ("Best month for Mara?", "Season education", "Calendar visual", "Ask us"),
        ("Cultural etiquette", "Respectful travel", "Cultural still", "Save"),
        ("Hotel vs lodge", "Stay types", "Split image", "Advise me"),
        ("Group vs private safari", "Trade-offs", "Two icons", "Quote"),
        ("LinkedIn: talent shortages", "Employer education", "Hospitality visual", "Consult"),
        ("Behind the quote PDF", "Process transparency", "Screen+advisor", "Request quote"),
        ("Founder minute", "Leadership presence", "Talking head", "Follow"),
        ("Partner lodge feature", "Co-branded (permission)", "Lodge exterior", "Enquire"),
        ("Review request", "Consented only", "5-star abstract", "Share experience"),
        ("Itinerary framework", "Sample day structure", "Timeline graphic", "Customise"),
        ("Weekend WA hours", "Access", "Clock + WA", "Message now"),
    ]
    table(
        [["#", "Hook", "Message", "Visual", "CTA"]] + [[str(i), *row] for i, row in enumerate(posts, 1)],
        [10 * mm, 40 * mm, 40 * mm, 40 * mm, 28 * mm],
    )
    story.append(PageBreak())

    h2("15 Reel / TikTok concepts")
    for t in [
        "3 Kenya destinations in 30s → Save / quote",
        "Cabin tour talk-through → Cruise consult",
        "60s office tour → WhatsApp",
        "Quote vs booking myth → Learn how we work",
        "Packing fail comedy → Save list",
        "Mara ambient sounds → Safari quote",
        "Safari to coast transition → Package",
        "Employer 3-step process → Consultation",
        "Student landing day (admitted) → Student quote",
        "Map of Kenya loops → Discover",
        "Price honesty 20s → Ask for guidance",
        "WhatsApp etiquette with advisors → Message",
        "Before/after itinerary sketch → Customise",
        "Director welcome → Follow",
        "Cruise myths busted → Ask cabins",
    ]:
        b(t)

    h2("10 Instagram carousel concepts")
    for t in [
        "5-day Mara framework",
        "Coast add-on checklist",
        "Cabin comparison slides",
        "How to request a quote (steps)",
        "Corporate travel brief template",
        "Employer FAQ (no guarantees)",
        "Packing carousel",
        "Season-by-season Kenya",
        "Meet the team (photos)",
        "Trust &amp; honesty policies",
    ]:
        b(t)

    h2("10 LinkedIn post concepts")
    for t in [
        "Ethical recruitment principles",
        "Hospitality shortage + Kenya talent",
        "Cyprus corridor: process not promises",
        "Corporate group travel coordination",
        "Why we separate travel ads from hiring ads",
        "Partnering with hotels — BD ask",
        "Candidate dignity / Scam-Shield",
        "What employers should prepare before a call",
        "Nairobi desk introducing directors",
        "Case-style anonymized workflow (if permitted)",
    ]:
        b(t)

    h2("5 YouTube video concepts")
    for t in [
        "How to plan a Maasai Mara safari (8–12 min)",
        "Mediterranean cruise cabins explained",
        "Kenya beyond safari — coast &amp; culture",
        "How Neptune Quest quoting works",
        "For employers: ethical hiring from Kenya (process)",
    ]:
        b(t)

    h2("10 Google Business Profile post ideas")
    for t in [
        "This week: safari quote desk hours",
        "New: cruise consultation reminders",
        "Meet us in Westlands",
        "Photo: team at work",
        "Tip: what to include in a quote request",
        "Service spotlight: Kenya packages",
        "Service spotlight: corporate travel",
        "Workforce note for employers (link /workforce)",
        "Review thank-you (consented)",
        "Holiday season planning reminder",
    ]:
        b(t)

    # —— 20 Landings ——
    h1("20. Landing Pages &amp; Conversion")
    p("Audit (codebase / routes as of strategy date): tourism safaris, packages, cruises, business, workforce, student, request-quote exist. Prefer deep links over homepage for paid.")
    table(
        [
            ["Page", "Exists?", "Headline", "Trust", "Form / WA", "Track"],
            ["Kenya Safari Packages", "Partial /tourism/packages + safaris", "Plan your Kenya safari with Nairobi advisors", "Process + contacts", "Quote + WA", "view/lead"],
            ["Maasai Mara Safaris", "Yes /tourism/kenya/safaris", "Maasai Mara itineraries — request a quote", "Honesty notice", "Quote", "lead"],
            ["Kenya Beach Holidays", "Via packages/tourism", "Coastal Kenya holidays", "Indicative note", "Quote", "lead"],
            ["Cruise Holidays", "Yes /cruises", "Mediterranean cruises planned from Nairobi", "Supplier honesty", "Quote", "lead"],
            ["Corporate Travel", "Yes /business", "Corporate travel coordination", "Nairobi base", "Proposal", "lead"],
            ["Employer Solutions", "Yes /workforce", "Ethical Kenyan talent for global employers", "No job guarantees", "Employer form", "lead"],
        ],
        [32 * mm, 38 * mm, 42 * mm, 24 * mm, 22 * mm, 16 * mm],
    )
    p("Each LP: one headline, supporting sentence, real imagery, trust strip (directors/phone/WA), enquiry form, WhatsApp CTA, FAQ, Inventory/honesty notice, conversion events.")

    # —— 21 Lead ——
    h1("21. Lead Management")
    b(f"Who receives: named sales lead + backup on {WA} and {EMAIL}.")
    b("Who responds: same desk; escalate corporate/employer to directors as needed.")
    b("Speed: first human reply &lt;1 business hour (08:00–18:00 EAT); same-day acknowledgement after hours.")
    b("Qualify: dates, pax/headcount, destination, budget band, decision timing, source UTM.")
    b("Quotes: template PDF within 24–48h tourism; 2 business days corporate; employer process summary on call.")
    b("Follow-up: +24h, +72h, +7d nurture; then Lost with reason code.")
    b("Tracking: sheet/CRM columns Status, Owner, SQL Y/N, Quote date, Value est., Next action.")
    b("Lost-lead analysis weekly; sales report Fridays.")
    note("Full scripts: Appendix B. Do not send or automate without authorization.")
    story.append(PageBreak())

    # —— 22–23 ——
    h1("22. Influencer &amp; Partnership Strategy")
    b("Kenyan travel micro-creators: paid small + clear CTA + disclosure; prefer performance/referral fees.")
    b("International creators: seed only with contract, deliverables, usage rights — no invented partnerships.")
    b("Hotels/safari operators/guides: co-content + enquiry sharing MOU; commission referrals.")
    b("Corporate HR / diaspora / universities / tourism orgs: talks and referrals; workforce compliance separate.")
    b("Compare: paid collab (control) vs commission (aligned) vs content exchange (cheap, slower) vs co-branded (trust) vs corporate referral agreements (B2B).")
    b("Safeguards: written scope, #ad/#sponsored where required, no fake reviews, UTM/unique codes, brand-safety veto.")

    h1("23. Analytics, KPIs &amp; Weekly Review")
    table(
        [
            ["Metric", "Type", "Cadence"],
            ["Ad spend, reach, impressions, CTR", "Leading media", "Daily"],
            ["LP visits, form starts", "Leading web", "Daily"],
            ["Enquiries, WA messages", "Leading demand", "Daily"],
            ["Qualified leads, quotes issued", "Leading sales", "Weekly"],
            ["Bookings, contracts, revenue", "Lagging commercial", "Weekly"],
            ["CPL, CAC, ROAS*", "Economics", "Weekly"],
        ],
        [70 * mm, 50 * mm, 40 * mm],
    )
    note("*ROAS only with real attribution — do not invent.")
    h2("Weekly review template")
    b("1 Spend vs plan  2 Top/bottom creatives  3 Lead quality notes  4 WA SLA breaches  5 Pause/modify/scale decisions  6 Next experiments")
    b("Pause: spend + zero SQLs after learning; policy risk; ops backlog. Modify: creative/geo/LP. Scale: ≤20–30% every 3–4 days when SQL quality holds.")

    # —— 24 Roadmap ——
    h1("24. 60-Day Execution Roadmap")
    table(
        [
            ["Phase", "Days", "Actions", "Decision gate"],
            ["Setup", "1–7", "Verify profiles, GA4, creatives, LP UTMs, WA playbook, ad accounts (no spend)", "Tracking + SLA live?"],
            ["Launch", "8–14", "Organic daily; start Scenario A/B Meta+Google", "Day 14: keep/kill geos &amp; creatives"],
            ["Learn", "15–30", "Iterate creatives; audience notes; follow-up QA", "Day 30: SQL economics"],
            ["Optimize", "31–45", "Shift budget; improve LPs; LinkedIn employers if C+", "Day 45: scale or hold"],
            ["Convert/Scale", "46–60", "Quote blitz; partners; document playbook", "60-day report to directors"],
        ],
        [28 * mm, 18 * mm, 78 * mm, 42 * mm],
    )
    h2("Week-by-week implementation schedule")
    table(
        [
            ["Week", "Calendar days", "Must-complete work", "Paid activity", "Gate"],
            ["W1 Setup", "1–7", "GBP verify, WA labels/quick replies, GA4 path, 12 creatives banked, UTM sheet", "None", "Tracking ready?"],
            ["W2 Launch", "8–14", "Daily organic; sales SLA live; Day-14 review deck", "Meta+Google Scenario A/B", "Keep/kill geos"],
            ["W3 Learn", "15–21", "Creative iteration; first partner emails; LP FAQ fixes", "Hold or +20% winners", "Lead quality notes"],
            ["W4 Learn", "22–30", "Remarketing if approved; LI employer organic; Day-30 SQL economics", "Shift losers→winners", "Day-30 decide C?"],
            ["W5 Optimize", "31–37", "Landing CRO; quote template polish; micro-influencer brief", "Concentrate budget", "Ops capacity OK?"],
            ["W6 Optimize", "38–45", "Day-45 scale/hold; employer LI ads only if C+", "Scale ≤30% if SQLs", "Day-45 gate"],
            ["W7 Convert", "46–52", "Quote blitz 24h/72h; review asks; partner MOUs", "Maintain winners", "Close pipeline"],
            ["W8 Scale/playbook", "53–60", "60-day report; next sprint plan; asset library tidy", "Hold or Scenario D plan", "Director review"],
        ],
        [28 * mm, 22 * mm, 55 * mm, 40 * mm, 28 * mm],
    )
    h2("Decision points (mandatory meetings)")
    b("Day 14: Which geo/creative continues? Is WA SLA met? Any policy issues?")
    b("Day 30: Cost per SQL by channel? Approve Scenario C LinkedIn? Pause underperformers?")
    b("Day 45: Scale ≤30%, hold, or cut? Employer pipeline quality? Production gaps?")
    b("Day 60: Document playbook; recommend next 60-day envelope.")
    story.append(PageBreak())

    h1("24b. Unit-economics modelling (assumptions — not forecasts)")
    p(
        "Illustrative only. Edit freely. Do not present as Neptune’s historical performance. "
        "Example assumption set for Scenario B tourism focus:"
    )
    table(
        [
            ["Assumption", "Example value", "Notes"],
            ["Media spend (60d)", "KES 60,000", "Scenario B media only"],
            ["Blended CPL (enquiry)", "KES 2,500", "Assumption to test — not a claim"],
            ["Implied enquiries", "≈24", "60000/2500 if assumption holds"],
            ["SQL rate", "40%", "Enquiry → qualified"],
            ["Implied SQLs", "≈10", "24×0.4"],
            ["Quote rate from SQL", "70%", "Assumption"],
            ["Close rate from quote", "20–25%", "Travel variable"],
            ["Illustrative closes", "≈1–2", "Hypothesis range — not a guarantee"],
        ],
        [50 * mm, 40 * mm, 70 * mm],
    )
    p(
        "If real CPL is higher or SQL rate lower, expected closes fall — that is why Day-14/30 gates exist. "
        "Workforce employer economics differ (longer sales cycle, LinkedIn cost) and must be modelled separately."
    )

    # —— 25–27 ——
    h1("25. Risks, Legal &amp; Brand Safety")
    b("Follow Meta/Google/LinkedIn/TikTok ad policies; no prohibited claims.")
    b("Kenya Data Protection Act: consent for forms/Pixels; purpose limitation; no passport collection via ads forms.")
    b("Recruitment: no guaranteed jobs/visas/salaries; country labour rules; separate from travel.")
    b("Travel: truthful pricing; supplier authorization before named offers; influencer disclosures.")
    b("This document does not authorize spend, payment charges, live ads, deploy, or GitHub push.")

    h1("26. Management Decisions Required")
    b("Approve Scenario A/B/C/D media envelope + production contingency?")
    b("Approve GA4 / Meta Pixel and privacy notice updates?")
    b("Name WA/sales owners and confirm &lt;1h SLA?")
    b("Confirm tourism geos UK/US/DE/NL for tests?")
    b("Authorize LinkedIn employer ads only from Scenario C+?")
    b("Confirm workforce claims allowed in ads (Cyprus / RCL onboarding wording)?")

    h1("27. Final Recommendations")
    p(
        "Start narrow: UK/US safari intent on Meta + Google under Scenario B, daily Instagram proof, WhatsApp desk excellence, "
        "workforce on LinkedIn organic until budget C. Measure qualified enquiries and quotes weekly. Scale only what sales can close. "
        "Do not guarantee clients within 60 days — guarantee process discipline."
    )

    h1("28. Sources &amp; References")
    b(f"Meta Business Help — budgets &amp; Kenya payment methods pages — reviewed {DATE}")
    b("Meta Marketing API — currency-specific minimum budgets")
    b("Google Ads Help — average daily budget / spending limits (~2× day, ~30.4× month)")
    b("LinkedIn Advertising best practices — minimum daily budget guidance (~USD 10 cited)")
    b("Prior Neptune pack: NEPTUNE_QUEST_COMPETITOR_RESEARCH_AND_GROWTH_STRATEGY.pdf")
    b("Internal: docs/NEPTUNE_MARKETING_BUDGET.md, NEPTUNE_CONTENT_CALENDAR.md, website audit")
    b(f"Brand: {SITE}, WhatsApp {WA}, Westlands Nairobi")
    b("TRI / Kenya tourism source-market context as cited in competitor research (do not treat as CPC proof)")
    story.append(PageBreak())

    # —— Appendix A calendar ——
    h1("Appendix A — Full 60-Day Content Calendar")
    p("Executable day-by-day grid for a small team. Paid rows only after Day 8 and explicit management approval. Rotate destination topics weekly.")
    tourism_topics = [
        "Mara wildlife",
        "Amboseli elephants",
        "Diani coast",
        "Cruise cabin tips",
        "How quotes work",
        "Office / team",
        "Packing tips",
        "Cultural Kenya",
        "Partner lodge story",
        "Safari vs coast",
    ]
    employer_topics = ["Employer ethics", "Hospitality hiring process", "No fake job offers", "Employer FAQ"]
    corporate_topics = ["Corporate groups", "Conference travel", "Group flights coordination"]
    platforms = ["IG Reel", "FB post", "IG Story", "LinkedIn", "GBP", "YT Short", "TikTok", "WA Status"]
    cal = [["Day", "Platform", "Audience", "Topic", "Format", "Hook", "Caption angle", "CTA", "Landing", "KPI"]]
    for day in range(1, 61):
        plat = platforms[day % 8]
        if day % 7 == 3:
            aud = "Employers"
            topic = employer_topics[day % len(employer_topics)]
            cta, land = "Employer consult", "/workforce"
            if plat not in ("LinkedIn", "FB post"):
                plat = "LinkedIn"
        elif day % 11 == 0:
            aud = "Corporate"
            topic = corporate_topics[day % len(corporate_topics)]
            cta, land = "Proposal", "/business"
            if plat in ("TikTok", "YT Short"):
                plat = "LinkedIn"
        else:
            aud = "Tourists"
            topic = tourism_topics[day % len(tourism_topics)]
            if "Cruise" in topic:
                cta, land = "Cruise consult", "/cruises"
            elif "Diani" in topic or "coast" in topic.lower():
                cta, land = "Package quote", "/tourism/packages"
            else:
                cta, land = "Request quote", "/tourism/kenya/safaris"
        fmt = "Reel" if any(x in plat for x in ("Reel", "Short", "TikTok")) else ("Story" if "Story" in plat or "Status" in plat else "Post")
        hook = f"{topic} — day {day} hook"
        caption = "Confident, honest, navy/gold brand voice"
        if day in (8, 9, 15, 22, 29, 36, 43, 50, 57):
            plat, fmt, hook = "Meta/Google Ads", "Paid", "Boost best organic creative"
            aud, topic, cta, land = "Tourists", "Mara safari offer", "Request quote", "/tourism/kenya/safaris"
        if day in (14, 30, 45, 60):
            plat, aud, topic, fmt, hook, caption, cta, land = (
                "Internal",
                "Management",
                f"Decision gate day {day}",
                "Review",
                "What worked?",
                "SQL quality + spend + SLA",
                "Decide",
                "Dashboard",
            )
        cal.append([str(day), plat, aud, topic, fmt, hook, caption, cta, land, "Engagement/leads"])

    for start in range(0, 60, 10):
        chunk = [cal[0]] + cal[1 + start : 1 + start + 10]
        table(
            chunk,
            [10 * mm, 22 * mm, 16 * mm, 26 * mm, 12 * mm, 28 * mm, 26 * mm, 18 * mm, 26 * mm, 16 * mm],
        )
        if start + 10 < 60:
            note("Calendar continues…")
            story.append(PageBreak())
            h2(f"Calendar days {start + 11}–{min(start + 20, 60)}")
    story.append(PageBreak())

    # —— Appendix B ——
    h1("Appendix B — Message Scripts (do not send without approval)")
    h2("New tourism enquiry (WhatsApp)")
    p(
        f"Hello {{{{name}}}} — thanks for contacting Neptune Quest ({WA}). To prepare your quote: preferred dates, number of travellers, "
        "Mara/coast/both, and rough budget band? We respond with options in 24–48 hours. This is a quote request, not an instant booking."
    )
    h2("Safari quotation")
    p(
        "Here is your Kenya safari outline based on {{{{dates}}}} / {{{{pax}}}}. Options are indicative pending supplier confirmation. "
        "Reply with preferred lodge band and we will refine."
    )
    h2("Safari follow-up 24h")
    p("Following up on your Kenya safari enquiry — mid-range lodges or luxury camps? Happy to adjust once.")
    h2("Cruise quotation")
    p(
        "Thanks for your cruise interest. Based on {{{{month}}}} / {{{{pax}}}} / {{{{cabin}}}}, here are Mediterranean options we can coordinate from Nairobi. "
        "Final fares require supplier confirmation."
    )
    h2("Corporate travel")
    p(
        "Thanks — for a corporate proposal we need travel dates, headcount, cities, and billing entity. "
        "We’ll return a coordination plan within 2 business days."
    )
    h2("Employer enquiry")
    p(
        "Thank you. Neptune Quest provides ethical recruitment support for Kenyan talent. Please share roles, headcount, destination country, "
        "and start window. We do not guarantee placements or visas; we shortlist against your criteria."
    )
    h2("Follow-up 72h")
    p("Checking in on the quote we shared. Any questions on dates or budget? We can revise once.")
    h2("Booking confirmation")
    p(
        "Confirmed: we have received your booking instructions / deposit guidance as agreed. Next steps and documents will follow on email. "
        "WhatsApp remains open for travel-day coordination."
    )
    h2("Email acknowledgement")
    p(
        f"Subject: We received your Neptune Quest enquiry. Body: Thank you — an advisor will follow up within 24–48 hours. "
        f"WhatsApp {WA} if urgent. — Neptune Quest, Westlands, Nairobi"
    )

    def footer(canvas, doc):
        canvas.saveState()
        canvas.setFillColor(NAVY)
        canvas.rect(0, 0, A4[0], 10 * mm, fill=1, stroke=0)
        canvas.setStrokeColor(GOLD)
        canvas.line(0, 10 * mm, A4[0], 10 * mm)
        canvas.setFillColor(GOLD)
        canvas.setFont("Helvetica", 7)
        canvas.drawString(14 * mm, 3.5 * mm, "Neptune Quest — Social Media & 60-Day Acquisition Strategy")
        canvas.drawRightString(A4[0] - 14 * mm, 3.5 * mm, f"Page {doc.page}")
        canvas.restoreState()

    doc = SimpleDocTemplate(
        str(PDF),
        pagesize=A4,
        leftMargin=14 * mm,
        rightMargin=14 * mm,
        topMargin=12 * mm,
        bottomMargin=14 * mm,
        title="Neptune Quest 60-Day Social Acquisition Strategy",
    )
    doc.build(story, onFirstPage=footer, onLaterPages=footer)
    shutil.copy2(PDF, REPO / PDF.name)


def set_run(run, size=10, bold=False, color=None, font="Calibri"):
    run.font.name = font
    run._element.rPr.rFonts.set(qn("w:eastAsia"), font)
    run.font.size = Pt(size)
    run.bold = bold
    if color:
        run.font.color.rgb = color


def shade(cell, fill="021126"):
    sh = OxmlElement("w:shd")
    sh.set(qn("w:fill"), fill)
    sh.set(qn("w:val"), "clear")
    cell._tc.get_or_add_tcPr().append(sh)
    for p in cell.paragraphs:
        for r in p.runs:
            r.font.color.rgb = RGBColor(255, 255, 255)
            r.bold = True


def build_docx():
    d = Document()
    sec = d.sections[0]
    sec.top_margin = Cm(1.6)
    sec.bottom_margin = Cm(1.6)
    sec.left_margin = Cm(1.6)
    sec.right_margin = Cm(1.6)

    def H(text, lv=1):
        p = d.add_paragraph()
        r = p.add_run(text)
        set_run(r, 16 if lv == 1 else 12, True, RGBColor(0x02, 0x11, 0x26) if lv == 1 else RGBColor(0x1A, 0x3F, 0x73), "Georgia")

    def P(text):
        p = d.add_paragraph()
        r = p.add_run(text)
        set_run(r, 10)
        p.alignment = WD_ALIGN_PARAGRAPH.JUSTIFY

    def B(text):
        p = d.add_paragraph(style="List Bullet")
        if p.runs:
            p.runs[0].text = text
            set_run(p.runs[0], 10)
        else:
            set_run(p.add_run(text), 10)

    def T(rows):
        t = d.add_table(rows=len(rows), cols=len(rows[0]))
        t.style = "Table Grid"
        t.alignment = WD_TABLE_ALIGNMENT.CENTER
        for i, row in enumerate(rows):
            for j, val in enumerate(row):
                cell = t.rows[i].cells[j]
                cell.text = str(val)
                for p in cell.paragraphs:
                    for r in p.runs:
                        set_run(r, 8, i == 0)
                if i == 0:
                    shade(cell)
        d.add_paragraph()

    tit = d.add_paragraph()
    tit.alignment = WD_ALIGN_PARAGRAPH.CENTER
    set_run(tit.add_run("NEPTUNE QUEST LIMITED"), 20, True, RGBColor(0x02, 0x11, 0x26), "Georgia")
    sub = d.add_paragraph()
    sub.alignment = WD_ALIGN_PARAGRAPH.CENTER
    set_run(sub.add_run("Social Media, Digital Advertising & 60-Day Customer Acquisition Strategy"), 12, True, RGBColor(0xB4, 0x85, 0x3C))
    meta = d.add_paragraph()
    meta.alignment = WD_ALIGN_PARAGRAPH.CENTER
    set_run(meta.add_run(f"{DATE} | {SITE} | WA {WA} | NO ADS ACTIVATED | NOT DEPLOYED"), 9, True, RGBColor(0x1A, 0x3F, 0x73))

    H("1. Executive Summary")
    P(
        "60-day acquisition sprint for qualified travel and employer enquiries with measurable tracking. "
        "No client or revenue guarantees. Separate tourism ads from workforce employer campaigns."
    )
    B("Priority geos: UK, US, Germany, Netherlands (tourism); Kenya always-on; employers via DE/UK/EU hospitality separately.")
    B("Primary channels: WhatsApp, Meta, Google Search, GBP, IG organic; LinkedIn for B2B.")
    B("Recommended start media: Scenario B KES 60,000 / 60 days (+ production/VAT separate).")
    B("Top actions: tracking+SLA → deep-link LPs → 2 Meta + 1 Google tests → daily organic → WA follow-ups.")

    H("2. Objectives & ICPs")
    P("Objectives span brand introduction, tourism/cruise/corporate/employer enquiries, credibility, conversion, and a repeatable system.")
    T(
        [
            ["ICP", "Channel", "Offer"],
            ["Intl safari planner", "Google/Meta", "Itinerary quote"],
            ["Holiday couple/family", "Meta", "Package quote"],
            ["First cruise traveller", "Meta/YT", "Cruise consult"],
            ["KE corporate", "LinkedIn/WA", "Proposal"],
            ["EU hotel HR", "LinkedIn", "Employer consult"],
            ["Admitted student family", "Meta/WA", "Student quote"],
        ]
    )

    H("3. Markets")
    T(
        [
            ["Market", "60d role"],
            ["UK / US", "Primary tourism ads"],
            ["Germany / NL", "Tourism + DE employers"],
            ["Kenya", "Local organic + cruise education"],
            ["Others (UAE, CA, AU, FR, SA)", "Hold until proof"],
        ]
    )

    H("4. Platforms & prioritization")
    P("P0: WhatsApp, Meta, Google Search, GBP, IG organic. P1: LinkedIn, YouTube Shorts, email. P2: TikTok organic (paid only Scenario D).")
    B("Facebook/IG: leads/messages, remarketing, Reels/carousels, Click-to-WhatsApp when staffed.")
    B("Google: search intent safari/cruise; daily budget overdelivery rules per Google Help (~2× day, ~30.4× month).")
    B("LinkedIn: ~USD 10/day minimum cited by LinkedIn; use from Scenario C for employers.")
    B("Meta Kenya: M-Pesa possible when account country Kenya/KES (Meta Help) — verify at setup.")

    H("5. Budget scenarios (media only, 60 days)")
    T([["Scenario", "Media KES", "Meta", "Google", "LinkedIn", "TikTok"]] + [[k, v["total"], v["meta"], v["google"], v["li"], v["tiktok"]] for k, v in SCENARIOS.items()])
    P("Separate production, tools, VAT/FX. Lowest meaningful test: Scenario B with UK/US safari focus.")

    H("6. Campaign concepts (12)")
    for c in CAMPAIGNS:
        B(f"{c['name']} — {c['obj']}")
        B(f"  Audience/geo: {c['aud']} | {c['geo']}")
        B(f"  Platform/format: {c['plat']} | {c['fmt']}")
        B(f"  Headline: {c['headline']}")
        B(f"  CTA/LP/KPI: {c['cta']} → {c['lp']} | {c['kpi']}")
        B(f"  Flag: {c['flag']}")

    H("7. Content production & banks")
    P("Cadence: 5 Reels/week, 4 carousels/week, Stories 5×/week, LinkedIn 3×/week, GBP 5×/week, Shorts 3×/week. Atomize one shoot across platforms with rewritten captions.")
    B("Smartphone: office, staff, FAQs, founder minute. Pro optional for cinematic safari/cruise.")
    B("Tools: CapCut/VN, Canva, Meta Business Suite, Sheets, UTMs, WhatsApp Business.")
    B("30 post hooks + 15 Reel/TikTok + 10 carousels + 10 LinkedIn + 5 YouTube + 10 GBP ideas — full detail in PDF §19.")

    H("8. 60-day calendar milestones & landings")
    P(
        f"WA SLA <1 business hour on {WA}; labels New/Tourism/Cruise/Corporate/Employer/Quote/Won/Lost. "
        "Land paid traffic on service pages, not only homepage. Full Day 1–60 grid in PDF Appendix A."
    )
    T(
        [
            ["Day", "Platform", "Topic", "CTA"],
            ["1", "IG/FB", "Meet Neptune Quest", "WA"],
            ["8", "Meta Ads", "Mara adventure", "Lead"],
            ["9", "Google", "Safari packages", "Quote"],
            ["14", "Review", "Day-14 gate", "Decide"],
            ["30", "Review", "SQL economics", "Scale/hold"],
            ["45", "Review", "Optimize gate", "Scale/hold"],
            ["60", "Report", "Playbook", "Next 60d"],
        ]
    )
    T(
        [
            ["Landing", "Route", "Use for"],
            ["Maasai Mara Safaris", "/tourism/kenya/safaris", "Primary safari ads"],
            ["Packages", "/tourism/packages", "Beyond-safari"],
            ["Cruises", "/cruises", "Cruise education"],
            ["Corporate", "/business", "B2B travel"],
            ["Employers", "/workforce", "Recruitment (separate)"],
            ["Student", "/student", "Admitted logistics"],
        ]
    )

    H("9. Lead scripts (approval required before send)")
    P("New tourism WA: ask dates, pax, Mara/coast/both, budget band; quote in 24–48h; not instant booking.")
    P("Employer: ethical recruitment; roles/headcount/country/start; no placement or visa guarantees.")
    P("Follow-ups at 24h and 72h; booking confirmation separates deposit guidance from travel-day WA support.")
    P("Full script pack: PDF Appendix B.")

    H("10. Partnerships, KPIs, roadmap, risks, decisions")
    B("Micro-influencers + hotel/safari MOUs with disclosure and UTMs; no invented partnerships.")
    B("Leading: spend, CTR, LP visits, enquiries, SQLs, quotes. Lagging: bookings, contracts, revenue, CAC/ROAS.")
    B("Days 1–7 setup; 8–14 launch; 15–30 learn; 31–45 optimize; 46–60 convert. Gates at 14/30/45/60.")
    B("Approvals needed: budget, GA4/Pixel, WA owners, geos, LinkedIn spend, workforce claim wording.")
    B("Legal: Kenya DPA consent; no guaranteed jobs/visas; truthful pricing; influencer #ad disclosures.")
    B("Start narrow; scale only what sales can close. Do not activate ads without authorization.")

    H("11. Final recommendations")
    P(
        "Run Scenario B on Meta+Google for UK/US safari intent; keep workforce on LinkedIn organic until Scenario C; "
        "staff WhatsApp ruthlessly; deep-link service pages; review at days 14/30/45. "
        "This is a measurable acquisition sprint — not a guarantee of clients within 60 days."
    )
    set_run(d.add_paragraph().add_run("DEPLOYMENT / ADS / GITHUB PUSH: NOT AUTHORIZED"), 11, True, RGBColor(0xB4, 0x85, 0x3C))
    d.save(DOCX)
    shutil.copy2(DOCX, REPO / DOCX.name)


def main():
    build_pdf()
    build_docx()
    pages = len(PdfReader(str(PDF)).pages)
    assert PDF.exists() and DOCX.exists()
    for k, v in SCENARIOS.items():
        assert v["meta"] + v["google"] + v["li"] + v["tiktok"] == v["total"], k
    print("PDF", PDF, "pages", pages, "bytes", PDF.stat().st_size)
    print("DOCX", DOCX, "bytes", DOCX.stat().st_size)


if __name__ == "__main__":
    main()
