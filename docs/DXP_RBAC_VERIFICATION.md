# RBAC Verification

## Seeded roles (13)

Super Administrator, Managing Director, Operations Manager, Sales Manager, Travel Consultant, Content Editor, Finance Officer, Recruiter, Student Services Officer, Customer Support Officer, Marketing Manager, Supplier Manager, Read-only Auditor.

## Enforcement

- JWT strategy loads permission keys  
- `PermissionsGuard` + `@RequirePermissions`  
- Records controller asserts module `*.view` / `*.edit`  
- CMS publish requires `cms.publish`  
- Navigation filtered by permission  

## Manual checks performed

- Unauthenticated `/records/contacts` → 401  
- Super admin can create contacts/leads/pages  

## Remaining

- Automated matrix tests per role  
- MFA enforce policy (awaiting business approval)
