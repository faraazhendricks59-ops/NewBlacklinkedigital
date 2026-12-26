# BLACKLINE ROLE-BASED ACCESS CONTROL

## 1. Purpose

This document defines the role-based access control (RBAC) foundation for Blackline Digital.

RBAC definition only; no RBAC engine is claimed as implemented.

## 2. RBAC concepts

| Concept | Description |
|---------|-------------|
| Role | A collection of responsibilities or permission assignments |
| Permission | An explicitly defined action a principal may perform under specified conditions |
| Role assignment | Assignment of a role to a principal |
| Scope assignment | Assignment of scope (resources, projects, environments, organisational areas) |
| Role inheritance | Rules for how roles inherit permissions from other roles |
| Role lifecycle | States: Draft, Active, Deprecated, Revoked |
| Permission lifecycle | States: Draft, Active, Deprecated, Revoked |
| Delegation rules | Rules for delegating role-based authority |
| Assignment expiration | Role assignments may expire |
| Approval requirements | Some role assignments require approval |

## 3. Permission naming convention

Permissions use the format: `<domain>.<resource>.<action>`

Examples:
- `identity.user.read`
- `identity.user.invite`
- `identity.user.suspend`
- `workforce.worker.assign`
- `agent.identity.approve`
- `project.record.read`
- `finance.invoice.read`
- `platform.service.manage`
- `security.policy.manage`

These are naming examples, not an instruction to grant these permissions to any principal.

## 4. RBAC rules

- Roles must not automatically grant access beyond their defined scope
- No hardcoded role checks scattered throughout application modules
- Role assignments are evaluated by the central policy engine
- Permission checks are server-side
- Default deny: no permission unless explicitly granted

## 5. Role attributes

| Field | Description |
|-------|-------------|
| role_id | UUID primary key |
| role_name | Human-readable role name |
| description | Role description |
| status | Role lifecycle state |
| permissions | Set of permission identifiers assigned to the role |
| owning_division | Division responsible for the role |
| created_at | Creation timestamp |
| updated_at | Last update timestamp |

## 6. What is NOT done in this phase

- No RBAC engine is deployed
- No roles are pre-populated (no invented role assignments)
- No permission assignments are made to any principal

---
*Role-Based Access Control established for Phase 004*