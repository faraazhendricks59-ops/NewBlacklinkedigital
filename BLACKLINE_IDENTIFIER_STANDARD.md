# BLACKLINE IDENTIFIER STANDARD

## 1. Purpose

This document defines a consistent identifier strategy for Blackline Digital. Identifiers must avoid accidental information disclosure and must not be treated as substitutes for authorisation.

Identifier standard definition only; no identifier generation service is claimed as implemented.

## 2. Identifier categories

| Category | Format | Purpose |
|----------|--------|---------|
| Internal entities | UUID | Primary keys for all authoritative entities |
| Public-facing references | UUID (opaque) | References exposed externally where required |
| Events | UUID | Event identifiers |
| Workflows | UUID | Workflow definition and execution identifiers |
| Execution records | UUID | Execution record identifiers |
| Financial transactions | UUID | Invoice, payment, order identifiers |
| External provider references | String (provider-specific) | References to external system records |
| Audit events | UUID | Audit event identifiers |

## 3. Requirements

| Requirement | Description |
|-------------|-------------|
| Uniqueness | Identifiers unique within their scope (globally for UUIDs) |
| Collision handling | UUIDv4 collision probability negligible; retry on collision if ever detected |
| Identifier generation | UUIDv4 generated server-side |
| Identifier immutability | Identifiers never change after assignment |
| External reference mapping | Stored in a separate mapping table, not derived from internal IDs |
| Migration compatibility | Identifier format stable across schema migrations |

## 4. Security rules

- Sequential internal database IDs are never exposed as public security controls.
- Identifiers are not substitutes for authorisation (knowing an ID does not grant access).
- Public-facing references are opaque and do not reveal internal structure.

## 5. What is NOT done in this phase

- No identifier generation service is deployed.
- No external reference mapping table is created in a provider.

---
*Identifier Standard established for Phase 003*