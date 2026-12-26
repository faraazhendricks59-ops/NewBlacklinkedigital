# BLACKLINE DATA CLASSIFICATION AND PROTECTION

## 1. Purpose

This document creates a consistent classification system for Blackline Digital's data and defines the appropriate treatment of each category.

Classification definition only; no encryption or access controls are deployed.

## 2. Classification categories

| Category | Description | Examples |
|----------|-------------|----------|
| Public | Information approved for public release | Public service catalogue |
| Internal | Company-internal operational records | Organisation structure, departments |
| Confidential | Sensitive information with access restrictions | Worker records, agent profiles, client records |
| Restricted | Highly sensitive operational information | Financial records, invoices, security incidents |
| Highly restricted | Most sensitive data | Credentials, keys, identity secrets |

## 3. Treatment by category

| Treatment | Public | Internal | Confidential | Restricted | Highly restricted |
|-----------|----------|----------|--------------|------------|-------------------|
| Encryption at rest | Optional | Required | Required | Required | Required |
| Encryption in transit | Required | Required | Required | Required | Required |
| Field-level encryption | No | No | Where justified | Where justified | Required |
| Access restrictions | None | Role-based | Role-based + need-to-need | Strict role-based | Minimal set + approval |
| Data masking | No | No | Where displayed externally | Required | Required |
| Redaction | No | No | In logs/traces | Required | Required |
| Backup protection | Standard | Standard | Encrypted | Encrypted + access-controlled | Encrypted + access-controlled |
| Export restrictions | No | Yes | Yes | Yes | Yes |
| Logging restrictions | No | No | Sensitive fields redacted | Sensitive fields redacted | Never logged |
| Retention | Per policy | Per policy | Per policy + legal | Per policy + legal | Per policy + legal |
| Deletion | Standard | Standard | Verified | Verified + approval | Verified + dual approval |
| Data residency | Any | Any | Documented | Documented | Documented + approved |

## 4. Secrets

Never place passwords, API keys, private keys, session secrets, or provider credentials in ordinary business tables as plaintext. Use the secrets-management boundary from Division 09.

## 5. Logging and traces

Sensitive data must not accidentally appear in logs, traces, test fixtures, or error messages. Sensitive fields are redacted before logging.

## 6. What is NOT done in this phase

- No encryption is configured.
- No access controls are deployed.
- No provider is selected (UDR-001 unresolved).

---
*Data Classification and Protection established for Phase 003*