# Neptune Quest — Deployment Guide

## Architecture

| Layer | Stack | Deploy target (recommended) |
|-------|--------|-----------------------------|
| Marketing website | React 19 + Vite | Vercel / Netlify / Cloudflare Pages / any static host |
| API | Node.js + Express + Sequelize + PostgreSQL | Render / Railway / Fly.io / VM |
| Email | Nodemailer (SMTP) | Gmail app password or transactional SMTP |

## Environment variables

### Frontend (`frontend/marketing-website`)

| Variable | Required | Notes |
|----------|----------|-------|
| `VITE_API_URL` | **Yes** | Full API base including `/api`, e.g. `https://neptunequest.com/api` |
| `VITE_MAPBOX_TOKEN` | No | Public Mapbox token; restrict by URL in Mapbox dashboard |

See `.env.example` in the frontend package.

### Backend (`backend`)

| Variable | Required | Notes |
|----------|----------|-------|
| `DATABASE_URL` | **Yes** | PostgreSQL connection string |
| `JWT_SECRET` | **Yes in production** | Long random secret; required for auth + QR signing |
| `CORS_ORIGINS` | **Yes in production** | `https://neptunequest.com,https://www.neptunequest.com` |
| `PORT` | No | Default `5000` |
| `NODE_ENV` | Yes for prod | Set to `production` |
| `SMTP_HOST` / `SMTP_PORT` / `SMTP_USER` / `SMTP_PASS` | Recommended | Lead/contact emails |
| `INTERMEDIARY_EMAIL` | No | Defaults to `neptune.quest.marketing.sales@gmail.com` |
| `FORM_RATE_LIMIT` | No | Default `20` requests / 15 min / IP |
| `ENABLE_DEMO_PAYMENTS` | No | Must remain `false` in production |
| `FRONTEND_URL` | Recommended | Canonical site URL |

See `backend/.env.example`.

## Build steps

### Frontend

```bash
cd frontend/marketing-website
npm ci
# set VITE_API_URL in CI/hosting env
npm run lint
npm run build
```

`prebuild` regenerates `public/sitemap.xml`.  
Output: `frontend/marketing-website/dist/`

### Backend

```bash
cd backend
npm ci
# configure .env
npm start
```

Health: `GET /health`  
Readiness: `GET /ready`

## Deployment steps

### 1. Database

1. Provision PostgreSQL.
2. Set `DATABASE_URL`.
3. On first start, models sync without `alter` in production. Prefer managed migrations for future schema changes.

### 2. API

1. Deploy `backend` with production env vars.
2. Confirm `GET /health` returns `database: "up"`.
3. Confirm `GET /ready` returns `{ "ready": true }`.
4. Configure SMTP and send a test quote from staging.

### 3. Website

1. Build with production `VITE_API_URL`.
2. Deploy `dist/` to the static host for `neptunequest.com`.
3. Ensure SPA fallback to `index.html` (included via `vercel.json` / `public/_redirects`).
4. Point DNS A/CNAME records to the host.
5. Enable HTTPS.

### 4. DNS / brand

- Primary: `neptunequest.com`
- `www.neptunequest.com` → redirect to apex (recommended)
- API served at: `https://neptunequest.com/api`

## Post-deployment checklist

- [ ] Homepage loads over HTTPS
- [ ] Deep links work (`/cruises`, `/tourism/kenya`, etc.)
- [ ] `/search?type=all` shows grouped results
- [ ] Request Quote submits and returns confirmation with reference ID
- [ ] Contact form on `/about#contact` submits
- [ ] Newsletter signup works
- [ ] Footer shows `neptunequest.com` and Gmail contact address
- [ ] `robots.txt` and `sitemap.xml` are reachable
- [ ] `/health` and `/ready` are green
- [ ] CORS blocks unexpected origins
- [ ] Mobile navigation opens/closes correctly
- [ ] 404 page shows for unknown routes

## Rollback considerations

1. **Frontend:** Redeploy previous `dist` artifact / prior Git commit build. Keep the previous `VITE_API_URL` if the API is unchanged.
2. **Backend:** Redeploy previous container/commit. Avoid enabling `alter: true` in production.
3. **Database:** Take a snapshot before schema changes. This RC does not ship automated migrations.
4. **DNS:** Keep previous host records ready for quick TTL-based cutover.

## Local development

```bash
# Terminal 1 — API
cd backend
cp .env.example .env   # fill DATABASE_URL, SMTP, JWT_SECRET
npm run dev

# Terminal 2 — Website
cd frontend/marketing-website
cp .env.example .env   # VITE_API_URL=https://neptunequest.com/api
npm run dev
```

Open the Vite preview URL. The site calls the **live** API at `https://neptunequest.com/api`.
