# BLACKLINE POLICY-BASED AUTHORISATION MODEL

## 1. Purpose

This document defines the fine-grained policy and resource-based authorisation model for Blackline Digital.

Authorisation model definition only; no policy engine is claimed as implemented.

## 2. Policy evaluation factors

The policy engine evaluates:

| Factor | Description |
|--------|-------------|
| Principal identity | Who is making the request |
| Principal type | Owner, worker, client, agent, service, integration, infrastructure |
| Role | Roles assigned to the principal |
| Permission | Permission required for the action |
| Resource type | Type of resource being accessed |
| Resource identifier | Specific resource being accessed |
| Resource owner | Who owns the resource |
| Project | Project context |
| Client relationship | Whether principal is related to the client |
| Environment | Development, testing, staging, production |
| Requested action | Action being performed |
| Risk level | Risk associated with the action |
| Session trust | Trust level of the session |
| Device trust | Trust level of the device |
| Time constraints | Time-based access restrictions |
| Budget | Budget constraints (for agents) |
| Approval state | Whether approvals are in place |
| Delegated authority | Whether authority is delegated |

## 3. Authorisation rules

- Default deny: when a protected action cannot be safely authorised, deny
- A project worker may access only assigned projects
- A client may access only their own authorised workspace
- An AI agent may execute only approved tasks within its defined scope
- An integration may access only explicitly approved API capabilities
- A development service may not access production data
- RBAC alone is not sufficient; contextual policy decisions are required

## 4. Policy evaluation interface

The policy engine exposes interfaces for:
- Evaluating a proposed action against all factors
- Returning ALLOW/DENY with rationale
- Integration into backend request and service execution paths

## 5. What is NOT done in this phase

- No policy engine is deployed
- No policy rules are activated in production
- No authorisation middleware is installed

---
*Policy-Based Authorisation Model established for Phase 004*