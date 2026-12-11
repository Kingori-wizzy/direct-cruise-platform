# Database Implementation Status

**Engine:** PostgreSQL 16 Docker `nq-dxp-postgres` port **5435**  
**Tooling:** Prisma migrations only (no sync alter for DXP)

## Migrations applied (local)

1. `20261211055858_dxp_foundation` — users/roles/permissions/audit/settings  
2. `dxp_business_platform` — CMS, CRM, Sales, Travel, Student, Workforce, Suppliers, Finance, Marketing, Support, Documents  

## Isolation

DXP tables use dedicated names (`dxp_`, `crm_`, `cms_`, `sales_`, …). Legacy Sequelize/Supabase schema is not migrated by this work.
