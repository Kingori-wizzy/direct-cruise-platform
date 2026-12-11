# Neptune Quest DXP — Target Architecture

**Stage:** A  
**Stack:** NestJS modular monolith · Prisma · PostgreSQL · Vite React admin · Vite React marketing (legacy content)

---

## 1. System context

```
┌──────────────────┐   ┌──────────────────┐
│ Marketing SPA    │   │ Admin SPA (DXP)  │
│ Vite React       │   │ Vite React + TS  │
│ (public)         │   │ Neptune brand    │
└────────┬─────────┘   └────────┬─────────┘
         │ legacy                │ /api/v1
         ▼                       ▼
┌─────────────────┐    ┌─────────────────────┐
│ Express API     │    │ NestJS DXP API      │
│ (lead bridge)   │    │ modules + guards    │
└────────┬────────┘    └──────────┬──────────┘
         │                        │
         ▼                        ▼
   Supabase PG              Local/DXP PG
   (untouched by DXP)       Prisma migrations
                                  │
                           Redis (BullMQ)
```

---

## 2. NestJS module map

```
apps/api/src/
  main.ts
  app.module.ts
  common/          # filters, interceptors, pipes, money utils
  prisma/          # PrismaModule
  auth/            # login, refresh, logout, me, throttling
  users/           # staff user admin
  rbac/            # roles, permissions, guards
  audit/           # append-only audit writer + query
  health/
  settings/        # system_settings (configurable policies)
  notifications/   # interface + stub
  search/          # foundation stub
  # later: cms, crm, sales, travel, student, workforce, …
```

Dependency rule: domain modules may use `common`, `prisma`, `rbac`, `audit`, `notifications`. Domains must not import each other’s internals — use events or application services at boundaries.

---

## 3. API conventions

- Base path: `/api/v1`
- Auth: `Authorization: Bearer <accessToken>`
- Refresh: `POST /api/v1/auth/refresh` with refresh token body or httpOnly cookie (Stage B: body + secure storage guidance)
- Errors: `{ success: false, code, message }` — no stack traces in production
- Lists: `{ success: true, data, meta: { page, pageSize, total } }`

---

## 4. Admin information architecture (Stage B visible)

Only implemented modules appear:

1. Overview (honest empty/zero metrics from DB)  
2. Administration → Users, Roles, Audit log  

CMS/CRM/etc. remain **hidden** until Stage C+.

---

## 5. Data identity (forward)

Stage B seeds RBAC only. Contact/Organization arrive in Stage D per Phase 0 ERD — not duplicated per module.

---

## 6. Evolution

| Horizon | Change |
|---------|--------|
| Stage C | CMS module + media; marketing dual-read |
| Stage D | CRM; migrate lead writes toward Nest (keep Express façade if needed) |
| Later | Optional Next.js public renderer; retire Express |
| Later | S3-compatible private docs; enforce MFA policy |
