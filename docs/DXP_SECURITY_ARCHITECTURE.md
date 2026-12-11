# Neptune Quest DXP — Security Architecture

**Stage:** A/B  
**References:** OWASP Top 10 (2021), OWASP ASVS L2 targets (progressive)

---

## 1. Principles

- Deny by default  
- Backend authorization only (UI hide is UX)  
- Least privilege DB role for the app  
- No secrets in repo or logs  
- Honest about residual risk — not “unhackable”

---

## 2. Controls (Stage B implements ★)

| Control | Status |
|---------|--------|
| Argon2id password hashing | ★ |
| Short-lived JWT access + rotating refresh (hashed at rest) | ★ |
| Login throttling | ★ |
| RBAC permissions on routes | ★ |
| Helmet security headers | ★ |
| Strict CORS allowlist | ★ |
| Zod/class validation on inputs | ★ |
| Prisma parameterized queries | ★ |
| Generic auth failure messages | ★ |
| Audit log for auth + admin mutations | ★ |
| MFA TOTP data model + optional enroll | ★ (enforce later via settings) |
| Private document storage | Stage C/E |
| CSP tuned for admin | ★ baseline |
| Dependency audit in CI docs | ★ process |
| CSRF | Low priority while Bearer tokens (not cookie-session SPA); revisit if cookie auth adopted |

---

## 3. Privilege model

Permissions as `resource.action` strings. Guards: `JwtAuthGuard` + `PermissionsGuard`.  
Super Admin bypass only via explicit `*.*` or `system.superadmin` permission — logged.

---

## 4. Data classes

| Class | Examples | Rules |
|-------|----------|-------|
| Public | Published CMS | Read-only public endpoints |
| Internal | Leads, quotes | Authenticated + permission |
| Sensitive | Passports, candidate docs | Restricted permissions + private storage |
| Secret | Password hashes, refresh hashes, TOTP secrets | Never return in API; never log |

---

## 5. Kenya DPA note

Engineering will support consent flags, access control, and retention settings. **Legal interpretation of lawful bases and retention periods requires professional review** — recorded as unresolved; no compliance certification claimed.
