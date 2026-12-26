# BLACKLINE HUMAN SUPERVISION AND ESCALATION MODEL

## 1. Purpose

This document defines human supervision and escalation for Blackline Digital's Agent Operating System.

Specification definition only; no supervision system is claimed as implemented unless separately verified.

## 2. Approval Triggers

| Trigger Condition | Description |
|-------------------|-------------|
| Operation requires approval | Task requires explicit approval |
| Policy evaluation uncertain | Policy evaluation is uncertain |
| Policy evaluation denies execution | Policy evaluation denies execution |
| Financial or commercial commitment | Financial or commercial commitment proposed |
| Security incident requires intervention | Security incident requires human intervention |
| Task exceeds authority or budget | Task exceeds agent authority or budget |
| Required information missing | Required information is missing |
| Client issue requires authorised handling | Client issue requires authorised human handling |
| Execution environment unsafe or degraded | Execution environment is unsafe or degraded |
| High-impact operation cannot be completed safely | High-impact operation cannot be completed safely |

## 3. Approval Record Fields

| Field | Description |
|-------|-------------|
| Approval ID | Unique approval identifier |
| Related task | Related task identifier |
| Requesting agent or human | Identity of requesting principal |
| Requested operation | Operation requested |
| Full operation context | Full operation context |
| Risk level | Risk level of operation |
| Impact description | Impact description |
| Required permission | Permission required |
| Relevant evidence | Relevant evidence |
| Budget implications | Budget implications |
| Expiry | Approval expiry |
| Approver eligibility | Approver eligibility |
| Approval status | Pending, Approved, Rejected, Expired, Withdrawn, Cancelled |
| Decision reason | Decision reason |
| Decision timestamp | Decision timestamp |

## 4. Approval Rules

| Rule | Description |
|------|-------------|
| Explicit approval required | Approval is explicit, not implicit |
| Approvals are attributable | Approvals are attributable to approver |
| Approvals are auditable | All approvals are auditable |
| One approval ≠ blanket approval | Approval for one operation does not authorize unrelated future operations |
| Expiry enforced | Approval expiry is enforced |
| Scope enforced | Approval scope is enforced |
| Environment enforced | Approval environment is enforced |
| Target-resource enforced | Approval target-resource is enforced |
| No self-approval | Agent cannot approve its own restricted action |
| No self-approval by owner | Agent cannot approve on behalf of owner |
| No impersonation | Agent cannot impersonate human approver |

## 5. Approval Status Transitions

| From State | To State | Authorised Actor | Required Approval |
|------------|----------|-----------------|-------------------|
| Pending | Approved | Approver | Approval authority |
| Pending | Rejected | Approver | Approval authority |
| Pending | Expired | System | Expiry policy |
| Pending | Withdrawn | Requester | Withdrawal authority |
| Pending | Cancelled | Approver | Cancellation authority |

## 6. What is NOT done in this phase

- No approval system is deployed
- No approvals are created or processed
- No escalation system is deployed

---
*Human Supervision and Escalation established for Phase 009*