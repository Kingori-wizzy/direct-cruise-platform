# Neptune Quest DXP apps

| App | Path | Port | Role |
|-----|------|------|------|
| API | `apps/api` | 5100 | NestJS + Prisma DXP platform API (`/api/v1`) |
| Admin | `apps/admin` | 5174 | Staff administration SPA (Neptune branding) |

Legacy (still used):

- `frontend/marketing-website` — public site  
- `backend` — Express lead/catalogue bridge  
- `frontend/admin-dashboard` — superseded; do not extend  

See `docs/DXP_DEPLOYMENT_READINESS.md` for local bootstrap.
