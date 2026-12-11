# -*- coding: utf-8 -*-
"""Neptune Quest Phase 1 — Campaign Launch Pack generator (local only, no ads/publish)."""
from __future__ import annotations

import shutil
from pathlib import Path

from PIL import Image, ImageDraw, ImageFont
from openpyxl import Workbook
from openpyxl.styles import Font, PatternFill, Alignment, Border, Side
from reportlab.lib.pagesizes import A4, landscape
from reportlab.lib.styles import getSampleStyleSheet, ParagraphStyle
from reportlab.lib.colors import HexColor, black, white
from reportlab.lib.units import mm
from reportlab.platypus import SimpleDocTemplate, Paragraph, Spacer, Table, TableStyle, PageBreak, HRFlowable
from reportlab.lib.enums import TA_CENTER, TA_JUSTIFY, TA_LEFT
from docx import Document
from docx.shared import Pt, RGBColor, Cm
from docx.enum.text import WD_ALIGN_PARAGRAPH
from docx.oxml.ns import qn
from docx.oxml import OxmlElement

ROOT = Path(r"C:\Users\USER\OneDrive\Desktop\shishivideo\neptune\CAMPAIGN_LAUNCH_PACK")
REPO = Path(__file__).resolve().parents[1]
LOGO = REPO / "frontend" / "marketing-website" / "public" / "brand" / "logo-mark.png"
DATE = "13 October 2026"
WA = "+254 736 850 671"
SITE = "https://neptunequest.com"
NAVY = (2, 17, 38)
GOLD = (180, 133, 60)
ROYAL = (26, 63, 115)
OFF = (245, 247, 250)
WHITE = (255, 255, 255)

# Also copy calendar to parent neptune folder per brief
NEPTUNE_DIR = ROOT.parent


def ensure_dirs():
    dirs = [
        "01_READINESS_AUDIT",
        "02_CONTENT_CALENDAR",
        "03_SOCIAL_MEDIA_CREATIVES/instagram",
        "03_SOCIAL_MEDIA_CREATIVES/facebook",
        "03_SOCIAL_MEDIA_CREATIVES/carousels/carousel_01_five_destinations",
        "03_SOCIAL_MEDIA_CREATIVES/carousels/carousel_02_before_safari",
        "03_SOCIAL_MEDIA_CREATIVES/carousels/carousel_03_enquiry_process",
        "03_SOCIAL_MEDIA_CREATIVES/stories",
        "03_SOCIAL_MEDIA_CREATIVES/linkedin",
        "04_VIDEO_CONTENT/scripts",
        "04_VIDEO_CONTENT/storyboards",
        "04_VIDEO_CONTENT/thumbnails",
        "04_VIDEO_CONTENT/exports",
        "05_META_ADS",
        "06_GOOGLE_ADS",
        "07_WHATSAPP_SALES",
        "08_ANALYTICS",
        "09_BUDGET",
        "10_LAUNCH_APPROVAL",
    ]
    for d in dirs:
        (ROOT / d).mkdir(parents=True, exist_ok=True)


def font(size, bold=False):
    candidates = [
        "C:/Windows/Fonts/georgia.ttf" if not bold else "C:/Windows/Fonts/georgiab.ttf",
        "C:/Windows/Fonts/arial.ttf" if not bold else "C:/Windows/Fonts/arialbd.ttf",
    ]
    for c in candidates:
        if Path(c).exists():
            return ImageFont.truetype(c, size)
    return ImageFont.load_default()


def paste_logo(img, box=(40, 40), size=90):
    if LOGO.exists():
        logo = Image.open(LOGO).convert("RGBA")
        logo.thumbnail((size, size))
        img.paste(logo, box, logo)


def draw_post(path, size, title, subtitle, cta, badge="Neptune Quest"):
    img = Image.new("RGB", size, NAVY)
    draw = ImageDraw.Draw(img)
    # gold accent bar
    draw.rectangle([0, 0, size[0], 12], fill=GOLD)
    draw.rectangle([0, size[1] - 90, size[0], size[1]], fill=ROYAL)
    paste_logo(img, (36, 36), 88 if size[0] >= 1000 else 70)
    draw.text((36, 150), badge.upper(), fill=GOLD, font=font(22, True))
    # wrap title
    y = 210
    words = title.split()
    line = ""
    max_w = size[0] - 80
    for w in words:
        test = (line + " " + w).strip()
        if draw.textlength(test, font=font(54, True)) <= max_w:
            line = test
        else:
            draw.text((40, y), line, fill=WHITE, font=font(54, True))
            y += 66
            line = w
    if line:
        draw.text((40, y), line, fill=WHITE, font=font(54, True))
        y += 80
    # subtitle
    words = subtitle.split()
    line = ""
    for w in words:
        test = (line + " " + w).strip()
        if draw.textlength(test, font=font(28)) <= max_w:
            line = test
        else:
            draw.text((40, y), line, fill=(200, 210, 220), font=font(28))
            y += 36
            line = w
    if line:
        draw.text((40, y), line, fill=(200, 210, 220), font=font(28))
    draw.text((40, size[1] - 58), cta, fill=GOLD, font=font(26, True))
    draw.text((size[0] - 280, size[1] - 58), "neptunequest.com", fill=WHITE, font=font(22))
    # placeholder strip for photo
    draw.rectangle([40, size[1] - 320, size[0] - 40, size[1] - 120], outline=GOLD, width=2)
    draw.text((60, size[1] - 240), "IMAGE PLACEHOLDER", fill=GOLD, font=font(24, True))
    draw.text((60, size[1] - 200), "Insert licensed Kenya safari / office photo", fill=(180, 190, 200), font=font(20))
    img.save(path, quality=95)
    return path.name


def draw_story(path, title, prompt):
    size = (1080, 1920)
    img = Image.new("RGB", size, NAVY)
    draw = ImageDraw.Draw(img)
    draw.rectangle([0, 0, size[0], 16], fill=GOLD)
    paste_logo(img, (40, 60), 100)
    draw.text((40, 220), "STORY TEMPLATE", fill=GOLD, font=font(28, True))
    y = 300
    for line in _wrap(draw, title, font(64, True), 980):
        draw.text((40, y), line, fill=WHITE, font=font(64, True))
        y += 78
    y += 40
    for line in _wrap(draw, prompt, font(36), 980):
        draw.text((40, y), line, fill=(190, 200, 210), font=font(36))
        y += 48
    draw.rounded_rectangle([40, 1500, 1040, 1700], radius=24, outline=GOLD, width=3)
    draw.text((80, 1570), "Tap sticker / reply · WhatsApp " + WA, fill=GOLD, font=font(28, True))
    draw.text((40, 1800), "Sail Beyond Horizons", fill=WHITE, font=font(30))
    img.save(path, quality=95)
    return path.name


def _wrap(draw, text, fnt, max_w):
    words = text.split()
    lines, line = [], ""
    for w in words:
        test = (line + " " + w).strip()
        if draw.textlength(test, font=fnt) <= max_w:
            line = test
        else:
            if line:
                lines.append(line)
            line = w
    if line:
        lines.append(line)
    return lines


def create_creatives():
    ig = ROOT / "03_SOCIAL_MEDIA_CREATIVES/instagram"
    fb = ROOT / "03_SOCIAL_MEDIA_CREATIVES/facebook"
    posts = [
        ("NQ_IG_01_discover_kenya.png", "Discover Kenya", "Wildlife mornings. Coast evenings. Planned from Nairobi.", "Request a safari quote"),
        ("NQ_IG_02_maasai_mara.png", "Maasai Mara Adventure", "Share dates — advisors return an itinerary quote.", "Plan your Mara safari"),
        ("NQ_IG_03_kenya_beaches.png", "Kenya Beyond the Safari", "Diani days after the Mara — one package quote.", "Request package quote"),
        ("NQ_IG_04_wildlife.png", "Wildlife Tourism Done Right", "Quote-led. Honest. Human advisors.", "WhatsApp an advisor"),
        ("NQ_IG_05_why_neptune.png", "Why Neptune Quest", "Westlands desk. Sail Beyond Horizons.", "Meet our advisors"),
        ("NQ_IG_06_how_to_quote.png", "How to Request a Quote", "Dates · travellers · budget band · destination.", "Start your quote"),
        ("NQ_IG_07_cruise_edu.png", "Cruise Holidays Explained", "Cabin clarity before you commit.", "Cruise consultation"),
        ("NQ_IG_08_travel_tips.png", "Safari Planning Tips", "Season, packing, pace — ask us.", "Save this tip"),
        ("NQ_IG_09_company_intro.png", "Meet Neptune Quest", "Travel concierge + ethical workforce — separate journeys.", "Visit neptunequest.com"),
        ("NQ_IG_10_trust.png", "Travel Made Personal", "Not a fake instant OTA checkout.", "Talk to an advisor"),
        ("NQ_IG_11_amboseli.png", "Amboseli Views", "Elephants. Horizon. Memorable mornings.", "Safari quote"),
        ("NQ_IG_12_office.png", "Nairobi Concierge Desk", "Real office. Real WhatsApp.", "Message " + WA),
    ]
    names = []
    for fname, title, sub, cta in posts:
        names.append(draw_post(ig / fname, (1080, 1350), title, sub, cta))
        shutil.copy2(ig / fname, fb / fname.replace("_IG_", "_FB_"))
    # carousels
    c1 = ROOT / "03_SOCIAL_MEDIA_CREATIVES/carousels/carousel_01_five_destinations"
    dests = ["Maasai Mara", "Amboseli", "Diani Coast", "Nairobi Gateway", "Cultural Kenya"]
    for i, d in enumerate(dests, 1):
        draw_post(c1 / f"slide_{i:02d}_{d.lower().replace(' ', '_')}.png", (1080, 1350), d, f"Destination {i} of 5 — enquire with Neptune Quest", "Request quote", "Carousel 01")
    c2 = ROOT / "03_SOCIAL_MEDIA_CREATIVES/carousels/carousel_02_before_safari"
    tips = [
        ("Choose your season", "Migration vs green season trade-offs"),
        ("Pick your pace", "Private vs shared game drives"),
        ("Lodge band", "Mid-range vs luxury — be honest on budget"),
        ("Add the coast?", "Safari + beach is a classic arc"),
        ("Request a quote", "Dates + travellers → 24–48h options"),
    ]
    for i, (t, s) in enumerate(tips, 1):
        draw_post(c2 / f"slide_{i:02d}.png", (1080, 1350), t, s, "Safari quote", "Carousel 02")
    c3 = ROOT / "03_SOCIAL_MEDIA_CREATIVES/carousels/carousel_03_enquiry_process"
    steps = [
        ("Step 1", "Message WhatsApp or submit the form"),
        ("Step 2", "Share dates, travellers, destinations"),
        ("Step 3", "Receive indicative options"),
        ("Step 4", "Refine lodges and timing"),
        ("Step 5", "Confirm when ready — no fake checkout"),
    ]
    for i, (t, s) in enumerate(steps, 1):
        draw_post(c3 / f"slide_{i:02d}.png", (1080, 1350), t, s, "Start enquiry", "Carousel 03")
    # stories
    st = ROOT / "03_SOCIAL_MEDIA_CREATIVES/stories"
    stories = [
        ("NQ_STORY_poll_destination.png", "Where first?", "Poll: Mara or Coast?"),
        ("NQ_STORY_question_dates.png", "Got travel dates?", "Reply with your month"),
        ("NQ_STORY_enquiry_cta.png", "Ready for a quote?", "Swipe / WhatsApp " + WA),
        ("NQ_STORY_promo_framework.png", "This week", "Safari quote framework — no fake prices"),
        ("NQ_STORY_bts_office.png", "Behind the desk", "Westlands advisors at work"),
    ]
    for fname, title, prompt in stories:
        draw_story(st / fname, title, prompt)
    # linkedin
    li = ROOT / "03_SOCIAL_MEDIA_CREATIVES/linkedin"
    draw_post(li / "NQ_LI_01_company_intro.png", (1200, 627), "Neptune Quest Limited", "Nairobi travel concierge + ethical workforce solutions", "Connect · neptunequest.com", "LinkedIn")
    draw_post(li / "NQ_LI_02_corporate_travel.png", (1200, 627), "Corporate Travel Without Hassle", "Group flights & stays coordinated from Westlands", "Request a proposal", "LinkedIn")
    draw_post(li / "NQ_LI_03_workforce.png", (1200, 627), "Kenya Talent for Global Employers", "Ethical recruitment — no placement guarantees", "Employer consultation", "LinkedIn")
    # thumbnails
    th = ROOT / "04_VIDEO_CONTENT/thumbnails"
    for i, title in enumerate(
        ["Discover Kenya", "Maasai Mara", "Meet Neptune Quest", "Plan First Safari", "Cruise Explained"],
        1,
    ):
        draw_post(th / f"NQ_THUMB_V{i:02d}.png", (1080, 1920), title, "9:16 short-form thumbnail concept", "Watch · then enquire", f"Video {i}")
    # README for placeholders
    (ROOT / "03_SOCIAL_MEDIA_CREATIVES/README_CREATIVES.md").write_text(
        f"""# Social creatives status — {DATE}

## Classification
- Brand frames, typography, navy/gold layout, logo mark: **READY**
- Destination photography slots: **PARTIALLY READY** (clear IMAGE PLACEHOLDER boxes)

## Rights
Do not publish until licensed Kenya safari/office photos are inserted.
Do not present stock as Neptune Quest guest experiences.

## Dimensions
- Instagram/Facebook feed: 1080×1350
- Stories: 1080×1920
- LinkedIn: 1200×627
- Video thumbnails: 1080×1920

Logo source: frontend/marketing-website/public/brand/logo-mark.png
""",
        encoding="utf-8",
    )
    return len(posts), 3, len(stories), 3


def calendar_rows():
    # Day, Platform, pillar, audience, format, headline, caption, hashtags, CTA, destination, creative, KPI, status
    rows = []
    base = [
        (1, "Instagram+Facebook", "Brand trust", "Warm + local", "Reel+Feed", "Meet Neptune Quest",
         "Sail Beyond Horizons from Westlands, Nairobi. We plan Kenya safaris, holiday packages and cruise enquiries — quote-led, not fake instant booking. WhatsApp " + WA + ".",
         "#NeptuneQuest #KenyaTravel #Nairobi", "Follow + WhatsApp", SITE + "/about", "NQ_IG_09_company_intro.png", "Profile visits", "Ready"),
        (1, "IG/FB Stories", "Brand trust", "Followers", "Story", "Office desk", "Behind the scenes — advisors at work. Reply with your dream destination.", "#NeptuneQuest", "Reply", "WhatsApp " + WA, "NQ_STORY_bts_office.png", "Replies", "Ready"),
        (2, "Instagram+Facebook", "Tourism", "UK/US travellers", "Carousel", "5 Kenyan destinations", "Five places our travellers ask about most — Mara, Amboseli, Diani, Nairobi gateway, cultural Kenya. Save this and request a quote when dates are ready.", "#KenyaSafari #MaasaiMara #VisitKenya", "Request quote", SITE + "/tourism/kenya/safaris", "carousel_01_five_destinations/", "Saves+clicks", "Ready"),
        (2, "TikTok", "Tourism", "Discovery", "Short video", "3 Kenya destinations / 30s", "Hook: Kenya is more than one park. Cut to Mara/Amboseli/coast. CTA: link in bio for safari quote.", "#Kenya #Safari", "Link in bio", SITE + "/tourism", "script_v01", "Views→site", "Draft"),
        (3, "Instagram+Facebook", "Tourism", "Safari planners", "Feed", "Maasai Mara Adventure", "Your Maasai Mara adventure starts with dates and travellers — not a mystery price. Request an itinerary quote from Neptune Quest.", "#MaasaiMara #SafariLife", "Plan your safari", SITE + "/tourism/kenya/safaris", "NQ_IG_02_maasai_mara.png", "Outbound clicks", "Ready"),
        (3, "LinkedIn", "Workforce", "Employers HR", "Post+graphic", "Ethical recruitment intro", "Neptune Quest supports verified international employers seeking screened Kenyan talent — with a transparent process and no placement or visa guarantees. Open to a 15-minute process overview?", "#Recruitment #KenyaTalent #Hospitality", "Consultation", SITE + "/workforce", "NQ_LI_03_workforce.png", "Comments/DM", "Ready"),
        (4, "Instagram+Facebook", "Tourism", "Holiday planners", "Feed", "Kenya beaches", "Safari mornings. Coast evenings. Ask us for a safari + beach package quote.", "#Diani #KenyaHoliday", "Package quote", SITE + "/tourism/packages", "NQ_IG_03_kenya_beaches.png", "Clicks", "Ready"),
        (4, "IG/FB Stories", "Tourism", "Followers", "Story poll", "Mara or Coast?", "Poll sticker: Mara first or Coast first?", "#Kenya", "Poll", SITE + "/tourism", "NQ_STORY_poll_destination.png", "Poll votes", "Ready"),
        (5, "Instagram+Facebook", "Customer education", "Considerers", "Carousel", "Before booking a safari", "Season, pace, lodge band, coast add-on, then quote. Carousel saves headaches.", "#SafariTips", "Safari quote", SITE + "/tourism/kenya/safaris", "carousel_02_before_safari/", "Saves", "Ready"),
        (5, "YouTube Shorts", "Tourism", "Search learners", "Short", "How to plan first safari", "On-screen: 1 Dates 2 Destinations 3 Budget band 4 Quote. CTA in description.", "#Safari", "Request quote", SITE + "/request-quote?type=safari", "script_v04", "Views", "Draft"),
        (6, "Instagram+Facebook", "Brand trust", "Warm traffic", "Feed", "How quoting works", "Five clear steps from WhatsApp to confirmation — no fake checkout.", "#TravelAdvisor", "Start enquiry", SITE + "/request-quote?type=safari", "carousel_03_enquiry_process/", "Form starts", "Ready"),
        (6, "LinkedIn", "Corporate travel", "KE corporates", "Post+graphic", "Corporate travel calm", "Conference and team travel coordinated from Nairobi. Request a corporate proposal.", "#CorporateTravel #Kenya", "Proposal", SITE + "/business", "NQ_LI_02_corporate_travel.png", "DMs", "Ready"),
        (7, "Instagram+Facebook", "Cruise", "KE+UK considerers", "Feed", "Cruise holidays explained", "Cabin types first. Supplier-confirmed options only. Ask for a cruise consultation.", "#CruiseTravel", "Cruise consult", SITE + "/cruises", "NQ_IG_07_cruise_edu.png", "Page visits", "Ready"),
        (7, "IG/FB Stories", "Conversion", "Engagers", "Story CTA", "Ready for a quote?", "Reply DATE + TRAVELLERS for a same-day acknowledgement.", "#NeptuneQuest", "WhatsApp", "WhatsApp " + WA, "NQ_STORY_enquiry_cta.png", "WA starts", "Ready"),
        (8, "Instagram+Facebook", "Tourism", "UK/US", "Reel concept", "Discover Kenya 20–30s", "Wildlife + landscapes montage concept — insert licensed clips. Caption: Discover Kenya with a Nairobi concierge.", "#DiscoverKenya", "Safari quote", SITE + "/tourism", "script_v01", "Video views", "Draft"),
        (8, "Meta Ads (DRAFT ONLY)", "Tourism paid", "UK adults", "Paid", "Discover Kenya — UK", "DRAFT ONLY — do not activate. See 05_META_ADS.", "#n/a", "Request Safari Quote", SITE + "/tourism/kenya/safaris", "META_A creatives", "SQL", "Blocked"),
        (9, "Instagram+Facebook", "Tourism", "Safari planners", "Feed", "Wildlife tourism", "Honest planning from Nairobi advisors. Request a quote when ready.", "#WildlifeTravel", "WhatsApp", "WhatsApp safari intent", "NQ_IG_04_wildlife.png", "Messages", "Ready"),
        (9, "Google Ads (DRAFT ONLY)", "Tourism paid", "Search UK/US", "Search RSA", "Kenya safari packages", "DRAFT ONLY — see 06_GOOGLE_ADS. Do not upload without approval.", "#n/a", "Request quote", SITE + "/tourism/kenya/safaris", "RSA set", "Conv", "Blocked"),
        (10, "Instagram+Facebook", "Tips", "Planners", "Feed", "Safari planning tips", "Packing, seasons, pace — save this and message us with questions.", "#TravelTips #Kenya", "Save + ask", SITE + "/tourism/kenya/safaris", "NQ_IG_08_travel_tips.png", "Saves", "Ready"),
        (10, "TikTok", "Cruise", "Discovery", "Short", "Cabin types 20s", "Interior vs balcony explained — then enquire. No fake prices.", "#Cruise", "Link/WA", SITE + "/cruises", "script_v05", "Views", "Draft"),
        (11, "Instagram+Facebook", "Brand trust", "All", "Feed", "Why travel with us", "Concierge-style quoting. Real WhatsApp. Westlands base.", "#NeptuneQuest", "Meet us", SITE + "/about", "NQ_IG_05_why_neptune.png", "About visits", "Ready"),
        (11, "LinkedIn", "Workforce", "Hospitality HR", "Post", "Hospitality hiring process", "Three ethical steps for employers. No guaranteed visas. Conversation-first.", "#HospitalityJobs #EthicalRecruitment", "Employer form", SITE + "/workforce/industries/hospitality", "NQ_LI_03_workforce.png", "Profile clicks", "Ready"),
        (12, "Instagram+Facebook", "Tourism", "US/UK", "Feed", "Amboseli views", "Elephants and horizon lines — ask about Amboseli in your safari quote.", "#Amboseli", "Safari quote", SITE + "/tourism/kenya/safaris", "NQ_IG_11_amboseli.png", "Clicks", "Ready"),
        (12, "IG/FB Stories", "Conversion", "Followers", "Story Q", "Got travel dates?", "Question sticker: which month?", "#KenyaSafari", "Reply", "WhatsApp", "NQ_STORY_question_dates.png", "Replies", "Ready"),
        (13, "Instagram+Facebook", "Brand trust", "Local+warm", "Feed", "Nairobi desk", "Message " + WA + " — humans answer on business hours.", "#Nairobi", "WhatsApp", "WhatsApp", "NQ_IG_12_office.png", "WA clicks", "Ready"),
        (13, "YouTube Shorts", "Cruise", "Considerers", "Short", "Cruise holidays explained", "Script V5 — education then CTA to /cruises.", "#Cruise", "Consult", SITE + "/cruises", "script_v05", "Views", "Draft"),
        (14, "Instagram+Facebook", "Conversion", "Warm", "Feed", "Request your quote", "Dates · travellers · budget band. We reply with options in 24–48 hours.", "#RequestQuote", "Submit quote", SITE + "/request-quote?type=safari", "NQ_IG_06_how_to_quote.png", "Form submits", "Ready"),
        (14, "Internal", "Ops", "Management", "Review", "Day-14 gate", "Review organic + draft ads readiness. Do not activate paid without approval checklist.", "#n/a", "Decide", "Dashboard", "n/a", "Decision", "Ready"),
    ]
    for r in base:
        rows.append(r)
    # daily story prompts days 1-14 already partly covered — add remaining explicit daily prompts
    for day in range(1, 15):
        if not any(x[0] == day and "Stories" in x[1] for x in rows):
            rows.append(
                (
                    day,
                    "IG/FB Stories",
                    "Engagement",
                    "Followers",
                    "Story",
                    f"Day {day} story prompt",
                    f"Quick story: show one Kenya tip or office moment. CTA: reply or WhatsApp {WA}.",
                    "#NeptuneQuest",
                    "Reply",
                    "WhatsApp",
                    "NQ_STORY_promo_framework.png",
                    "Replies",
                    "Ready",
                )
            )
    return rows


def write_calendar():
    rows = calendar_rows()
    headers = [
        "Day", "Platform", "Content pillar", "Target audience", "Content format", "Headline",
        "Caption", "Hashtags", "CTA", "Destination", "Creative", "KPI", "Status",
    ]
    wb = Workbook()
    ws = wb.active
    ws.title = "14-Day Calendar"
    head_fill = PatternFill("solid", fgColor="021126")
    head_font = Font(color="FFFFFF", bold=True, size=10)
    thin = Border(
        left=Side(style="thin", color="CCD5E0"),
        right=Side(style="thin", color="CCD5E0"),
        top=Side(style="thin", color="CCD5E0"),
        bottom=Side(style="thin", color="CCD5E0"),
    )
    for c, h in enumerate(headers, 1):
        cell = ws.cell(1, c, h)
        cell.fill = head_fill
        cell.font = head_font
        cell.alignment = Alignment(wrap_text=True, vertical="center")
    for r_i, row in enumerate(rows, 2):
        for c_i, val in enumerate(row, 1):
            cell = ws.cell(r_i, c_i, val)
            cell.alignment = Alignment(wrap_text=True, vertical="top")
            cell.border = thin
            cell.font = Font(size=9)
    widths = [6, 18, 14, 14, 12, 22, 50, 28, 16, 36, 28, 14, 10]
    for i, w in enumerate(widths, 1):
        ws.column_dimensions[chr(64 + i) if i <= 26 else "A"].width = w
    # fix columns beyond Z simply
    from openpyxl.utils import get_column_letter
    for i, w in enumerate(widths, 1):
        ws.column_dimensions[get_column_letter(i)].width = w
    ws.row_dimensions[1].height = 28
    xlsx_path = ROOT / "02_CONTENT_CALENDAR/NEPTUNE_14_DAY_CONTENT_CALENDAR.xlsx"
    wb.save(xlsx_path)
    shutil.copy2(xlsx_path, NEPTUNE_DIR / xlsx_path.name)

    # PDF version
    pdf_path = ROOT / "02_CONTENT_CALENDAR/NEPTUNE_14_DAY_CONTENT_CALENDAR.pdf"
    styles = getSampleStyleSheet()
    styles.add(ParagraphStyle("H", fontName="Times-Bold", fontSize=14, textColor=HexColor("#021126"), spaceAfter=8))
    styles.add(ParagraphStyle("C", fontName="Helvetica", fontSize=6.5, leading=8, textColor=black))
    styles.add(ParagraphStyle("CH", fontName="Helvetica-Bold", fontSize=6.5, leading=8, textColor=white))
    story = [Paragraph("Neptune Quest — 14-Day Content Calendar (Phase 1)", styles["H"]),
             Paragraph(f"Prepared {DATE}. Status: drafts/ready creatives. Publishing NOT AUTHORIZED.", styles["C"]),
             Spacer(1, 6)]
    data = [[Paragraph(h, styles["CH"]) for h in ["Day", "Platform", "Pillar", "Format", "Headline", "CTA", "Creative", "Status"]]]
    for r in rows:
        data.append([Paragraph(str(x), styles["C"]) for x in [r[0], r[1], r[2], r[4], r[5], r[8], r[10], r[12]]])
    # chunk tables
    for start in range(0, len(data) - 1, 12):
        chunk = [data[0]] + data[1 + start : 1 + start + 12]
        t = Table(chunk, colWidths=[12*mm, 32*mm, 22*mm, 18*mm, 45*mm, 28*mm, 40*mm, 18*mm], repeatRows=1)
        t.setStyle(TableStyle([
            ("BACKGROUND", (0, 0), (-1, 0), HexColor("#021126")),
            ("GRID", (0, 0), (-1, -1), 0.3, HexColor("#CCD5E0")),
            ("VALIGN", (0, 0), (-1, -1), "TOP"),
            ("ROWBACKGROUNDS", (0, 1), (-1, -1), [white, HexColor("#F5F7FA")]),
        ]))
        story.append(t)
        story.append(Spacer(1, 8))
        if start + 12 < len(data) - 1:
            story.append(PageBreak())
    doc = SimpleDocTemplate(str(pdf_path), pagesize=landscape(A4), leftMargin=10*mm, rightMargin=10*mm, topMargin=10*mm, bottomMargin=10*mm)
    doc.build(story)
    shutil.copy2(pdf_path, NEPTUNE_DIR / pdf_path.name)
    return len(rows), xlsx_path, pdf_path


def write_videos():
    scripts = [
        ("V01_Discover_Kenya.md", "Discover Kenya", "20–30s",
         "Hook: Kenya hits different. VO: Wildlife plains, coast light, Nairobi planning. CTA: Request a safari quote with Neptune Quest."),
        ("V02_Maasai_Mara.md", "Your Maasai Mara Adventure", "20–30s",
         "Hook: Your Mara trip starts with a quote. VO: Share dates and travellers. CTA: Plan your Kenya safari."),
        ("V03_Meet_Neptune.md", "Meet Neptune Quest", "30–45s",
         "Hook: Real advisors in Westlands. VO: Safaris, packages, cruises, corporate — quote-led. Workforce separate. CTA: WhatsApp " + WA),
        ("V04_Plan_First_Safari.md", "How to Plan Your First Safari", "30–45s",
         "Hook: First safari? Keep it simple. Steps: dates, destination, budget band, quote. CTA: /request-quote?type=safari"),
        ("V05_Cruise_Explained.md", "Cruise Holidays Explained", "30–45s",
         "Hook: Cabin confusion is normal. VO: Interior vs balcony. Supplier confirm before deals. CTA: Cruise consultation."),
    ]
    out = ROOT / "04_VIDEO_CONTENT/scripts"
    for fname, title, dur, synopsis in scripts:
        (out / fname).write_text(
            f"""# {title}
**Duration:** {dur} · **Format:** 9:16 · **Status:** SCRIPT READY / MP4 EXPORT BLOCKED (no licensed footage batch yet)
**Date:** {DATE}

## Synopsis
{synopsis}

## Voice-over
{synopsis}

## Shot list
1. Brand open (logo on navy, 1s)
2. Destination / process B-roll placeholders (licensed only)
3. On-screen captions matching steps
4. End card: CTA + neptunequest.com + WhatsApp {WA}

## On-screen captions
- Match hook + 3 beat lines + final CTA

## Music direction
- Soft cinematic Afro-ambient or licensed travel bed; no copyrighted pop without license

## Transitions
- Hard cuts every 2–3s; final 1s hold on CTA

## Thumbnail
- See 04_VIDEO_CONTENT/thumbnails/

## Platform captions
**IG/TikTok/Shorts:** {synopsis}  
CTA: Request quote · {SITE}

## Export
- Target file: 04_VIDEO_CONTENT/exports/{fname.replace('.md','.mp4')}
- **BLOCKED** until licensed clips + voice recording approved
""",
            encoding="utf-8",
        )
        # storyboard text
        (ROOT / "04_VIDEO_CONTENT/storyboards" / fname.replace(".md", "_storyboard.md")).write_text(
            f"""# Storyboard — {title}
| Time | Visual | Audio | Caption |
|---|---|---|---|
| 0–3s | Logo / navy | Music bed | {title} |
| 3–12s | Destination placeholders | VO hook | Key beat |
| 12–25s | Process / advisors | VO body | Steps |
| Final | CTA card | VO CTA | Request quote |
""",
            encoding="utf-8",
        )
    (ROOT / "04_VIDEO_CONTENT/exports/EXPORTS_STATUS.md").write_text(
        "No MP4 exports produced. Reason: licensed source footage not assembled in this session.\n"
        "Scripts + storyboards + thumbnails are READY for production.\n",
        encoding="utf-8",
    )
    return 5, 0


def write_meta_google_budget():
    (ROOT / "05_META_ADS/META_CAMPAIGN_A.md").write_text(
        f"""# META CAMPAIGN A — Discover Kenya (DRAFT — DO NOT ACTIVATE)
Date: {DATE}

## Naming
`NQ_META_A_DiscoverKenya_UK_Leads_2026Q4`

## Objective
Leads / Messages (Click-to-WhatsApp or Instant Form) — generate qualified Kenya safari/holiday enquiries.

## Audience hypothesis
Adults 28–55 in **United Kingdom** with interests related to travel, safaris, wildlife tourism, Kenya (subject to current Meta interest availability & policy).

## Geo
United Kingdom only for first test.

## Placements
Advantage+ or Feed + Instagram Reels/Stories (exclude Audience Network initially).

## Creative variations
1. Wildlife-focused — `NQ_IG_04_wildlife.png` + Reel concept V01
2. Destination-focused — `NQ_IG_01_discover_kenya.png`
3. Safari experience carousel — `carousel_01_five_destinations/`

## Copy
**Primary:** Discover Kenya with a Nairobi concierge. Share dates and travellers — Neptune Quest returns a clear safari quote.
**Headline:** Request a Safari Quote
**Description:** Quote-led planning from Westlands, Nairobi.
**CTA button:** Get quote / Send message

## Landing
{SITE}/tourism/kenya/safaris
UTM: `utm_source=meta&utm_medium=paid&utm_campaign=discover_kenya_uk&utm_content={{ad_name}}`

## Budget (proposed)
From 14-day test envelope — see 09_BUDGET. Approx Meta share of first 14 days.

## Optimization
Highest-intent: messaging/leads. Do **not** optimize to cheap link clicks alone.

## Measurement
Enquiries, SQLs, quotes — not vanity CTR.

## Approval checklist
- [ ] Budget approved
- [ ] Pixel/privacy approved OR message campaigns without Pixel
- [ ] Creatives with licensed images
- [ ] WA staffing SLA confirmed
- [ ] Landing page live (or approved local deploy)

**STATUS: DRAFT / NOT ACTIVATED**
""",
        encoding="utf-8",
    )
    (ROOT / "05_META_ADS/META_CAMPAIGN_B.md").write_text(
        f"""# META CAMPAIGN B — Kenya Safari Experience (DRAFT — DO NOT ACTIVATE)
Date: {DATE}

## Naming
`NQ_META_B_KenyaSafari_US_Leads_2026Q4`

## Objective
Qualified safari enquiries from **United States**.

## Audience hypothesis
Adults 28–55 US; safari / wildlife / Africa travel interests (verify in Ads Manager).

## Creatives
1. Maasai Mara — `NQ_IG_02_maasai_mara.png`
2. Kenya holiday — `NQ_IG_03_kenya_beaches.png`
3. Tailored itinerary — `NQ_IG_06_how_to_quote.png`

## Copy
**Primary:** Plan your Kenya safari with advisors in Nairobi. Tell us dates and travellers — we reply with itinerary options.
**Headline:** Plan Your Kenya Safari
**CTA:** Get quote

## Landing
{SITE}/tourism/kenya/safaris
UTM: `utm_source=meta&utm_medium=paid&utm_campaign=kenya_safari_us&utm_content={{ad_name}}`

## Notes
Keep separate from Campaign A for geo learning. Do not mix workforce creatives.

**STATUS: DRAFT / NOT ACTIVATED**
""",
        encoding="utf-8",
    )
    # Meta xlsx
    wb = Workbook()
    ws = wb.active
    ws.title = "Ad Copy"
    ws.append(["Campaign", "Ad name", "Headline", "Primary text", "Description", "CTA", "Creative", "Landing", "UTM", "Status"])
    ws.append(["A UK", "A_Wildlife", "Request a Safari Quote", "Discover Kenya with a Nairobi concierge…", "Westlands advisors", "Get quote", "NQ_IG_04_wildlife.png", f"{SITE}/tourism/kenya/safaris", "utm_campaign=discover_kenya_uk", "Draft"])
    ws.append(["A UK", "A_Destination", "Request a Safari Quote", "Wildlife mornings. Coast evenings…", "Quote-led travel", "Get quote", "NQ_IG_01_discover_kenya.png", f"{SITE}/tourism/kenya/safaris", "utm_campaign=discover_kenya_uk", "Draft"])
    ws.append(["A UK", "A_Carousel", "Request a Safari Quote", "Five Kenya destinations travellers love…", "Save & enquire", "Get quote", "carousel_01", f"{SITE}/tourism/kenya/safaris", "utm_campaign=discover_kenya_uk", "Draft"])
    ws.append(["B US", "B_Mara", "Plan Your Kenya Safari", "Maasai Mara itineraries — request a quote…", "Nairobi desk", "Get quote", "NQ_IG_02_maasai_mara.png", f"{SITE}/tourism/kenya/safaris", "utm_campaign=kenya_safari_us", "Draft"])
    ws.append(["B US", "B_Holiday", "Plan Your Kenya Safari", "Safari + beach holiday experiences…", "Package options", "Get quote", "NQ_IG_03_kenya_beaches.png", f"{SITE}/tourism/kenya/safaris", "utm_campaign=kenya_safari_us", "Draft"])
    ws.append(["B US", "B_Itinerary", "Plan Your Kenya Safari", "Tailored safari itinerary — dates first…", "24–48h options", "Get quote", "NQ_IG_06_how_to_quote.png", f"{SITE}/tourism/kenya/safaris", "utm_campaign=kenya_safari_us", "Draft"])
    wb.save(ROOT / "05_META_ADS/AD_COPY_AND_TARGETING.xlsx")

    (ROOT / "06_GOOGLE_ADS/GOOGLE_SEARCH_CAMPAIGN.md").write_text(
        f"""# Google Search — NQ_Kenya_Safari_International_Search (DRAFT)
Date: {DATE}

## Objective
Website leads / quote form submissions for Kenya safari intent.

## Geo
Start **United Kingdom only** if 14-day test budget is tight; add US only if Meta+UK Search are staffed.
Language: English.

## Bid strategy
Maximize conversions (if conversion tracking approved) else Maximize clicks with manual CPC ceiling during learning — confirm in UI. **No CPC forecasts invented.**

## Daily budget (proposed)
See 09_BUDGET (~KES 300/day Google share of 14-day test).

## Ad groups
1. Kenya Safari Packages
2. Maasai Mara Safari
3. Private / Tailormade Kenya Safari

## Example keywords (research starters — validate in Keyword Planner)
- kenya safari packages
- kenya safari holiday
- maasai mara safari
- maasai mara safari packages
- private kenya safari
- kenya wildlife holiday
- kenya safari itinerary

Match: phrase + exact for core; careful broad.

## Negatives
free, job, jobs, visa, cheap tickets, pdf, wikipedia, salary, recruitment, cruise ship jobs

## RSA headlines (≤30 chars each — draft)
- Kenya Safari Quote Desk
- Maasai Mara Itineraries
- Plan Kenya With Advisors
- Nairobi-Based Concierge
- Request Safari Options
- Wildlife Holiday Planning
- Quote in 24–48 Hours
- Not Instant OTA Booking
- Westlands Travel Advisors
- Safari + Beach Packages
- Neptune Quest Safaris
- Honest Quote-Led Travel
- UK Travellers Welcome
- Tailor Your Kenya Trip
- Start Your Safari Quote

## Descriptions (≤90 chars)
- Share dates and travellers. Nairobi advisors return safari options — no fake checkout.
- Maasai Mara and Kenya wildlife holidays planned with clear quotes from Neptune Quest.

## Landing
{SITE}/tourism/kenya/safaris
UTM: `utm_source=google&utm_medium=cpc&utm_campaign=kenya_safari_search&utm_content={{creative}}`

## Conversion actions
submit_quote, click_whatsapp (if measurable), phone_click — only after GA4 approval.

**STATUS: DRAFT / NOT UPLOADED / NOT ACTIVATED**
""",
        encoding="utf-8",
    )
    wb2 = Workbook()
    ws2 = wb2.active
    ws2.title = "Keywords"
    ws2.append(["Ad group", "Keyword", "Match", "Landing", "Negative?"])
    for kw in ["kenya safari packages", "kenya safari holiday", "kenya wildlife holiday", "kenya safari itinerary"]:
        ws2.append(["Kenya Safari Packages", kw, "Phrase", f"{SITE}/tourism/kenya/safaris", "No"])
    for kw in ["maasai mara safari", "maasai mara safari packages", "maasai mara tour"]:
        ws2.append(["Maasai Mara Safari", kw, "Phrase", f"{SITE}/tourism/kenya/safaris", "No"])
    for kw in ["private kenya safari", "tailormade kenya safari"]:
        ws2.append(["Private Kenya Safari", kw, "Phrase", f"{SITE}/tourism/kenya/safaris", "No"])
    for neg in ["free", "job", "jobs", "visa", "salary", "recruitment", "wikipedia"]:
        ws2.append(["Campaign negatives", neg, "Broad neg", "", "Yes"])
    ws3 = wb2.create_sheet("RSA")
    ws3.append(["Headline", "Description", "Path1", "Path2"])
    for h in ["Kenya Safari Quote Desk", "Maasai Mara Itineraries", "Plan Kenya With Advisors", "Request Safari Options", "Nairobi-Based Concierge"]:
        ws3.append([h, "Share dates & travellers for a clear safari quote from Neptune Quest.", "Safaris", "Kenya"])
    wb2.save(ROOT / "06_GOOGLE_ADS/KEYWORDS_AND_AD_COPY.xlsx")

    # Budget
    wb3 = Workbook()
    b = wb3.active
    b.title = "14-Day Test"
    b.append(["Item", "KES", "Notes"])
    b.append(["Scenario B full 60-day media", 60000, "Proposed — not approved"])
    b.append(["Meta 60-day share", 42000, "Proposed allocation"])
    b.append(["Google 60-day share", 18000, "Proposed allocation"])
    b.append(["First 14-day test media cap", 14000, "≈23% of Scenario B — controlled test"])
    b.append(["14d Meta cap", 9800, "70% of 14d"])
    b.append(["14d Google cap", 4200, "30% of 14d"])
    b.append(["Approx Meta daily cap", 700, "9800/14"])
    b.append(["Approx Google daily cap", 300, "4200/14"])
    b.append(["Production/tools/VAT/FX", "Separate", "Not included in media"])
    b.append(["Pause if", "—", "Zero SQL after learning + spend; SLA breach; policy risk"])
    b.append(["Scale if", "—", "SQL quality holds; WA SLA met; ≤20–30% increases"])
    wb3.save(ROOT / "09_BUDGET/14_DAY_AD_TEST_BUDGET.xlsx")


def write_whatsapp_analytics_linkedin():
    doc = Document()
    doc.add_heading("Neptune Quest — WhatsApp Message Templates", 0)
    p = doc.add_paragraph(f"Date: {DATE} · Number: {WA} · DO NOT SEND without authorization")
    templates = [
        ("1. New safari enquiry", f"Hello {{{{name}}}} — thanks for contacting Neptune Quest ({WA}). For your safari quote: preferred dates, travellers, Mara/coast/both, budget band? We respond in 24–48 hours. This is a quote request, not instant booking."),
        ("2. New cruise enquiry", "Thanks for your cruise interest. Share travel month, cabin preference, and passenger count — we’ll outline options coordinated from Nairobi. Supplier confirmation required before final fares."),
        ("3. Request for more details", "To proceed we still need: {missing fields}. Reply anytime — we’re here on business hours (08:00–18:00 EAT)."),
        ("4. Quotation acknowledgement", "We’ve received everything needed and are preparing your options. Expect a quote outline within 24–48 hours."),
        ("5. Quotation delivery", "Here is your indicative outline for {{dates}} / {{pax}}. Options pending supplier confirmation. Prefer mid-range or luxury lodge band next?"),
        ("6. Follow-up 24h", "Following up on your enquiry — any questions on dates or budget? Happy to adjust once."),
        ("7. Follow-up 72h", "Checking in on the quote we shared. Shall we revise destinations or lodge level?"),
        ("8. Customer ready to book", "Great — next we’ll confirm supplier availability and share booking steps / deposit guidance on email."),
        ("9. Customer not ready", "No problem. We’ll keep your notes on file. Reply when dates firm up — no pressure."),
        ("10. Post-trip review request", "Welcome back — if you consent, a short review helps other travellers. Reply YES and we’ll send a private link. Thank you."),
    ]
    for title, body in templates:
        doc.add_heading(title, level=2)
        doc.add_paragraph(body)
    doc.add_heading("Lead statuses (ops)", level=2)
    doc.add_paragraph("New → Contacted → Qualified → Quote Preparing → Quote Sent → Follow-up → Won / Lost")
    doc.add_paragraph("Map to existing DB enum where possible: pending, contacted, quoted, accepted, booked, cancelled. Use adminNotes/intermediaryNotes for Qualified / Quote Preparing / Follow-up until schema extended.")
    doc.save(ROOT / "07_WHATSAPP_SALES/WHATSAPP_MESSAGE_TEMPLATES.docx")

    # Lead workflow PDF
    styles = getSampleStyleSheet()
    styles.add(ParagraphStyle("H1", fontName="Times-Bold", fontSize=13, textColor=HexColor("#021126"), spaceAfter=6))
    styles.add(ParagraphStyle("B", fontName="Helvetica", fontSize=9, leading=12, alignment=TA_JUSTIFY, spaceAfter=4))
    story = []
    story.append(Paragraph("Lead Management Workflow — Neptune Quest", styles["H1"]))
    story.append(Paragraph(f"Prepared {DATE}. Response target: &lt;1 business hour (requires staffing approval).", styles["B"]))
    story.append(Paragraph("Flow: New → Contacted → Qualified → Quote Preparing → Quote Sent → Follow-up → Won/Lost.", styles["B"]))
    story.append(Paragraph("Owners: named sales lead + backup on WhatsApp and sales email. Labels in WhatsApp Business. Weekly lost-lead review.", styles["B"]))
    story.append(Paragraph("Backend: Express `/api/leads` + Sequelize Lead model. SMTP notification when configured. Do not enable live WhatsApp Cloud API without authorization.", styles["B"]))
    SimpleDocTemplate(str(ROOT / "07_WHATSAPP_SALES/LEAD_MANAGEMENT_WORKFLOW.pdf"), pagesize=A4).build(story)

    (ROOT / "08_ANALYTICS/TRACKING_AUDIT.md").write_text(
        f"""# Tracking Audit — {DATE}

| Item | Local code | Production | Status |
|---|---|---|---|
| dataLayer helper `trackEvent` | Yes (`src/utils/analytics.js`) | Unknown / likely absent | PARTIALLY READY |
| GA4 measurement ID | Not installed (needs `VITE_GA_MEASUREMENT_ID` + approval) | Not verified | BLOCKED (approval) |
| GTM | Not present | Not verified | BLOCKED |
| Meta Pixel | Not present | Not verified | BLOCKED (approval) |
| Google Search Console | N/A in repo | Unknown | BLOCKED |
| Quote form events | `start_quote` / `submit_quote` names defined; submit fires | Depends on deploy | PARTIALLY READY |
| WhatsApp click events | `click_whatsapp` via float + improved CTAs | Depends on deploy | PARTIALLY READY |
| UTM handling | Manual UTMs in ad drafts; site does not rewrite UTMs | — | PARTIALLY READY |
| Lead source fields | Not first-class on Lead model | — | PARTIALLY READY / gap |
| Consent / Privacy | Privacy page exists; cookie banner not full CMP | — | PARTIALLY READY |

**Do not report events as collected until GA4/Pixel approved and verified in debug.**
""",
        encoding="utf-8",
    )
    (ROOT / "08_ANALYTICS/CONVERSION_EVENT_PLAN.md").write_text(
        f"""# Conversion Event Plan — {DATE}

| Event | Trigger | Type |
|---|---|---|
| view_service | Service page view | Leading |
| view_safari_package | Safari detail view | Leading |
| start_quote | Quote form focus/start | Leading |
| submit_quote | Successful lead POST | Leading |
| click_whatsapp | WA CTA click | Leading (≠ SQL) |
| submit_contact | Contact forms | Leading |
| qualified_lead | Sales marks SQL | Sales |
| quote_sent | Sales sends quote | Sales |
| booking_confirmed | Booking confirmed | Lagging |

Implementation note: helper uses `window.dataLayer` + optional `gtag`. Production IDs require management approval.
""",
        encoding="utf-8",
    )

    (ROOT / "03_SOCIAL_MEDIA_CREATIVES/linkedin/LINKEDIN_B2B_PACK.md").write_text(
        f"""# LinkedIn B2B Pack (Organic) — {DATE}
**STATUS: READY drafts — publishing NOT AUTHORIZED**

## Profile optimization checklist
- [ ] Company name: Neptune Quest Limited
- [ ] Logo + cover (navy/gold)
- [ ] Website: {SITE}
- [ ] Tagline: Sail Beyond Horizons
- [ ] About: travel concierge + ethical workforce (separate)
- [ ] Location: Westlands, Nairobi
- [ ] CTA button: Visit website / Contact
- [ ] Page ownership verified

## Three posts
See calendar Days 3, 6, 11 + graphics NQ_LI_01/02/03.

## Employer outreach (DO NOT SEND without approval)
"Hello — Neptune Quest helps verified employers access screened Kenyan talent ethically. We do not guarantee placements or visas. Open to a 15-minute process overview?"

## Company introduction
"Neptune Quest Limited is a Nairobi-based travel concierge and ethical workforce solutions firm. Tourism enquiries and employer recruitment are handled on separate journeys."

## Partnership proposal outline
1. Parties & purpose
2. Referral / co-marketing scope
3. Compliance boundaries
4. Measurement (UTMs)
5. Term & termination
""",
        encoding="utf-8",
    )

    (ROOT / "10_LAUNCH_APPROVAL/SOCIAL_PROFILE_OPTIMIZATION.md").write_text(
        f"""# Social Profile Optimization — drafts only ({DATE})

## Bios (do not publish without approval)

**Instagram/Facebook:** Neptune Quest · Sail Beyond Horizons · Kenya safaris, holidays & cruise planning from Nairobi · Quote-led · WhatsApp {WA} · {SITE}

**TikTok:** Kenya travel planning from Nairobi · Safaris & holidays · Quote not fake checkout · {SITE}

**LinkedIn:** Neptune Quest Limited — Travel concierge & ethical workforce solutions · Westlands, Nairobi

**YouTube:** Neptune Quest — Kenya travel education & cruise explainers

**GBP:** Neptune Quest Limited · Travel Agency · Westlands, Nairobi · {WA} · {SITE}

Live account edits: NOT AUTHORIZED in this phase.
""",
        encoding="utf-8",
    )


def write_readiness_and_reports(stats):
    audit_md = ROOT / "01_READINESS_AUDIT/CAMPAIGN_LAUNCH_READINESS_AUDIT.md"
    audit_md.write_text(
        f"""# Campaign Launch Readiness Audit
**Date:** {DATE}  
**Company:** Neptune Quest Limited  
**Scope:** Phase 1 — 14-day preparation (local)

## Summary verdict
**Paid advertising: NOT READY TO ACTIVATE** until enquiry persistence is verified against a live/local API, GA4/Pixel approved (or consciously run message-only), licensed photos inserted into creatives, and WA SLA staffed.

## Component matrix

| Area | Local | Production | Notes | Status |
|---|---|---|---|---|
| Homepage | Implemented + prior conversion fixes | May lag local | Multi-pillar + WA | Working locally |
| Safari list `/tourism/kenya/safaris` | Improved: headline, InventoryNotice, quote steps, FAQ, QuoteForm, WA | Unknown deploy | Primary ad LP | Working locally / untested prod |
| Packages `/tourism/packages` | Exists | Unknown | Secondary LP | Working locally |
| Cruises `/cruises` | Exists + honesty messaging prior | Unknown | Organic focus | Working locally |
| Request quote `/request-quote` | Improved: `?type=safari|cruise|packages` | Unknown | Campaign compatible | Working locally |
| QuoteForm validation | Client-side required fields | Depends API | submitLead | Implemented |
| Lead API `/api/leads` | Code present | Needs Supabase/SMTP | ENOTFOUND risk historically | Requires verification |
| WhatsApp deep links | Path-aware utils | Same number | Click ≠ lead | Working locally |
| Analytics helper | dataLayer + event names | No GA4 ID | | PARTIALLY READY |
| GA4/GTM/Pixel | Missing IDs | Missing verified | Approval required | BLOCKED |
| Privacy/consent | Privacy page | CMP incomplete | | PARTIALLY READY |
| Social creatives | Brand frames READY; photos placeholder | N/A | Rights | PARTIALLY READY |
| Video MP4s | Scripts READY | N/A | Footage missing | BLOCKED exports |
| Meta/Google drafts | Written | Not created live | | READY drafts |
| Email notifications | Code path exists | SMTP env dependent | | Untested |

## Blockers before paid launch
1. Confirm lead create works on intended environment
2. Staff WA &lt;1h SLA
3. Insert licensed images into creatives
4. Approve tracking IDs or accept message-only measurement
5. Management budget approval for 14-day cap (KES 14,000 proposed test)
6. Do not advertise named cruise supplier deals yet

## Classification
- Strategy docs: READY (prior)
- 14-day calendar: READY
- Ad drafts: READY (inactive)
- Enquiry UX local: PARTIALLY READY → improved this phase
- Tracking collection: BLOCKED without approval
- Publishing/ads: BLOCKED / NOT AUTHORIZED
""",
        encoding="utf-8",
    )
    # PDF twin
    styles = getSampleStyleSheet()
    styles.add(ParagraphStyle("H1", fontName="Times-Bold", fontSize=14, textColor=HexColor("#021126"), spaceAfter=8))
    styles.add(ParagraphStyle("B", fontName="Helvetica", fontSize=9, leading=11, alignment=TA_JUSTIFY, spaceAfter=4))
    story = [Paragraph("Campaign Launch Readiness Audit", styles["H1"]),
             Paragraph(audit_md.read_text(encoding="utf-8").replace("\n", "<br/>")[:4500], styles["B"])]
    SimpleDocTemplate(str(ROOT / "01_READINESS_AUDIT/CAMPAIGN_LAUNCH_READINESS_AUDIT.pdf"), pagesize=A4,
                      leftMargin=14*mm, rightMargin=14*mm, topMargin=12*mm, bottomMargin=12*mm).build(story)

    # Approval checklist PDF
    story2 = [Paragraph("Management Approval Checklist", styles["H1"]),
              Paragraph("Tick before any deploy, publish, or paid activation.", styles["B"])]
    checks = [
        "Approve 14-day media test cap (proposed KES 14,000 of Scenario B)",
        "Approve Meta Campaign A/B geos (UK / US)",
        "Approve Google Search draft upload",
        "Approve GA4 / Meta Pixel + privacy update OR message-only mode",
        "Assign WA/sales owners and confirm SLA",
        "Approve licensed images for creatives",
        "Approve website deploy of local LP improvements",
        "Approve social publishing of Day 1–14 calendar items",
        "Confirm no workforce ads mixed into safari campaigns",
        "Confirm cruise ads remain educational until suppliers authorized",
    ]
    for c in checks:
        story2.append(Paragraph(f"☐ {c}", styles["B"]))
    story2.append(Paragraph("Production deploy / GitHub push / ads / charges: NOT AUTHORIZED until signed.", styles["B"]))
    SimpleDocTemplate(str(ROOT / "10_LAUNCH_APPROVAL/MANAGEMENT_APPROVAL_CHECKLIST.pdf"), pagesize=A4).build(story2)

    # Ops checklist
    (ROOT / "10_LAUNCH_APPROVAL/DAILY_OPS_CHECKLIST.md").write_text(
        """# Daily operations checklist

## Morning
- [ ] Check enquiries (form + WhatsApp)
- [ ] Respond to outstanding leads
- [ ] Review scheduled content
- [ ] Review prior day performance (if ads approved)

## Afternoon
- [ ] Publish/schedule only APPROVED content
- [ ] Follow up qualified prospects
- [ ] Review quotations
- [ ] Engage comments (tone: helpful, no spam)

## Evening
- [ ] Log leads + response times
- [ ] Record performance notes
- [ ] Prep next day content

## Weekly management report fields
Content published · Ad spend · Enquiries · SQLs · Quotes · Bookings · Conversion notes · Issues · Next actions
""",
        encoding="utf-8",
    )

    exec_path = ROOT / "10_LAUNCH_APPROVAL/CAMPAIGN_EXECUTION_REPORT.pdf"
    story3 = [
        Paragraph("Campaign Execution Report — Phase 1", styles["H1"]),
        Paragraph(f"Date: {DATE}", styles["B"]),
        Paragraph(f"Content calendar rows prepared: {stats['calendar_rows']}", styles["B"]),
        Paragraph(f"Feed graphics (IG set): {stats['ig_posts']} (+ FB copies)", styles["B"]),
        Paragraph(f"Carousels: {stats['carousels']} complete slide sets", styles["B"]),
        Paragraph(f"Story templates: {stats['stories']}", styles["B"]),
        Paragraph(f"LinkedIn graphics: {stats['linkedin']}", styles["B"]),
        Paragraph(f"Video scripts: {stats['video_scripts']} · MP4 exports: {stats['video_exports']}", styles["B"]),
        Paragraph(f"Meta ad variations: 6 · Google RSA/keyword draft: yes", styles["B"]),
        Paragraph("Landing pages inspected: safari list, packages, cruises, request-quote, home", styles["B"]),
        Paragraph("Landing pages improved locally: SafariList, RequestQuote (+ analytics event names)", styles["B"]),
        Paragraph("Analytics: helper READY; GA4/Pixel BLOCKED pending approval", styles["B"]),
        Paragraph("WhatsApp: templates READY; sending NOT AUTHORIZED", styles["B"]),
        Paragraph("Proposed first 14-day ad spend cap: KES 14,000 (Meta 9,800 / Google 4,200)", styles["B"]),
        Paragraph("Final status: Production deploy NOT AUTHORIZED · GitHub push NOT AUTHORIZED · Social publishing NOT AUTHORIZED · Paid ads NOT AUTHORIZED · Payment charges NOT AUTHORIZED", styles["B"]),
        Paragraph(f"Launch pack: {ROOT}", styles["B"]),
    ]
    SimpleDocTemplate(str(exec_path), pagesize=A4).build(story3)


def main():
    ensure_dirs()
    ig, carousels, stories, linkedin = create_creatives()
    n_rows, xlsx, pdf = write_calendar()
    v_scripts, v_exports = write_videos()
    write_meta_google_budget()
    write_whatsapp_analytics_linkedin()
    stats = {
        "calendar_rows": n_rows,
        "ig_posts": ig,
        "carousels": carousels,
        "stories": stories,
        "linkedin": linkedin,
        "video_scripts": v_scripts,
        "video_exports": v_exports,
    }
    write_readiness_and_reports(stats)
    # manifest
    files = sorted(p for p in ROOT.rglob("*") if p.is_file())
    (ROOT / "MANIFEST.txt").write_text("\n".join(str(p.relative_to(ROOT)) for p in files), encoding="utf-8")
    print("PACK", ROOT)
    print("FILES", len(files))
    print("CAL_ROWS", n_rows)
    print("IG", ig, "CAR", carousels, "ST", stories, "LI", linkedin)
    print("VID_SCRIPTS", v_scripts, "VID_MP4", v_exports)
    print("XLSX", xlsx.exists(), "PDF_CAL", pdf.exists())


if __name__ == "__main__":
    main()
