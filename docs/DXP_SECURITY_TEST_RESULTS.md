# DXP Security Test Results

**Not a penetration test.**

| Check | Result |
|-------|--------|
| Unauthenticated privileged routes | 401 (users/records) |
| Password hashing | Argon2id |
| Refresh tokens stored hashed | Yes |
| Draft CMS not on public published endpoint | By design (status filter) |
| Payment gateway | Not activated |
| Secrets in repo | `.env` gitignored |
| npm audit | Outstanding triage |

Residual risk remains. No claim of ASVS certification.
