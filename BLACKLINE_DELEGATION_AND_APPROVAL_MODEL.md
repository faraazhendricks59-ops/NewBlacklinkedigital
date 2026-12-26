# BLACKLINE DELEGATION AND APPROVAL MODEL

## 1. Purpose

This document defines a controlled delegation model for Blackline Digital.

Delegation model definition only; no delegation service is claimed as implemented.

## 2. Delegation attributes

| Field | Description |
|-------|-------------|
| delegation_id | UUID primary key |
| delegation_issuer | Principal issuing the delegation |
| delegation_recipient | Principal receiving the delegation |
| delegated_permissions | Permissions being delegated |
| resource_scope | Resource scope |
| environment_scope | Environment scope |
| start_time | Start time |
| expiration | Expiration time |
| usage_limits | Usage limits |
| revocation | Revocation state |
| approval_references | Approval references |
| audit_history | Audit history |

## 3. Delegation rules

- Delegated authority must never exceed the authority of the issuer
- Prevent circular delegation
- Prevent uncontrolled privilege accumulation
- Approval is mandatory for high-risk access changes, privileged service access and sensitive financial operations
- Delegation expiration is enforced

## 4. Approval requirements

| Action | Approval required |
|--------|------------------|
| High-risk access changes | Yes |
| Privileged service access | Yes |
| Sensitive financial operations | Yes |
| Delegation creation | Where required by policy |

## 5. What is NOT done in this phase

- No delegation service is deployed
- No delegations are created

---
*Delegation and Approval Model established for Phase 004*