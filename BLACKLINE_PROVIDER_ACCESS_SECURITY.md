# BLACKLINE PROVIDER ACCESS SECURITY SPECIFICATION

## 1. Purpose

This document defines strict provider access boundaries for Blackline Digital's Cloudflare infrastructure.

Access security definition only; no provider access is configured or credentials are created.

## 2. Access boundaries

| Element | Description |
|---------|-------------|
| Account-level access | Account-level access is controlled |
| Resource-level permissions | Resource-level permissions are enforced |
| Deployment credentials | Deployment credentials are controlled |
| API token scope | API token scope is limited |
| Worker bindings | Worker bindings are scoped |
| Environment secrets | Environment secrets are scoped |
| Service identities | Service identities are defined |
| Human operator access | Human operator access is controlled |
| Emergency administrative access | Emergency administrative access is controlled |
| Credential rotation | Credential rotation is supported |
| Revocation | Credential revocation is supported |
| Audit events | Access events are audited |

## 3. Least-privilege credentials

| Requirement | Description |
|-------------|-------------|
| Least privilege | Provider credentials use least privilege |
| Scope limitation | Credential scope is limited to required operations |
| Time limitation | Credential time limitation is enforced |
| Revocation | Credential revocation is supported |

## 4. Coordination with Division 09

| Requirement | Description |
|-------------|-------------|
| Secret storage | Coordinate secret storage with Division 09 |
| Credential references | Secret references are used, not plaintext |
| Secret rotation | Secret rotation follows Division 09 procedures |

## 5. What is NOT done in this phase

- No API tokens are requested, exposed, printed or committed.
- No account-level permissions are altered.
- No new credentials are created without explicit authorisation.
- No provider credentials are stored in source code.

---
*Provider Access Security Specification established for Phase 006*