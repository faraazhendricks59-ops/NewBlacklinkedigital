# BLACKLINE SECRET CLASSIFICATION POLICY

## 1. Purpose

This document defines the secret classification system for Blackline Digital's secrets management platform.

Classification definition only; no classification enforcement is claimed as implemented unless separately verified.

## 2. Classification categories

| Classification | Description | Examples |
|----------------|-------------|----------|
| Restricted | Standard sensitivity secrets | Service account passwords, API keys for non-financial services |
| Highly restricted | Sensitive credentials with elevated access requirements | Database admin credentials, infrastructure deployment credentials |
| Critical | Most sensitive credentials with maximum protection | Payment provider credentials, encryption keys, root certificates |

## 3. Classification handling requirements

| Handling aspect | Restricted | Highly restricted | Critical |
|----------------|------------|-------------------|----------|
| Storage | Encrypted at rest | Encrypted at rest with key separation | Encrypted at rest with dedicated key |
| Retrieval | Authorised retrieval | Authorised retrieval with secondary approval | Authorised retrieval with dual approval |
| Execution contexts | Authorised services only | Authorised services with scoped access | Authorised services with scoped and time-limited access |
| Logging restrictions | Metadata only, no values | Metadata only, no values | Metadata only, no values, access anonymised |
| Rotation requirements | Regular rotation schedule | Frequent rotation schedule | Continuous rotation where supported |
| Expiration handling | Expire and revoke | Expire and revoke with grace period | Expire and immediately revoke |
| Approval requirements | Owner or delegate approval | Owner or security team approval | Owner and security team approval |
| Audit requirements | Standard audit | Enhanced audit with access pattern analysis | Enhanced audit with anomaly detection |
| Recovery restrictions | Standard recovery | Restricted recovery with approval | Restricted recovery with dual approval |

## 4. Category mapping

| Credential type | Classification | Rationale |
|-----------------|-------------|-----------|
| API keys | Restricted | Standard API access credentials |
| OAuth access tokens | Restricted | Time-limited access tokens |
| OAuth refresh tokens | Confidential | Long-lived access tokens |
| Database credentials | Confidential | Direct database access credentials |
| Cloud provider tokens | Restricted | Cloud provider access credentials |
| Private keys | Highly restricted | Cryptographic private keys |
| Signing keys | Highly restricted | Cryptographic signing keys |
| Encryption keys | Critical | Data encryption keys |
| TLS certificates | Confidential | TLS certificate private keys |
| Webhook signing secrets | Restricted | Webhook verification secrets |
| Service credentials | Confidential | Service-to-service authentication |
| Session signing material | Confidential | Session signing keys |
| Recovery credentials | Confidential | Disaster recovery credentials |
| AI provider credentials | Confidential | AI model provider credentials |
| Payment provider credentials | Critical | Payment provider API credentials |
| Infrastructure deployment credentials | Highly restricted | Infrastructure deployment credentials |

## 5. What is NOT done in this phase

- No classification enforcement is deployed
- No secrets are classified or stored
- No classification engine is activated

---
*Secret Classification Policy established for Phase 008*