# DXP UI Design System

**App:** `apps/admin`

## Brand tokens (`src/styles/tokens.css`)

Navy `#021126` · Royal `#1A3F73` · Gold `#B4853C` · Gold light `#D4AF6A` · Off-white `#F5F7FA` · Ink `#0B1220` · Muted `#5C6B7A`  
Fonts: Cinzel (display) · Montserrat (body)

## Shell

- Collapsible section nav (`Shell.tsx` + `navigation.ts`)
- Nav filter search
- Mobile toggle pattern
- Role-aware item filtering
- Breadcrumb + page header pattern on pages

## Shared page patterns

- Module dashboard cards with live counts
- Resource list: search, create form, table, archive, open detail
- Resource detail: editable fields + raw JSON for transparency
- Status badges: `actual` / `unavailable`
- Forms: labels, required markers, error/empty/loading states

## Specialty UIs

- Page Builder: block palette, reorder, save, publish/unpublish
- Quotation Builder: lines, server total, accept, convert
- Customer 360: search + related lists
