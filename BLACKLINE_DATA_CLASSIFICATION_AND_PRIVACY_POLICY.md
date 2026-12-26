# BLACKLINE DATA CLASSIFICATION AND PRIVACY POLICY

## 1. Purpose

This document creates a comprehensive information classification model for Blackline Digital.

Policy definition only; no data protection controls are claimed as implemented.

## 2. Classification categories

| Category | Description |
|----------|-------------|
| Public | Information approved for public release |
| Internal | Company-internal operational records |
| Confidential | Sensitive information with access restrictions |
| Restricted | Highly sensitive operational information |
| Highly restricted | Most sensitive data (credentials, keys, secrets) |

## 3. Handling requirements

| Handling aspect | Public | Internal | Confidential | Restricted | Highly restricted |
|-----------------|--------|----------|--------------|------------|-------------------|
| Storage | Standard | Encrypted | Encrypted | Encrypted | Encrypted |
| Access | None | Role-based | Role-based + need-to-know | Strict role-based | Minimal set + approval |
| Transmission | Plaintext | TLS | TLS | TLS | TLS |
| Logging | Allowed | Allowed | Redacted | Redacted | Never logged |
| Export | Allowed | Restricted | Restricted | Restricted | Prohibited |
| Retention | Per policy | Per policy | Per policy | Per policy + legal | Per policy + legal |
| Deletion | Standard | Standard | Verified | Verified | Verified + dual approval |
| Backup | Standard | Standard | Encrypted | Encrypted + access-controlled | Encrypted + access-controlled |
| Recovery | Standard | Standard | Authorised | Authorised | Authorised + dual approval |
| Sharing | Allowed | Internal only | Need-to-know | Approved only | Prohibited |
| AI processing | Allowed | Allowed | Restricted | Prohibited | Prohibited |

## 4. Data minimisation and purpose limitation

- Data minimisation: collect only data necessary for the stated purpose
- Purpose limitation: data used only for the purpose for which it was collected

## 5. Privacy controls

| Data type | Controls |
|-----------|----------|
| Workforce records | Access restricted, retention defined, deletion on departure |
| Client information | Client isolation, access scoped to client |
| Contact information | Purpose-limited, retention defined |
| Financial records | Encrypted, access-controlled, retention per financial rules |
| Authentication records | Protected, retention per security policy |
| Agent memory | Access-scoped, retention defined |
| Conversation and execution records | Access-scoped, retention defined |
| Uploaded files | Malware scanned, access-controlled, retention defined |
| Audit records | Tamper-evident, retention per compliance |
| Analytics and telemetry | Anonymised where possible, access-controlled |

## 6. Privacy-by-design requirements

- Purpose documentation for all data collection
- Appropriate access restrictions
- Retention rules
- Correction and deletion workflows
- Incident escalation
- Responsible processing

## 7. POPIA-aware engineering controls

- Purpose documentation
- Appropriate access restrictions
- Retention rules
- Correction and deletion workflows
- Incident escalation
- Responsible processing

## 8. Compliance disclaimer

Do not claim legal compliance or certification. Legal interpretations and final compliance decisions require appropriate review.

## 9. What is NOT done in this phase

- No encryption is configured
- No access controls are deployed
- No compliance certification is claimed

---
*Data Classification and Privacy Policy established for Phase 005*