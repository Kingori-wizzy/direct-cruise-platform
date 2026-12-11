# Neptune Quest DXP — Database Migration Plan

**Stage:** A/B  
**Rule:** DXP schema lives on **local Docker PostgreSQL**. Production Supabase is **not** migrated or altered by this work.

---

## 1. Environments

| Env | Database | Tooling |
|-----|----------|---------|
| Local DXP | Docker Compose `nq-postgres` | Prisma migrate |
| Legacy marketing API | Existing Supabase URL in legacy `.env` | Sequelize sync (unchanged; do not use for DXP) |
| Production | Untouched | No DXP migrations authorized |

---

## 2. Stage B schema (Prisma)

Tables:

- `dxp_users` — staff accounts (separate from legacy `users` to avoid collision if DBs ever merge)
- `dxp_roles`, `dxp_permissions`, `dxp_user_roles`, `dxp_role_permissions`
- `dxp_refresh_tokens`
- `dxp_audit_logs`
- `dxp_system_settings`
- `dxp_mfa_secrets` (optional enrollment)

Using `dxp_` prefix prevents accidental clash with legacy Sequelize tables if someone points both ORMs at one DB.

---

## 3. Process

1. `prisma migrate dev` locally only  
2. Each migration has SQL in `prisma/migrations`  
3. Seed creates Super Admin (local password from env — never production password)  
4. Rollback: `prisma migrate resolve` / restore Docker volume snapshot  

---

## 4. Future data migration (not Stage B)

When CRM lands: ETL leads → contacts on DXP DB via explicit scripts, dry-run first, no production bulk transforms without backup + approval.
