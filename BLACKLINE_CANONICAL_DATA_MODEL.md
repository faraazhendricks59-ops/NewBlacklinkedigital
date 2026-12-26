# BLACKLINE CANONICAL DATA MODEL

## 1. Purpose

This document defines the canonical data modelling standard for Blackline Digital. It establishes common modelling conventions for every division so that data is consistent, maintainable, and governable across the complete 200-phase backend programme.

Data modelling standard only; no database schema is claimed as implemented.

## 2. Naming conventions

| Element | Convention | Example |
|---------|-----------|---------|
| Entity | PascalCase, singular | `Company`, `Worker`, `Project` |
| Table / collection | snake_case, plural | `companies`, `workers`, `projects` |
| Column / field | snake_case | `created_at`, `updated_at`, `service_identity` |
| Identifier column | `<entity>_id`, UUID | `company_id`, `worker_id` |
| Enumeration values | UPPER_SNAKE_CASE | `ACTIVE`, `SUSPENDED`, `DEPARTED` |
| Index | `idx_<table>_<column>` | `idx_workers_department_id` |
| Foreign key | `fk_<table>_<column>_<ref_table>` | `fk_workers_department_id_departments` |
| Unique constraint | `uq_<table>_<column>` | `uq_workers_email` |
| Check constraint | `chk_<table>_<column>_<rule>` | `chk_workers_status_valid` |

## 3. Identifier formats

- All authoritative entities use UUID primary keys (`<entity>_id`).
- Sequential identifiers are never exposed as public security controls.
- Identifiers are immutable once assigned.
- External reference mapping is stored separately (not derived from internal IDs).
- Identifiers are not substitutes for authorisation.

## 4. Relationship conventions

- Foreign keys declared explicitly at the database level.
- Every foreign key references an authoritative owner table.
- Unique constraints declared where business uniqueness applies (e.g., one email per worker).
- Nullability explicit: columns are `NOT NULL` unless a documented reason exists.
- Default values declared only where semantically meaningful.

## 5. Timestamps

Every authoritative table includes:
- `created_at` TIMESTAMPTZ NOT NULL DEFAULT NOW()
- `updated_at` TIMESTAMPTZ NOT NULL DEFAULT NOW()

## 6. Soft deletion

Soft deletion is the default for authoritative business records:
- `deleted_at` TIMESTAMPTZ NULL — when set, the record is logically deleted.
- Deleted records are excluded from standard queries by default.
- Permanent deletion requires an explicit, authorised operation and retention policy approval.

## 7. Record versioning

Every authoritative entity supports record versioning:
- `version` INTEGER NOT NULL DEFAULT 1 — incremented on each update.
- Optimistic locking uses the version column to prevent lost updates.

## 8. Audit references

Every write to authoritative data records:
- `created_by` — identity of the creating principal.
- `updated_by` — identity of the last updating principal.
- Change history retained per retention policy (see BLACKLINE_DATA_RETENTION_AND_DELETION.md).

## 9. Data classification

Every table and sensitive column carries a classification:
- Public, Internal, Confidential, Restricted, Highly restricted.

Classification determines encryption, access restrictions, masking, and retention.

## 10. Ownership and lifecycle

| Element | Convention |
|---------|-----------|
| Owner | `owning_division` VARCHAR(2) referencing division 01–22 |
| Lifecycle state | `lifecycle_state` VARCHAR(30) — Draft, Active, Suspended, Deprecated, Retired |

A division may reference another division's records but must not silently create a competing authoritative copy.

## 11. Replicated / cached information

For replicated or cached information, define:
- Source of truth (authoritative owner).
- Synchronisation mechanism (event outbox, change data capture, or scheduled sync).
- Update frequency.
- Conflict handling (last-write-wins, merge, or manual resolution).
- Staleness tolerance (maximum acceptable lag).
- Recovery behaviour (re-sync from source of truth).

## 12. What is NOT done in this phase

- No database schema is executed against a provider.
- No migration is applied to a production database.
- No provider-specific syntax is assumed (UDD-001 unresolved).

---
*Canonical Data Model established for Phase 003*