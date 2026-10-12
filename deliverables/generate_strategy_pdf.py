"""Generate Neptune Quest Digital Growth Strategy PDF (navy/gold brand)."""
from pathlib import Path

from reportlab.lib.pagesizes import A4
from reportlab.lib.styles import getSampleStyleSheet, ParagraphStyle
from reportlab.lib.colors import HexColor, white, black
from reportlab.lib.units import mm
from reportlab.platypus import (
    SimpleDocTemplate,
    Paragraph,
    Spacer,
    Table,
    TableStyle,
    PageBreak,
    HRFlowable,
)
from reportlab.lib.enums import TA_CENTER, TA_JUSTIFY

out = Path(__file__).resolve().parent / "NEPTUNE_QUEST_DIGITAL_GROWTH_STRATEGY.pdf"
NAVY = HexColor("#021126")
GOLD = HexColor("#B4853C")
ROYAL = HexColor("#1A3F73")
MUTED = HexColor("#5C6B7A")
OFF = HexColor("#F5F7FA")

doc = SimpleDocTemplate(
    str(out),
    pagesize=A4,
    leftMargin=18 * mm,
    rightMargin=18 * mm,
    topMargin=16 * mm,
    bottomMargin=16 * mm,
)
styles = getSampleStyleSheet()
styles.add(
    ParagraphStyle(
        name="CoverTitle",
        fontName="Times-Bold",
        fontSize=22,
        leading=26,
        textColor=white,
        alignment=TA_CENTER,
        spaceAfter=8,
    )
)
styles.add(
    ParagraphStyle(
        name="CoverSub",
        fontName="Helvetica",
        fontSize=11,
        leading=15,
        textColor=GOLD,
        alignment=TA_CENTER,
        spaceAfter=6,
    )
)
styles.add(
    ParagraphStyle(
        name="H1NQ",
        fontName="Times-Bold",
        fontSize=16,
        leading=20,
        textColor=NAVY,
        spaceBefore=14,
        spaceAfter=8,
    )
)
styles.add(
    ParagraphStyle(
        name="H2NQ",
        fontName="Times-Bold",
        fontSize=12,
        leading=16,
        textColor=ROYAL,
        spaceBefore=10,
        spaceAfter=6,
    )
)
styles.add(
    ParagraphStyle(
        name="BodyNQ",
        fontName="Helvetica",
        fontSize=9.5,
        leading=13,
        textColor=black,
        alignment=TA_JUSTIFY,
        spaceAfter=6,
    )
)
styles.add(
    ParagraphStyle(
        name="BulletNQ",
        fontName="Helvetica",
        fontSize=9.5,
        leading=12,
        textColor=black,
        leftIndent=10,
        spaceAfter=3,
    )
)
styles.add(ParagraphStyle(name="Small", fontName="Helvetica", fontSize=8, leading=10, textColor=MUTED))
styles.add(ParagraphStyle(name="Cell", fontName="Helvetica", fontSize=8, leading=10, textColor=black))
styles.add(ParagraphStyle(name="CellH", fontName="Helvetica-Bold", fontSize=8, leading=10, textColor=white))

story = []

cover = Table(
    [
        [Paragraph("NEPTUNE QUEST LIMITED", styles["CoverTitle"])],
        [
            Paragraph(
                "Digital Growth, Website Optimization &amp; Customer Acquisition Strategy",
                styles["CoverSub"],
            )
        ],
        [
            Paragraph(
                "Competitor Intelligence | Website Transformation | Marketing Strategy | 90-Day Growth Roadmap",
                styles["CoverSub"],
            )
        ],
        [Spacer(1, 8)],
        [
            Paragraph(
                "Prepared 12 October 2026 | Westlands, Nairobi | neptunequest.com",
                styles["CoverSub"],
            )
        ],
        [Paragraph("DEPLOYMENT STATUS: NOT DEPLOYED", styles["CoverSub"])],
    ],
    colWidths=[170 * mm],
)
cover.setStyle(
    TableStyle(
        [
            ("BACKGROUND", (0, 0), (-1, -1), NAVY),
            ("TOPPADDING", (0, 0), (-1, -1), 10),
            ("BOTTOMPADDING", (0, 0), (-1, -1), 10),
            ("LEFTPADDING", (0, 0), (-1, -1), 12),
            ("RIGHTPADDING", (0, 0), (-1, -1), 12),
            ("BOX", (0, 0), (-1, -1), 2, GOLD),
        ]
    )
)
story.append(Spacer(1, 30 * mm))
story.append(cover)
story.append(Spacer(1, 20 * mm))
story.append(
    Paragraph(
        "Confidential — for directors, investors and marketing leadership. "
        "Distinguishes verified facts, recommendations and modelling assumptions. "
        "No fabricated bookings, licenses, reviews or financial results.",
        styles["BodyNQ"],
    )
)
story.append(PageBreak())


def h1(t):
    story.append(Paragraph(t, styles["H1NQ"]))
    story.append(HRFlowable(width="100%", thickness=1, color=GOLD, spaceAfter=8))


def p(t):
    story.append(Paragraph(t, styles["BodyNQ"]))


def b(t):
    story.append(Paragraph("• " + t, styles["BulletNQ"]))


def table(data, widths):
    rows = []
    for i, row in enumerate(data):
        st = styles["CellH"] if i == 0 else styles["Cell"]
        rows.append([Paragraph(str(c), st) for c in row])
    t = Table(rows, colWidths=widths, repeatRows=1)
    style_cmds = [
        ("BACKGROUND", (0, 0), (-1, 0), NAVY),
        ("GRID", (0, 0), (-1, -1), 0.4, HexColor("#CCD5E0")),
        ("VALIGN", (0, 0), (-1, -1), "TOP"),
        ("LEFTPADDING", (0, 0), (-1, -1), 4),
        ("RIGHTPADDING", (0, 0), (-1, -1), 4),
        ("TOPPADDING", (0, 0), (-1, -1), 4),
        ("BOTTOMPADDING", (0, 0), (-1, -1), 4),
    ]
    for r in range(1, len(rows)):
        if r % 2 == 0:
            style_cmds.append(("BACKGROUND", (0, r), (-1, r), OFF))
    t.setStyle(TableStyle(style_cmds))
    story.append(t)
    story.append(Spacer(1, 8))


h1("1. Executive Summary")
p(
    "Neptune Quest is a Nairobi-based premium travel brand with expanding pillars in Kenya tourism, "
    "Mediterranean cruise coordination, flights, student logistics, business services and Global Workforce "
    "Solutions (ethical recruitment). The commercial objective is qualified enquiries that become quotes, "
    "bookings and contracts — not vanity traffic."
)
p(
    "Key findings: (1) The designated OneDrive neptune folder contained only a YourHomeCare research PDF used "
    "as methodological reference. (2) The React 19 + Vite / Express / Supabase architecture is appropriate for "
    "enquiry-led commerce. (3) Primary gaps are measurement, inventory honesty, trust assets and segment-specific "
    "conversion. (4) Safari competitors win on reviews, licenses and quote SLAs; OTAs win on live inventory — "
    "Neptune should own the concierge quote model honestly."
)
p(
    "Local improvements implemented (not deployed): multi-pillar homepage messaging, trust strip, inventory "
    "notices, path-aware WhatsApp, workforce form labels, RCL onboarding disclaimer, analytics event helper."
)

h1("2. Company Overview")
table(
    [
        ["Field", "Detail"],
        ["Brand", "Neptune Quest — Sail Beyond Horizons"],
        ["Base", "Westlands, Nairobi, Kenya"],
        ["Directors", "Michalis Georgiou; Mercy Simiyu"],
        ["Contact", "+254 736 850 671 · WhatsApp · sales Gmail"],
        ["Heritage", "Luxury Mediterranean cruises Africa to Europe"],
        ["Workforce", "Ethical recruitment; Cyprus placements stated; RCL onboarding in progress"],
    ],
    [40 * mm, 130 * mm],
)

h1("3. Research Methodology")
b(r"Inventory of C:\Users\USER\OneDrive\Desktop\shishivideo\neptune")
b("Repository audit of marketing-website and backend architecture")
b("Public competitor website fetches and industry search (12 Oct 2026)")
b("Explicit separation of verified facts vs recommendations vs assumptions")
p(
    "Limitation: automated fetch of neptunequest.com returned a loading shell (SPA); "
    "codebase treated as source of truth for implementation."
)

h1("4. Current Website Assessment")
table(
    [
        ["Priority", "Finding"],
        ["Critical", "No GA4/GTM wired — acquisition ROI unmeasurable"],
        ["Critical", "Catalogue can be mistaken for live booking inventory"],
        ["High", "Homepage historically cruise-first vs multi-pillar product"],
        ["High", "Partner initials risk overclaiming supplier status"],
        ["High", "Travel-centric form labels on workforce enquiries"],
        ["High", "Generic WhatsApp prefill; click not equal to lead"],
        ["Medium", "Heavy remote video/imagery; thin SEO content vs peers"],
    ],
    [28 * mm, 142 * mm],
)

h1("5. Competitor Benchmarking")
p(
    "Researched 12+ platforms including Go2Africa, SafariBookings, Annest Kenya Safaris, Imara Africa Safaris, "
    "Royal Caribbean, Booking/Expedia/Viator/GetYourGuide/Klook patterns, Skyscanner/Google Flights, and Kenya "
    "operator licensing norms. LetsGo Tours returned empty content — recorded as a limitation."
)
table(
    [
        ["Feature", "Neptune", "Gap / action"],
        ["Enquiry model", "Quote forms", "Keep; add SLA language"],
        ["Reviews", "Unverified risk", "Collect real + third-party"],
        ["Licenses", "Not prominent", "Publish approved only"],
        ["WhatsApp", "Float", "Path-aware (done locally)"],
        ["Live inventory", "Static catalogue", "Label indicative (done)"],
        ["Workforce", "Strong module", "Differentiate on LinkedIn"],
    ],
    [35 * mm, 45 * mm, 90 * mm],
)

h1("6-8. Opportunities, Segments and Positioning")
p(
    "Opportunities: Kenya safari packages; Africa-Europe cruise coordination; ethical workforce; "
    "Scam-Shield arrival; corporate groups."
)
p(
    "90-day segment priority: (1) International tourists (2) Cruise travellers (3) International employers "
    "(4) Kenyan leisure (5) Students/corporate (6) Candidates carefully."
)
p(
    'Recommended positioning: "Nairobi\'s premium partner for Kenya journeys, Mediterranean cruises and '
    'ethical global workforce solutions." Preserve navy/gold/white brand system.'
)

h1("9. Website Improvements (Local)")
b("Homepage multi-pillar value proposition + WhatsApp advisor CTA")
b("Trust strip: location, directors, 24-48h response, phone")
b("InventoryNotice on Home, Flights, Cruises")
b("whatsapp.js intents + WhatsAppFloat path awareness + analytics.js dataLayer helper")
b("QuoteForm label props for employer/candidate journeys")
b("Partners section disclaimer for Royal Caribbean Group onboarding")
p(
    "Deferred pending approval: GA4 IDs, Meta Pixel, license badges, real testimonials, payments, "
    "live GDS/cruise APIs. No Next.js migration."
)

h1("10-11. Travel and Workforce Strategies")
p(
    "Travel: lead with safari/package SEO and WhatsApp quote SLA; cruises as brand halo; "
    "never fake OTA checkout."
)
p(
    "Workforce: B2B LinkedIn + employer forms; candidate compliance (no job promises); "
    "accurate Cyprus and RCL onboarding language; mobility upsell after placement."
)

h1("12-16. Channels")
p(
    "SEO clusters: Maasai Mara, Kenya packages, cruise from Kenya, corporate travel Nairobi, "
    "ethical recruitment. Claim Google Business Profile."
)
p(
    "Social: IG/FB visual; LinkedIn B2B; TikTok/Shorts awareness with landing CTAs. "
    "Paid: start Google Search lean; scale only on qualified CPL. Partnerships: lodges, operators, "
    "universities, HR, diaspora — MOUs not invented logos."
)
p("WhatsApp ops: Business labels, saved replies, ownership, follow-ups; click is not a qualified lead.")

h1("17. Acquisition Funnel")
p(
    "Awareness to Visit to Explore to Enquiry to Qualified Lead to Quote to Follow-up to "
    "Booking/Contract to Payment to Delivery to Review/Referral. Instrument each stage after analytics approval."
)

h1("18. 90-Day Action Plan (Summary)")
table(
    [
        ["Phase", "Focus"],
        ["Days 1-30", "Conversion fixes, GBP, GA4, WA SOP, licenses, SEO outlines, partner list"],
        ["Days 31-60", "SEO publish, Meta cadence, lean ads, LinkedIn employers, video, CRO"],
        ["Days 61-90", "Scale winners, optional retargeting, referral MOUs, attribution, phase-2 specs"],
    ],
    [35 * mm, 135 * mm],
)

h1("19. Budget Scenarios (KES / 90 days)")
table(
    [
        ["Scenario", "Approx total", "Intent"],
        ["Lean", "350,000", "Learn + foundation"],
        ["Moderate", "900,000", "Balanced acquisition"],
        ["Aggressive", "2,200,000", "Scale proven channels only"],
    ],
    [35 * mm, 35 * mm, 100 * mm],
)
p(
    "Unit economics use editable assumptions (CPL, qualification, close rate, AOV, margin). "
    "These are modelling aids — not Neptune historical financials."
)

h1("20. KPI Framework")
b("Leading: service views, search submits, quote starts/completes, WA clicks, phone clicks")
b("Commercial: qualified leads, quotes issued, bookings/contracts, attributable revenue")
b("Baseline: first 30 days after GA4 goes live")

h1("21-22. Risks and Decisions")
p(
    "Risks: partner overclaim, fake-job perception, catalogue confusion, unmeasured spend, "
    "slow WA replies — mitigated by disclaimers, notices, analytics-before-scale, SLA ownership."
)
p(
    "Decisions required: deploy local fixes; primary segment bet; budget A/B/C; analytics/Pixel approval; "
    "supply licenses, office photos, real testimonials."
)

h1("23. Conclusion")
p(
    "Neptune Quest already has a credible multi-pillar product surface. Growth depends on honest conversion UX, "
    "measurement, trust assets and disciplined channel tests — not architecture theatre. Execute the 90-day plan "
    "and scale only what produces qualified commercial outcomes."
)

h1("24. References")
b("branding/BRAND.md; docs/research/*; docs/audits/*; docs/strategy/*")
b(
    "Public sources accessed 12 Oct 2026: go2africa.com, safaribookings.com, annestkenyasafaris.com, "
    "imaraafricasafaris.com, royalcaribbean.com, africansafarimag.com"
)
b("OneDrive reference PDF: YHC_DIGITAL_GROWTH_CONVERSION.pdf (YourHomeCare — method only)")
story.append(Spacer(1, 12))
story.append(Paragraph("DEPLOYMENT STATUS: NOT DEPLOYED", styles["H2NQ"]))
story.append(
    Paragraph(
        "Editable source: deliverables/NEPTUNE_QUEST_DIGITAL_GROWTH_STRATEGY.md",
        styles["Small"],
    )
)


def footer(canvas, doc_):
    canvas.saveState()
    canvas.setFillColor(NAVY)
    canvas.rect(0, 0, A4[0], 12 * mm, fill=1, stroke=0)
    canvas.setFillColor(GOLD)
    canvas.setFont("Helvetica", 8)
    canvas.drawString(18 * mm, 5 * mm, "Neptune Quest Limited — Digital Growth Strategy")
    canvas.drawRightString(A4[0] - 18 * mm, 5 * mm, f"Page {doc_.page}")
    canvas.restoreState()


doc.build(story, onFirstPage=footer, onLaterPages=footer)
print("PDF_OK", out, out.stat().st_size)
