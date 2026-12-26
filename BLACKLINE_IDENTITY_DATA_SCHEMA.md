# BLACKLINE IDENTITY DATA SCHEMA

## 1. Purpose

This document defines identity-related data structures for Blackline Digital, coordinated with Division 03.

Data schema definition only; no database tables are created.

## 2. Identity entities

| Entity | Description | Owning division |
|--------|-------------|-----------------|
| Principals | Central identity registry | Division 04 |
| Human identities | Worker identity attributes | Division 04 |
| External client identity references | Client identity references | Division 04 |
| Agent identities | AI agent identities | Division 10 (data contracts via Division 04) |
| Service identities | Internal service identities | Division 04 |
| Integration identities | Third-party integration identities | Division 04 |
| Authentication methods | Authentication method records | Division 04 |
| Credentials metadata | Credential metadata (not plaintext) | Division 04 / 09 |
| Sessions | Session records | Division 04 |
| Roles | Role definitions | Division 04 |
| Permissions | Permission definitions | Division 04 |
| Role assignments | Role assignments | Division 04 |
| Scope assignments | Scope assignments | Division 04 |
| Policy decisions | Policy decision records | Division 04 / 05 |
| Delegations | Delegation records | Division 04 |
| Invitations | Invitation records | Division 04 |
| MFA enrolments | MFA enrolment records | Division 04 |
| Recovery codes | Recovery code records (hashed) | Division 04 |
| Workforce relationships | Department, team, supervisor | Division 04 / 16 |
| Access reviews | Access review records | Division 04 / 21 |
| Identity audit references | Identity audit references | Division 04 / 05 |

## 3. Common attributes

Every identity-related table follows BLACKLINE_CANONICAL_DATA_MODEL.md:
- UUID primary keys
- created_at, updated_at timestamps
- version for optimistic locking
- deleted_at for soft deletion
- owning_division for ownership
- Classification per data classification standard

## 4. Integrity rules

- Indexes, constraints and relationships are defined
- Historical assignments and revocation records are preserved
- No duplication of client, project, agent or company business data owned by other divisions
- References and defined contracts are used when another division owns the data

## 5. What is NOT done in this phase

- No database tables are created
- No migrations are executed against a provider

---
*Identity Data Schema established for Phase 004*