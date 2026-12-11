# Neptune Quest DXP — Threat Model (Stage A/B)

**Method:** STRIDE-lite on Stage B assets  
**Not a penetration test** — engineering threat model only.

---

## Assets

- Staff credentials and sessions  
- RBAC configuration  
- Audit logs  
- Future: PII, financial records, identity documents  

## Trust boundaries

Browser admin ↔ Nest API ↔ PostgreSQL / Redis  
Legacy marketing ↔ Express ↔ Supabase (out of DXP write scope)

---

## Key threats and mitigations

| Threat | Example | Mitigation |
|--------|---------|------------|
| Credential stuffing / brute force | Password spray on `/auth/login` | Throttle, Argon2id cost, generic errors |
| Stolen access token | XSS or device theft | Short TTL; refresh rotation; XSS defenses in admin |
| Refresh reuse | Stolen refresh replay | Rotate + detect reuse → revoke family |
| Privilege escalation | User edits own roles | Role changes require `rbac.manage`; never trust client role claims |
| IDOR | `/users/:id` without check | Guards + ownership/scope checks |
| Audit tampering | Delete audit rows | Append-only API; no update/delete endpoints |
| Secrets leakage | .env committed | `.env.example` only; gitignore; local Docker secrets |
| Dependency CVE | npm package | Regular `npm audit`; pin versions |
| SSRF / upload | Future media | Allowlists, size/type checks (Stage C) |

---

## Explicit non-claims

No third-party pen test has been performed. Residual risk remains.
