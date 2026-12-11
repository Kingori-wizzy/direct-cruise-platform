# Deployment Readiness

**Status: NOT READY FOR PRODUCTION**

Blockers include incomplete E2E coverage, media binary storage, marketing CMS cutover, dependency audit triage, MFA policy, and lack of authorized production migration plan.

Local bootstrap remains Docker Compose + Prisma migrate + seed + `npm run dev:api` + `npm run dev:admin`.

**Confirmation:** No production deployment, production DB changes, or GitHub push in this workstream.
