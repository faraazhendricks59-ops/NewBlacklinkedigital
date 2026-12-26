# BLACKLINE CENTRAL SECURITY POLICY SPECIFICATION

## 1. Purpose

This document defines a reusable backend security policy contract for Blackline Digital.

Policy specification definition only; no policy engine is claimed as implemented.

## 2. Policy decision inputs

Policy decisions must support the following inputs:

| Input | Description |
|-------|-------------|
| Principal identity | Who is making the request |
| Principal type | Owner, worker, client, agent, service, integration, infrastructure |
| Role and permission | Roles and permissions assigned to principal |
| Requested action | Action being performed |
| Resource identifier | Specific resource being accessed |
| Resource classification | Data classification of resource |
| Project and environment | Project and environment context |
| Ownership and relationship | Principal's relationship to resource |
| Session trust | Trust level of the session |
| Device trust | Trust level of device (where available) |
| Request origin | Origin of the request |
| Risk level | Risk associated with the action |
| Time restrictions | Time-based access restrictions |
| Approval requirements | Whether approvals are in place |
| Delegation context | Whether authority is delegated |
| Agent execution scope | Agent's execution scope |
| Budget and resource constraints | Budget/resource limits |

## 3. Policy outcomes

| Outcome | Description |
|---------|-------------|
| Allow | Request is permitted |
| Deny | Request is rejected |
| Require additional verification | MFA or step-up authentication required |
| Require human approval | Human approver must authorise |
| Restrict scope | Access limited to subset |
| Require step-up authentication | Stronger authentication required |
| Escalate for security review | Security team must review |

## 4. Policy decision rules

- Security decisions must be server-side
- Default deny: missing, malformed, unavailable or contradictory policy inputs cannot accidentally grant access
- All applicable factors must be satisfied for ALLOW
- Any DENY condition results in DENY

## 5. Policy decision metadata

| Field | Description |
|-------|-------------|
| Decision ID | Unique identifier |
| Timestamp | Decision time |
| Principal identity | Principal making request |
| Requested action | Action requested |
| Resource identifier | Resource accessed |
| Outcome | Allow/Deny/Require verification/etc. |
| Reason | Structured denial reason |
| Risk level | Risk assessed |
| Correlation ID | Related request ID |

## 6. Denial reason consistency

Denial reasons must not expose sensitive internal information to external clients. Generic denial reasons are returned to unauthorised callers; detailed reasons are logged server-side.

## 7. Integration with Phase 004

This policy specification integrates with Phase 004 identity and access interfaces rather than creating a competing identity system.

## 8. What is NOT done in this phase

- No policy engine is deployed
- No policy rules are activated in production

---
*Central Security Policy Specification established for Phase 005*