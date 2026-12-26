# BLACKLINE DATABASE THREAT MODEL

## 1. Purpose

This document creates a threat model covering Blackline Digital's database architecture.

Threat model documentation only; no security certification or compliance is claimed.

## 2. Threats

| Threat | Asset | Impact | Mitigation |
|--------|-------|--------|------------|
| SQL injection | Transactional data | Data exposure, modification | Parameterised queries, input validation |
| Unauthorised query access | Confidential data | Data exposure | Server-side authorisation, role-based access |
| Sensitive field exposure | Confidential/Restricted data | Data exposure | Field-level encryption, field exclusion |
| Data leakage through error messages | Any data | Information exposure | Safe error responses, no stack traces |
| Improper logging of confidential data | Logs | Data exposure | Redact sensitive fields before logging |
| Cross-client data access | Client data | Data exposure | Server-side isolation, explicit ownership |
| Unauthorised schema modification | Schema | Data integrity loss | Migration review, access controls |
| Backup data exposure | Backups | Data exposure | Encrypted backups, access controls |
| Insider data modification | Authoritative data | Integrity loss | Audit logging, change tracking |

## 3. Controls

- Parameterised queries only.
- Server-side authorisation on all data access.
- Sensitive fields excluded from query results based on classification.
- Safe error responses (no stack traces to callers).
- Redact sensitive fields before logging.
- Encrypted backups with access controls.
- Audit logging for all changes to authoritative data.
- Migration review through architecture governance.

## 4. What is NOT claimed

- No security certification.
- No regulatory compliance claim (do not claim POPIA compliance merely because policies are documented).

---
*Database Threat Model established for Phase 003*