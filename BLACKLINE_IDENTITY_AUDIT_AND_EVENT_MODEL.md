# BLACKLINE IDENTITY AUDIT AND EVENT MODEL

## 1. Purpose

This document integrates identity activity with the platform event and audit architecture.

Audit/event model definition only; no audit service is claimed as implemented.

## 2. Auditable identity events

| Event | Description |
|-------|-------------|
| Identity created | A new identity is created |
| Invitation issued | An invitation is issued |
| Invitation accepted | An invitation is accepted |
| Authentication succeeded | Authentication succeeds |
| Authentication failed | Authentication fails |
| Session created | A session is created |
| Session revoked | A session is revoked |
| MFA enrolled | MFA is enrolled |
| MFA removed | MFA is removed |
| Password changed | Password is changed |
| Role assigned | A role is assigned |
| Permission changed | A permission is changed |
| Scope changed | A scope is changed |
| Identity suspended | An identity is suspended |
| Identity revoked | An identity is revoked |
| Agent identity approved | An agent identity is approved |
| Service identity created | A service identity is created |
| Delegation created | A delegation is created |
| Delegation revoked | A delegation is revoked |
| Privileged action performed | A privileged action is performed |

## 3. Audit record attributes

| Field | Description |
|-------|-------------|
| initiating_principal | Principal performing the action |
| affected_identity | Identity affected by the action |
| action | Action performed |
| timestamp | Action timestamp |
| outcome | Action outcome |
| correlation_identifiers | Relevant correlation identifiers |

## 4. Security rules

- Audit records are protected from unauthorised alteration
- Passwords, authentication tokens, MFA secrets or other sensitive credentials are never recorded in audit events
- Audit records are tamper-evident and retained per retention policy

## 5. What is NOT done in this phase

- No audit service is deployed
- No audit records are created

---
*Identity Audit and Event Model established for Phase 004*