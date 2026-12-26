# BLACKLINE VERCEL PREVIEW DEPLOYMENT SECURITY STANDARD

## 1. Purpose

This document defines secure preview deployment controls for Blackline Digital's Vercel application hosting infrastructure.

Preview security definition only; no preview deployments are configured or activated.

## 2. Preview identity

| Element | Description |
|---------|-------------|
| Preview ID | Unique preview identifier |
| Preview name | Human-readable preview name |
| Preview environment | Preview environment |
| Preview source | Source branch or commit |

## 3. Access protection

| Requirement | Description |
|-------------|-------------|
| Preview access protection | Preview access is protected |
| Preview authentication | Preview authentication is required |
| Preview authorisation | Preview authorisation is enforced |

## 4. Environment restrictions

| Requirement | Description |
|-------------|-------------|
| Preview environment isolation | Preview environments are isolated |
| Preview data isolation | Preview data is isolated |
| Preview credential isolation | Preview credentials are isolated |

## 5. Data restrictions

| Requirement | Description |
|-------------|-------------|
| Preview data restrictions | Preview data is restricted |
| Production data in preview | Production data is not used in preview |
| Client data in preview | Client data is not exposed in preview |

## 6. Authentication requirements

| Requirement | Description |
|-------------|-------------|
| Preview authentication | Preview authentication is required |
| Preview authentication method | Authentication method is defined |
| Preview authentication scope | Authentication scope is defined |

## 7. Temporary access

| Element | Description |
|---------|-------------|
| Temporary access | Temporary access is supported |
| Access expiry | Temporary access expires |
| Access revocation | Temporary access is revoked |

## 8. Preview expiry

| Element | Description |
|---------|-------------|
| Preview expiry | Previews expire after defined period |
| Expiry policy | Expiry policy is defined |
| Expiry enforcement | Expiry is enforced |

## 9. External sharing rules

| Requirement | Description |
|-------------|-------------|
| External sharing | External sharing is restricted |
| External sharing authorisation | External sharing requires authorisation |
| External sharing audit | External sharing is audited |

## 10. Preview deployment audit events

| Event | Description |
|-------|-------------|
| Preview created | Preview creation is audited |
| Preview accessed | Preview access is audited |
| Preview expired | Preview expiry is audited |
| Preview deleted | Preview deletion is audited |

## 11. Preview cleanup

| Element | Description |
|---------|-------------|
| Preview cleanup | Previews are cleaned up |
| Cleanup trigger | Cleanup trigger is defined |
| Cleanup schedule | Cleanup schedule is defined |

## 12. Client access restrictions

| Requirement | Description |
|-------------|-------------|
| Client access restrictions | Client access to preview is restricted |
| Client data in preview | Client data is not exposed in preview |
| Internal administration in preview | Internal administration is not exposed in preview |

## 13. Preview security rules

| Rule | Description |
|------|-------------|
| No internal administration | Preview deployments must not expose internal administration |
| No agent execution | Preview deployments must not expose agent execution |
| No infrastructure controls | Preview deployments must not expose infrastructure controls |
| No restricted company records | Preview deployments must not expose restricted company records |
| No unauthorised access | Preview deployments must not expose data to unauthorised users |

## 14. What is NOT done in this phase

- No preview deployments are created.
- No preview access controls are activated.
- No preview environments are configured.

---
*Preview Deployment Security Standard established for Phase 007*