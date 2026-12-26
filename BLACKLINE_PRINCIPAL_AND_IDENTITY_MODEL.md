# BLACKLINE PRINCIPAL AND IDENTITY MODEL

## 1. Purpose

This document defines the principal types and identity model for Blackline Digital's central identity registry.

Identity model definition only; no identity registry is claimed as implemented.

## 2. Principal types

| Type | Description | Authority scope |
|------|-------------|-----------------|
| Owner | Company operator | Ultimate authority; approves all changes, payments, emergency controls |
| Authorised human worker | Explicitly invited and authorised | Scoped by role, department, assignment |
| External client | External principal | Narrowly scoped to own client-facing resources only |
| AI agent | Registered identity | Scoped by capabilities, permissions, budget, approvals |
| Internal service | Backend service | Scoped to its own domain responsibilities |
| Integration identity | Third-party integration | Scoped to declared integration permissions |
| Infrastructure identity | Infrastructure component | Scoped to infrastructure responsibilities |

## 3. Principal separation

- Owner is distinct from authorised human workers, AI agents, clients, services and integrations
- An AI agent must not impersonate the owner or an ordinary human worker
- A service identity must not authenticate as a human user
- An integration identity must not receive unrestricted access to the complete Blackline database
- Each principal type has its own identity lifecycle and attribute set

## 4. Identity attributes

Every identity record contains:

| Field | Description |
|-------|-------------|
| identity_id | UUID primary key |
| principal_type | One of: owner, worker, client, agent, service, integration, infrastructure |
| identity_name | Human-readable name |
| status | Lifecycle state (Pending, Invited, Active, Suspended, Locked, Revoked, Departed, Archived) |
| owning_division | Division responsible (01-22) |
| environment | Environment scope |
| created_at | Creation timestamp |
| updated_at | Last update timestamp |
| deleted_at | Soft deletion timestamp |
| version | Record version for optimistic locking |
| created_by | Principal that created this identity |
| last_verified_at | Last successful verification timestamp |

## 5. Identity lifecycle states

| State | Description |
|-------|-------------|
| Pending | Identity created but not yet invited or activated |
| Invited | Invitation issued, awaiting acceptance |
| Active | Identity is active and may authenticate |
| Suspended | Temporarily deactivated; authorised status retained but access blocked |
| Locked | Temporarily locked due to security policy (e.g., failed authentication attempts) |
| Revoked | Access permanently removed; credential invalidated |
| Departed | Worker/agent no longer participates; historical records preserved |
| Archived | Identity retained for audit; no access |

## 6. Lifecycle transitions

| From → To | Authority required |
|-----------|-------------------|
| Pending → Invited | Owner or authorised administrator |
| Invited → Active | Invitation accepted + authentication setup |
| Active → Suspended | Owner or authorised administrator |
| Suspended → Active | Owner or authorised administrator |
| Active → Locked | Security policy (e.g., failed authentication threshold) |
| Locked → Active | Owner or authorised administrator (after review) |
| Active → Revoked | Owner or authorised administrator |
| Active → Departed | Offboarding workflow completion |
| Any → Archived | After retention period, authorised administrator |

## 7. Suspension and revocation

- A suspended or revoked identity must not continue accessing protected operations through an existing session or previously issued credential
- Identity status changes are enforced centrally — sessions and credentials are invalidated on status change
- Revoked identities cannot re-register without explicit owner authorisation
- Departed identities retain historical records (no deletion of historical work)

## 8. What is NOT done in this phase

- No identity registry is deployed
- No identity lifecycle enforcement engine is activated
- No identities are created (no fake accounts, no invented workforce)

---
*Principal and Identity Model established for Phase 004*