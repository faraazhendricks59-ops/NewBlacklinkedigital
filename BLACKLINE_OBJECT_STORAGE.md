# BLACKLINE OBJECT STORAGE ARCHITECTURE

## 1. Purpose

This document evaluates R2 and alternative storage arrangements for Blackline Digital's object storage requirements.

Architecture definition only; no object storage is provisioned or configured.

## 2. Storage requirements

| Requirement | Description |
|-------------|-------------|
| Documents | Document storage |
| Approved attachments | Approved attachment storage |
| Generated artefacts | Generated artefact storage |
| Build artefacts | Build artefact storage |
| Export packages | Export package storage |
| Backup objects | Backup object storage |
| Temporary processing files | Temporary processing file storage |
| Controlled agent workspace artefacts | Agent workspace artefact storage |

## 3. Bucket naming

Format: `CF-R2-{DOMAIN}-{ENVIRONMENT}-{NNN}`

- `CF` — Cloudflare prefix
- `{DOMAIN}` — uppercase domain code
- `{ENVIRONMENT}` — environment code (dev, test, staging, prod, agent)
- `{NNN}` — three-digit sequential number, zero-padded

Examples: `CF-R2-DOCUMENTS-001-prod-001`, `CF-R2-ARTEFACTS-001-dev-001`

## 4. Environment separation

- Object storage is environment-scoped
- Production objects are never stored in development/staging environments
- Bucket names are environment-specific

## 5. Object classification

| Classification | Description |
|---------------|-------------|
| Public | Information approved for public release |
| Internal | Company-internal operational records |
| Confidential | Sensitive information with access restrictions |
| Restricted | Highly sensitive operational information |
| Highly restricted | Most sensitive data |

## 6. Access permissions

- Object access is access-controlled
- Object access is authenticated and authorised
- Least privilege is applied
- Default deny: no access unless explicitly granted

## 7. Upload validation

- File size limits enforced
- Allowed file types enforced
- Content-type verification
- File signature inspection
- Filename sanitisation
- Path traversal prevention

## 8. Download authorisation

- Downloads are access-controlled
- Downloads are authorised
- Expiring access links are supported

## 9. Expiring access links

- Access links expire after defined period
- Expiring links are signed
- Expired links are rejected

## 10. Lifecycle policies

| Policy | Description |
|--------|-------------|
| Retention | Object retention period |
| Deletion | Object deletion procedure |
| Expiration | Object expiration |

## 11. Retention

- Object retention is defined per classification
- Retention policies are enforced
- Retention is audited

## 12. Deletion

- Object deletion is access-controlled
- Object deletion is audited
- Historical objects required for financial/security/legal reasons are never permanently deleted

## 13. Integrity checks

- Object integrity is verified
- Checksums are used for integrity verification
- Integrity failures are logged

## 14. Recovery

- Object recovery is supported
- Object recovery is authorised
- Object recovery is audited

## 15. Cost monitoring

- Object storage costs are monitored
- Cost implications are documented
- Cost alerts are configured

## 16. Cost implications and alternatives

- R2 costs are documented before activation
- Alternatives to R2 are evaluated
- R2 costs are not assumed to be free
- No paid storage is activated without owner authorisation

## 17. Avoid unnecessary storage duplication

- Object storage duplication is avoided
- Canonical business records are stored in the database, not object storage
- Object storage is for documents, artefacts and files, not business records

## 18. What is NOT done in this phase

- No R2 buckets are created.
- No objects are stored or retrieved.
- No R2 costs are activated.
- No provider resources are claimed as live without verification.

---
*Object Storage Architecture established for Phase 006*