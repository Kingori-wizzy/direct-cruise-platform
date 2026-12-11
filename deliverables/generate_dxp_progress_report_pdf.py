"""Generate Neptune Quest DXP Design & Progress Report PDF (navy/gold)."""
from pathlib import Path
from datetime import date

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
    KeepTogether,
)
from reportlab.lib.enums import TA_CENTER, TA_JUSTIFY, TA_LEFT

OUT = (
    Path(__file__).resolve().parent
    / "NEPTUNE_QUEST_DXP_DESIGN_AND_PROGRESS_REPORT.pdf"
)

NAVY = HexColor("#021126")
GOLD = HexColor("#B4853C")
ROYAL = HexColor("#1A3F73")
MUTED = HexColor("#5C6B7A")
OFF = HexColor("#F5F7FA")
SUCCESS = HexColor("#1F6B4A")

doc = SimpleDocTemplate(
    str(OUT),
    pagesize=A4,
    leftMargin=16 * mm,
    rightMargin=16 * mm,
    topMargin=14 * mm,
    bottomMargin=14 * mm,
    title="Neptune Quest DXP — Design & Progress Report",
    author="Neptune Quest Limited",
)

styles = getSampleStyleSheet()
styles.add(
    ParagraphStyle(
        name="CoverTitle",
        fontName="Times-Bold",
        fontSize=20,
        leading=24,
        textColor=white,
        alignment=TA_CENTER,
        spaceAfter=6,
    )
)
styles.add(
    ParagraphStyle(
        name="CoverSub",
        fontName="Helvetica",
        fontSize=10,
        leading=14,
        textColor=GOLD,
        alignment=TA_CENTER,
        spaceAfter=4,
    )
)
styles.add(
    ParagraphStyle(
        name="H1NQ",
        fontName="Times-Bold",
        fontSize=14,
        leading=18,
        textColor=NAVY,
        spaceBefore=12,
        spaceAfter=6,
    )
)
styles.add(
    ParagraphStyle(
        name="H2NQ",
        fontName="Times-Bold",
        fontSize=11,
        leading=14,
        textColor=ROYAL,
        spaceBefore=8,
        spaceAfter=4,
    )
)
styles.add(
    ParagraphStyle(
        name="BodyNQ",
        fontName="Helvetica",
        fontSize=9,
        leading=12,
        textColor=black,
        alignment=TA_JUSTIFY,
        spaceAfter=5,
    )
)
styles.add(
    ParagraphStyle(
        name="BulletNQ",
        fontName="Helvetica",
        fontSize=9,
        leading=11.5,
        textColor=black,
        leftIndent=8,
        spaceAfter=2,
    )
)
styles.add(
    ParagraphStyle(
        name="Small",
        fontName="Helvetica",
        fontSize=8,
        leading=10,
        textColor=MUTED,
    )
)
styles.add(
    ParagraphStyle(
        name="Cell",
        fontName="Helvetica",
        fontSize=7.5,
        leading=9.5,
        textColor=black,
    )
)
styles.add(
    ParagraphStyle(
        name="CellH",
        fontName="Helvetica-Bold",
        fontSize=7.5,
        leading=9.5,
        textColor=white,
    )
)
styles.add(
    ParagraphStyle(
        name="TOC",
        fontName="Helvetica",
        fontSize=9.5,
        leading=14,
        textColor=NAVY,
        leftIndent=4,
        spaceAfter=2,
    )
)

story = []


def h1(t):
    story.append(Paragraph(t, styles["H1NQ"]))
    story.append(HRFlowable(width="100%", thickness=1, color=GOLD, spaceAfter=6))


def h2(t):
    story.append(Paragraph(t, styles["H2NQ"]))


def p(t):
    story.append(Paragraph(t.replace("&", "&amp;"), styles["BodyNQ"]))


def b(t):
    story.append(Paragraph("• " + t.replace("&", "&amp;"), styles["BulletNQ"]))


def table(data, widths):
    rows = []
    for i, row in enumerate(data):
        st = styles["CellH"] if i == 0 else styles["Cell"]
        rows.append([Paragraph(str(c).replace("&", "&amp;"), st) for c in row])
    t = Table(rows, colWidths=widths, repeatRows=1)
    cmds = [
        ("BACKGROUND", (0, 0), (-1, 0), NAVY),
        ("BACKGROUND", (0, 1), (-1, -1), OFF),
        ("TEXTCOLOR", (0, 0), (-1, 0), white),
        ("VALIGN", (0, 0), (-1, -1), "TOP"),
        ("LEFTPADDING", (0, 0), (-1, -1), 4),
        ("RIGHTPADDING", (0, 0), (-1, -1), 4),
        ("TOPPADDING", (0, 0), (-1, -1), 3),
        ("BOTTOMPADDING", (0, 0), (-1, -1), 3),
        ("GRID", (0, 0), (-1, -1), 0.4, HexColor("#C9D2DE")),
        ("ROWBACKGROUNDS", (0, 1), (-1, -1), [white, OFF]),
    ]
    t.setStyle(TableStyle(cmds))
    story.append(t)
    story.append(Spacer(1, 6))


def footer(canvas, doc_):
    canvas.saveState()
    canvas.setFillColor(MUTED)
    canvas.setFont("Helvetica", 7)
    canvas.drawString(
        16 * mm,
        8 * mm,
        "Neptune Quest Limited — DXP Design & Progress Report — Confidential",
    )
    canvas.drawRightString(A4[0] - 16 * mm, 8 * mm, f"Page {doc_.page}")
    canvas.setStrokeColor(GOLD)
    canvas.setLineWidth(0.6)
    canvas.line(16 * mm, 11 * mm, A4[0] - 16 * mm, 11 * mm)
    canvas.restoreState()


# ── COVER ──────────────────────────────────────────────────────────
cover = Table(
    [
        [Paragraph("NEPTUNE QUEST LIMITED", styles["CoverTitle"])],
        [
            Paragraph(
                "Unified Digital Experience Platform (DXP)",
                styles["CoverSub"],
            )
        ],
        [
            Paragraph(
                "Design, Architecture &amp; Implementation Progress Report",
                styles["CoverSub"],
            )
        ],
        [Spacer(1, 6)],
        [
            Paragraph(
                "CMS + CRM + ERP + Business Operations — Integrated Operating System",
                styles["CoverSub"],
            )
        ],
        [Spacer(1, 4)],
        [
            Paragraph(
                f"Report date: {date.today().isoformat()} | Westlands, Nairobi | neptunequest.com",
                styles["CoverSub"],
            )
        ],
        [
            Paragraph(
                "SCOPE: Phase 0 Complete · Stage A Complete · Stage B Partially Complete",
                styles["CoverSub"],
            )
        ],
        [
            Paragraph(
                "DEPLOYMENT: NOT AUTHORIZED · NO PRODUCTION DB CHANGES · NO GITHUB PUSH",
                styles["CoverSub"],
            )
        ],
    ],
    colWidths=[178 * mm],
)
cover.setStyle(
    TableStyle(
        [
            ("BACKGROUND", (0, 0), (-1, -1), NAVY),
            ("TOPPADDING", (0, 0), (-1, -1), 8),
            ("BOTTOMPADDING", (0, 0), (-1, -1), 8),
            ("LEFTPADDING", (0, 0), (-1, -1), 12),
            ("RIGHTPADDING", (0, 0), (-1, -1), 12),
            ("BOX", (0, 0), (-1, -1), 2, GOLD),
        ]
    )
)
story.append(Spacer(1, 22 * mm))
story.append(cover)
story.append(Spacer(1, 14 * mm))
p(
    "This report consolidates Phase 0 discovery and Stage A/B foundation work for the "
    "Neptune Quest Digital Experience Platform. It distinguishes verified current-state "
    "findings, approved technical decisions, implemented local capabilities, and work "
    "not yet started. No fabricated business metrics, licenses, or financial results are included."
)
p(
    "Primary sources: docs/DXP_*.md, docs/dxp-phase0/, docs/dxp-phase1/, apps/api, apps/admin."
)

story.append(PageBreak())

# ── TOC ────────────────────────────────────────────────────────────
h1("Contents")
for item in [
    "1. Executive summary",
    "2. Honesty legend and operating boundaries",
    "3. Phase 0 discovery — as-is platform",
    "4. Business domains and customer journeys (design)",
    "5. Target DXP architecture",
    "6. Technology decisions (Stage A)",
    "7. Security architecture and threat model",
    "8. Database design and migration plan",
    "9. Module roadmap and navigation design",
    "10. Implementation progress (Stage B)",
    "11. Test results",
    "12. Risk register (selected)",
    "13. Unresolved business decisions",
    "14. What remains — next stages",
    "15. Document index",
]:
    story.append(Paragraph(item, styles["TOC"]))

story.append(PageBreak())

# ── 1 EXEC SUMMARY ─────────────────────────────────────────────────
h1("1. Executive summary")
p(
    "Neptune Quest Limited is building a unified Digital Experience Platform that will "
    "operate as the company's central digital operating system: website CMS, CRM, sales/"
    "quotations, travel and cruise operations, student logistics, workforce recruitment, "
    "suppliers, finance support, marketing, support, and reporting."
)
p(
    "As of this report, Phase 0 (read-only discovery and design documentation) is "
    "<b>Complete</b>. Stage A (technology selection and target architecture) is "
    "<b>Complete</b>. Stage B (platform foundation) is <b>Partially complete</b> and "
    "running locally: NestJS API, Prisma migrations, staff authentication, RBAC, audit "
    "logging, and a Neptune-branded administration shell."
)

table(
    [
        ["Area", "Status", "Notes"],
        ["Phase 0 discovery & design docs", "Complete", "22+ DXP markdown specifications"],
        ["Stage A tech/architecture decisions", "Complete", "Binding for implementation"],
        ["Local Docker Postgres + Redis", "Complete", "Ports 5435 / 6380"],
        ["DXP API foundation (NestJS)", "Complete", "Auth, RBAC, users, audit, overview"],
        ["Admin portal shell", "Complete", "Overview, Users, Roles, Audit"],
        ["CMS / CRM / Sales / Ops modules", "Not started", "Stages C–H"],
        ["Production deploy", "Not authorized", "Local development only"],
    ],
    [55 * mm, 35 * mm, 88 * mm],
)

h2("Local access (development)")
table(
    [
        ["Surface", "URL"],
        ["Administration portal", "http://localhost:5174/"],
        ["DXP API root / health", "http://localhost:5100/ · http://localhost:5100/health"],
        ["API prefix", "http://localhost:5100/api/v1/"],
        ["Seed admin (local only)", "admin@neptunequest.local (password in apps/api/.env)"],
    ],
    [50 * mm, 128 * mm],
)

story.append(PageBreak())

# ── 2 BOUNDARIES ───────────────────────────────────────────────────
h1("2. Honesty legend and operating boundaries")
h2("Completion terminology")
table(
    [
        ["Term", "Meaning"],
        ["Complete", "Backend + DB + UI + permissions + essential workflow verified"],
        ["Partially complete", "Real code exists; gaps remain before production use"],
        ["Blocked", "Cannot proceed without dependency or approval"],
        ["Awaiting approval", "Design ready; commercial/legal decision outstanding"],
        ["Not started", "No implementation"],
    ],
    [40 * mm, 138 * mm],
)

h2("Strict boundaries (still in force)")
b("No production deployment")
b("No GitHub push")
b("No production database migrations or record changes")
b("No live payment activation")
b("No live supplier booking activation without approval")
b("No invented commercial rules (tax, commission, fees, visa/employment guarantees)")
b("Marketing website content and lead APIs preserved during foundation work")

story.append(PageBreak())

# ── 3 PHASE 0 ──────────────────────────────────────────────────────
h1("3. Phase 0 discovery — as-is platform")
p(
    "Phase 0 inspected the existing repository without modifying application functionality "
    "(documentation and git checkpoints only). Key verified findings:"
)

h2("Confirmed legacy stack")
table(
    [
        ["Layer", "Implementation"],
        ["Public frontend", "React 19 + Vite 8 (marketing-website) on Vercel SPA pattern"],
        ["Legacy admin", "React Vite scaffold branded Direct Cruise — not Neptune DXP"],
        ["API", "Node.js Express (backend/src) + Sequelize"],
        ["Database", "Supabase PostgreSQL via DATABASE_URL; schema via sync/alter (no migrations)"],
        ["API config", "VITE_API_URL for frontend → API communication"],
    ],
    [40 * mm, 138 * mm],
)

h2("Critical gaps discovered")
table(
    [
        ["Finding", "Impact"],
        ["No /api/auth/login (no JWT issuance)", "Staff admin auth chain broken"],
        ["admin.routes.js not mounted", "Admin CRUD APIs unreachable on canonical app"],
        ["CMS content hardcoded in src/data/**", "Editors cannot publish without code deploys"],
        ["CRM limited to flat leads table", "No Contact/Organization 360 model"],
        ["Role ENUM missing staff (middleware expects it)", "Authorization inconsistency"],
        ["No versioned migrations", "Production alter-sync risk"],
        ["Local Supabase ENOTFOUND previously", "Blocked local full-stack API without Docker PG"],
    ],
    [78 * mm, 100 * mm],
)

h2("What already worked (as-is)")
b("Polished multi-pillar public website (tourism, flights, cruises, student, workforce, business)")
b("Lead / contact / newsletter / tourism enquiry capture → leads + optional SMTP")
b("Neptune brand system (navy / royal / gold, Cinzel + Montserrat)")
b("Partial commerce models (bundles, escrow, installments, QR) — mostly demo-gated")

story.append(PageBreak())

# ── 4 JOURNEYS ─────────────────────────────────────────────────────
h1("4. Business domains and customer journeys (design)")
p(
    "The DXP must support service-specific lifecycles while sharing CRM, quotation, "
    "booking, document, notification, and finance services. Designed journeys include:"
)
table(
    [
        ["Journey", "Design status", "Implementation"],
        ["Safari / tourism", "Specified end-to-end", "Enquiry→Lead only (as-is)"],
        ["Flights", "Specified; catalogue ≠ live inventory", "Catalogue + lead"],
        ["Cruises", "Specified; no invented availability", "Browse/search + lead"],
        ["Hotels / accommodation", "Specified", "Not started (ops)"],
        ["Student logistics (accepted students only)", "Specified", "Marketing + lead"],
        ["Corporate travel", "Specified", "Not started"],
        ["Workforce employer + candidate", "Specified; no job/visa guarantees", "Marketing only"],
        ["Airport transfers", "Specified", "Partial catalogue/quote"],
        ["Customer 360 (shared identity)", "Specified", "Not started (Stage D)"],
    ],
    [58 * mm, 55 * mm, 65 * mm],
)

h2("Shared commercial spine")
p(
    "Discovery → Enquiry/Lead → Qualify → Quotation → Accept → Booking/Service Order → "
    "Reservations → Payment records → Delivery → Feedback. Not every service uses every stage."
)

story.append(PageBreak())

# ── 5 ARCHITECTURE ─────────────────────────────────────────────────
h1("5. Target DXP architecture")
p(
    "Selected architecture: <b>modular monolith</b>. One NestJS deployable with clear module "
    "boundaries; one PostgreSQL database for DXP; shared platform services (auth, RBAC, "
    "audit, notifications, documents, workflow, search, settings)."
)

h2("Runtime coexistence")
p(
    "Marketing SPA → legacy Express (/api/leads, contact, newsletter, …) until CRM Stage D.<br/>"
    "Admin SPA → NestJS DXP API (/api/v1/…).<br/>"
    "Legacy Express + Sequelize + remote Supabase remain untouched by DXP migrations.<br/>"
    "Local Docker PostgreSQL is used exclusively for Prisma DXP schema."
)

h2("NestJS module map (foundation + planned)")
b("Implemented: auth, users, rbac, audit, overview/health, prisma, settings seed")
b("Planned: cms, crm, sales, travel, student, workforce, suppliers, finance, marketing, support, reporting")
b("Rule: domain modules must not import each other's internals; use shared services/events")

h2("Identity principle")
p(
    "A person may be safari customer, cruise customer, student, employer contact, and "
    "candidate over time. Central Contact + Organization model with relationship roles — "
    "no duplicate unrelated person records per product line."
)

story.append(PageBreak())

# ── 6 TECH DECISIONS ───────────────────────────────────────────────
h1("6. Technology decisions (Stage A)")
table(
    [
        ["Layer", "Selected", "Disposition of prior"],
        ["Architecture", "Modular monolith", "No microservices"],
        ["Platform API", "NestJS 11 + TypeScript", "Express retained as lead bridge only"],
        ["Public website", "React 19 + Vite (retain)", "Next.js deferred for later CMS SEO"],
        ["Admin portal", "React 19 + Vite + TypeScript", "Replaces Direct Cruise admin scaffold"],
        ["Database", "PostgreSQL 16 (Docker local)", "Production Supabase untouched"],
        ["ORM / migrations", "Prisma", "Replaces Sequelize for DXP schema"],
        ["Auth", "Argon2id + JWT + rotating refresh", "New staff auth; MFA hooks ready"],
        ["Validation", "class-validator / Zod", "Whitelist pipes"],
        ["Queue/cache", "Redis + BullMQ (later workers)", "Infra ready"],
        ["Search (near-term)", "PostgreSQL", "Dedicated search deferred"],
        ["Files", "Private storage adapter → S3 later", "No public sensitive URLs"],
        ["Tests", "Jest + Supertest; Vitest later", "Playwright deferred"],
    ],
    [40 * mm, 58 * mm, 80 * mm],
)

h2("Why NestJS over Express for DXP")
p(
    "Fifteen-plus business domains require structured modules, dependency injection, "
    "guards for RBAC, and maintainable boundaries. Express remains suitable as a thin "
    "legacy bridge for public forms during transition."
)

h2("Why Prisma over Sequelize for DXP")
p(
    "First-class versioned migrations, strong TypeScript client, and avoidance of "
    "sync({ alter: true }) against shared databases."
)

story.append(PageBreak())

# ── 7 SECURITY ─────────────────────────────────────────────────────
h1("7. Security architecture and threat model")
p(
    "The platform is engineered to OWASP Top 10 / ASVS-aligned practices. It is not "
    "claimed to be unhackable; no penetration test has been performed."
)

h2("Controls implemented in Stage B")
table(
    [
        ["Control", "Status"],
        ["Argon2id password hashing", "Complete"],
        ["Short-lived JWT access + DB-hashed rotating refresh tokens", "Complete"],
        ["Login throttling", "Complete"],
        ["Backend RBAC (deny by default)", "Complete"],
        ["Helmet + CSP baseline", "Complete"],
        ["Strict CORS allowlist", "Complete"],
        ["Input validation (whitelist)", "Complete"],
        ["Prisma parameterized queries", "Complete"],
        ["Audit logging (login + admin mutations)", "Complete"],
        ["MFA TOTP data model / setting", "Present; enforcement awaiting policy"],
        ["Private document storage", "Not started (Stage C/E)"],
    ],
    [110 * mm, 68 * mm],
)

h2("Threat highlights addressed")
b("Credential stuffing / brute force — throttle + Argon2id + generic errors")
b("Privilege escalation — role changes require rbac permissions; never trust client roles")
b("IDOR — authenticated guards + permission checks on list/detail APIs")
b("Audit tampering — append-only API (no update/delete endpoints)")
b("Secrets leakage — .env gitignored; local-only seed credentials")

story.append(PageBreak())

# ── 8 DATABASE ─────────────────────────────────────────────────────
h1("8. Database design and migration plan")
h2("Stage B schema (local DXP DB)")
p(
    "Tables use dxp_ prefix to avoid collision with legacy Sequelize tables if databases "
    "are ever compared or merged carefully."
)
table(
    [
        ["Table", "Purpose"],
        ["dxp_users", "Staff accounts"],
        ["dxp_roles / dxp_permissions", "RBAC catalogue"],
        ["dxp_user_roles / dxp_role_permissions", "Assignments"],
        ["dxp_refresh_tokens", "Rotating refresh token store (hashed)"],
        ["dxp_mfa_secrets", "Optional TOTP secrets"],
        ["dxp_audit_logs", "Append-only audit trail"],
        ["dxp_system_settings", "Configurable policies with approval status"],
    ],
    [70 * mm, 108 * mm],
)

h2("Migration applied (local only)")
p("Prisma migration: 20261211055858_dxp_foundation — applied to Docker Postgres neptune_dxp.")
p(
    "Future domains (contacts, pages, quotations, bookings, students, workforce, finance) "
    "are designed in DXP_DATABASE_DESIGN.md / DXP_DATA_DICTIONARY.md and not yet migrated."
)

story.append(PageBreak())

# ── 9 MODULES ──────────────────────────────────────────────────────
h1("9. Module roadmap and navigation design")
p(
    "Admin navigation is role-aware. Unfinished modules must not appear as empty placeholder "
    "links. Stage B exposes only Overview and Administration."
)
table(
    [
        ["Module area", "First delivery stage", "Status"],
        ["Overview / executive dashboard framework", "B", "Partially complete"],
        ["Administration (users, roles, audit)", "B", "Complete (foundation)"],
        ["CMS (pages, media, publish)", "C", "Not started"],
        ["CRM (contacts, leads, 360, tasks)", "D", "Not started"],
        ["Sales / quotations / bookings", "E", "Not started"],
        ["Service ops (safari, flight, cruise, student, workforce…)", "F", "Not started"],
        ["Suppliers + finance support", "G", "Not started"],
        ["Marketing + support + reporting polish", "H", "Not started"],
        ["Integration & hardening", "I", "Not started"],
    ],
    [78 * mm, 40 * mm, 60 * mm],
)

h2("Seeded roles (examples)")
b("Super Administrator — full access")
b("Managing Director — executive visibility")
b("Operations Manager — ops oversight")
b("Read-only Auditor — audit/read access")
p("Additional roles from the permission matrix (sales, content editor, recruiter, finance, etc.) will be seeded as modules land.")

story.append(PageBreak())

# ── 10 PROGRESS ────────────────────────────────────────────────────
h1("10. Implementation progress (Stage B)")
h2("Delivered and verified locally")
b("npm workspaces: apps/api (NestJS) + apps/admin (Vite React TS)")
b("docker-compose.yml — Postgres 16 + Redis")
b("Auth: login, refresh, logout, me, change-password")
b("RBAC guards + permission decorator on privileged routes")
b("Users list/create/update APIs")
b("Audit list API (append-only writes from services)")
b("Overview dashboard with actual counts; unavailable CRM/finance metrics labelled unavailable")
b("Admin UI: login, shell, dashboard, users table, roles, audit log")
b("GET / root returns API orientation JSON (no more bare 404 confusion)")

h2("Retained legacy")
table(
    [
        ["Component", "Status"],
        ["frontend/marketing-website", "Preserved"],
        ["backend Express + Sequelize", "Preserved as marketing lead bridge"],
        ["frontend/admin-dashboard", "Superseded — do not extend"],
    ],
    [70 * mm, 108 * mm],
)

h2("Repository layout (new)")
b("apps/api — DXP platform API")
b("apps/admin — Neptune administration portal")
b("docs/DXP_*.md — living specifications")
b("docs/dxp-phase0 / docs/dxp-phase1 — checkpoints and stage reports")

story.append(PageBreak())

# ── 11 TESTS ───────────────────────────────────────────────────────
h1("11. Test results")
table(
    [
        ["Test", "Result"],
        ["npm run test -w @neptune-quest/api (unit)", "PASS (1 suite / 1 test)"],
        ["nest build (TypeScript)", "PASS"],
        ["GET /health database up", "PASS"],
        ["POST /api/v1/auth/login seed admin", "PASS"],
        ["GET /api/v1/overview/dashboard authenticated", "PASS"],
        ["GET /api/v1/users without token", "PASS (401)"],
        ["Admin Vite http://localhost:5174/", "PASS (200)"],
        ["Penetration test / full ASVS audit", "Not performed"],
        ["Auth e2e suite / Playwright", "Not started"],
    ],
    [110 * mm, 68 * mm],
)

story.append(PageBreak())

# ── 12 RISKS ───────────────────────────────────────────────────────
h1("12. Risk register (selected)")
table(
    [
        ["ID", "Risk", "Mitigation / status"],
        ["R01", "Scope explosion / empty nav shells", "Hide unfinished modules — enforced in Stage B"],
        ["R02", "Invented commercial rules", "Configurable settings + approval flags"],
        ["R03", "Broken staff auth", "Mitigated locally by Nest auth"],
        ["R05", "sync(alter) damages shared DB", "Prisma migrations; prod untouched"],
        ["R06", "Local DB unavailable", "Mitigated via Docker Postgres :5435"],
        ["R07", "Accidental prod deploy/push", "Operating boundary; still in force"],
        ["R08", "Duplicate person records", "Contact model in Stage D design"],
        ["R11", "Sensitive docs exposure", "Private storage planned Stage C/E"],
        ["R12", "Demo payments mistaken for live", "Demo payments remain gated/off"],
    ],
    [18 * mm, 70 * mm, 90 * mm],
)

story.append(PageBreak())

# ── 13 UNRESOLVED ──────────────────────────────────────────────────
h1("13. Unresolved business decisions")
p("Engineering will not invent these. Configurable placeholders exist where noted.")
b("MFA mandatory for which privileged roles")
b("Password rotation / absolute session timeout policy")
b("Document retention periods (Kenya DPA legal review)")
b("Tax, commission, markup, refund, recruitment fee rules")
b("Payment PSP selection and go-live authorization")
b("Live supplier / GDS / cruise inventory integrations")
b("Whether/when public site moves to Next.js for CMS SEO")

story.append(PageBreak())

# ── 14 NEXT ────────────────────────────────────────────────────────
h1("14. What remains — next stages")
table(
    [
        ["Stage", "Focus", "Status"],
        ["C", "CMS foundation, media, preview/publish, public dual-read", "Not started"],
        ["D", "CRM contacts/orgs/leads/360/tasks; lead ingestion", "Not started"],
        ["E", "Quotations, bookings, reservations, documents, invoices", "Not started"],
        ["F", "Service-specific ops journeys", "Not started"],
        ["G", "Suppliers + finance support", "Not started"],
        ["H", "Marketing, support, reporting", "Not started"],
        ["I", "Integration, security hardening, E2E acceptance", "Not started"],
    ],
    [22 * mm, 108 * mm, 48 * mm],
)

h2("Immediate engineering follow-ups before calling Stage B Complete")
b("Expand automated auth/RBAC tests")
b("Wire admin create-user UI (API already exists)")
b("Triage npm audit findings")
b("Optional: refresh-token reuse detection integration test")

story.append(PageBreak())

# ── 15 DOC INDEX ───────────────────────────────────────────────────
h1("15. Document index")
table(
    [
        ["Document", "Purpose"],
        ["DXP_PHASE0_DISCOVERY_REPORT.md", "Phase 0 baseline"],
        ["DXP_ARCHITECTURE.md", "Architecture (superseded notes → target docs)"],
        ["DXP_BUSINESS_REQUIREMENTS.md", "Business requirements"],
        ["DXP_MODULE_SPECIFICATION.md", "Modules + navigation"],
        ["DXP_DATABASE_DESIGN.md", "ERD / schema plan"],
        ["DXP_DATA_DICTIONARY.md", "Field dictionary"],
        ["DXP_CUSTOMER_JOURNEYS.md", "Service journeys"],
        ["DXP_ROLE_PERMISSION_MATRIX.md", "RBAC design"],
        ["DXP_WORKFLOW_CATALOGUE.md", "Automations"],
        ["DXP_API_SPECIFICATION.md", "API inventory + target"],
        ["DXP_IMPLEMENTATION_ROADMAP.md", "Phased plan"],
        ["DXP_TEST_PLAN.md / DXP_TEST_RESULTS.md", "Tests"],
        ["DXP_RISK_REGISTER.md", "Risks"],
        ["DXP_TECHNOLOGY_DECISIONS.md", "Stage A decisions"],
        ["DXP_TARGET_ARCHITECTURE.md", "Target runtime"],
        ["DXP_SECURITY_ARCHITECTURE.md", "Security controls"],
        ["DXP_THREAT_MODEL.md", "Threat model"],
        ["DXP_DATABASE_MIGRATION_PLAN.md", "Migration rules"],
        ["DXP_IMPLEMENTATION_STATUS.md", "Living status"],
        ["DXP_DEPLOYMENT_READINESS.md", "Not ready for deploy"],
        ["dxp-phase1/STAGE_AB_REPORT.md", "Stage A/B delivery report"],
    ],
    [78 * mm, 100 * mm],
)

story.append(Spacer(1, 10))
h2("Confirmation")
p(
    "<b>No production deployment occurred. No production database changes occurred. "
    "No GitHub push was performed for this workstream.</b>"
)
p(
    "Prepared for Neptune Quest Limited directors and technical leadership. "
    "Further module delivery proceeds stage by stage under local-first authorization."
)

doc.build(story, onFirstPage=footer, onLaterPages=footer)
print(f"Wrote {OUT}")
