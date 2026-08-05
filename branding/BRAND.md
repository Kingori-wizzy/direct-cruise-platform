# Neptune Quest — Brand System

Extracted from the official brand sheet (logo + front/back business cards).

## Identity

| Element | Value |
|---------|--------|
| **Company** | Neptune Quest |
| **Tagline** | Sail Beyond Horizons |
| **Promise** | Luxury Mediterranean Cruises from Africa to Europe |
| **Website** | www.neptunequest.co.ke |
| **Email** | neptune.quest.marketing.sales@gmail.com |
| **Phone** | +254 736 850 671 |
| **Location** | Westlands, Nairobi, Kenya |
| **Leadership** | Michalis Georgiou · Mercy Simiyu — Directors / CEOs |

## Logo

Primary mark: **gold anchor** centred in a **compass rose** (white/silver + gold points), gold ring with tick marks.

Wordmark:

- **NEPTUNE** — white, all-caps serif
- **QUEST** — gold, all-caps serif, flanked by thin gold rules
- **SAIL BEYOND HORIZONS** — white, all-caps sans-serif, flanked by gold rules

### Asset files

| Asset | Path |
|-------|------|
| Source sheet | `branding/source/neptune-quest-brand-sheet.png` |
| Logo banner | `branding/logo/neptune-quest-logo-banner.png` |
| Logo mark | `branding/logo/neptune-quest-logo-mark.png` |
| Icon (compass) | `branding/logo/neptune-quest-icon.png` |
| Card front | `branding/cards/business-card-front.png` |
| Card back | `branding/cards/business-card-back.png` |

Web copies live in `frontend/marketing-website/public/brand/`.

## Colour palette

Sampled from print assets and normalised for UI.

| Token | Hex | Use |
|-------|-----|-----|
| Deep Navy | `#021126` | Primary surfaces, header, footer, hero |
| Royal Blue | `#1A3F73` | Secondary accents, links, interactive hover |
| Gold | `#B4853C` | CTAs, icons, rules, “QUEST”, highlights |
| Gold Light | `#D4AF6A` | Hover gold, soft metallic accents |
| White | `#FFFFFF` | Text on navy, card surfaces |
| Off-White | `#F5F7FA` | Light page sections |
| Teal | `#237185` | Wave motif, secondary maritime accent |
| Ink | `#0B1220` | Body text on light |
| Muted | `#5C6B7A` | Secondary copy |

Do **not** use the former Direct Cruise brown (`#3D2314`) or brutalist turquoise/orange.

## Typography

| Role | Font | Notes |
|------|------|-------|
| Display / headings | **Cinzel** | Luxury serif; matches card wordmark character |
| Body / UI | **Montserrat** | Clean sans; taglines, nav, forms |

## Tone of voice

Confident, refined, welcoming. Emphasise Mediterranean luxury, Africa–Europe expertise, premium cabins, all-inclusive packages, and **escrow-protected arrival**.

## Product pillars (from card back)

1. 8-day Mediterranean cruises  
2. Premium cabin options  
3. All-inclusive packages  
4. Escrow-protected arrival  

## Visual motifs

- Compass rose + anchor (logo)
- Thin gold rules with centre diamond
- Gold foil strip (luxury footer accent)
- Wave divider (navy/teal)
- Cruise ship line illustration + seagulls (marketing art)
- QR / trust strip with contact row

## Implementation

- CSS tokens: `frontend/marketing-website/src/styles/tokens.css`
- JS constants: `frontend/marketing-website/src/brand/brand.js`
- Machine metadata: `branding/brand-meta.json`
