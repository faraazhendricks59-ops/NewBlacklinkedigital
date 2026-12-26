# BLACKLINE DATABASE MIGRATION STANDARD

## 1. Purpose

This document establishes a disciplined database migration system for Blackline Digital.

Migration standard definition only; no migration tooling is deployed to a provider.

## 2. Migration principles

Every schema change must be:
- Version controlled.
- Ordered.
- Reproducible.
- Documented.
- Reviewable.
- Validatable.
- Recoverable where possible.

Never silently reset an existing database to apply a schema. Never run destructive production migrations.

## 3. Migration structure

| Field | Description |
|-------|-------------|
| Migration identifier | `<timestamp>_<description>` (e.g., `20260101000000_create_companies`) |
| Up migration | Applies the schema change |
| Down migration | Reverts the change where possible |
| Metadata | Author, timestamp, description, division |
| Locking | Migration lock to prevent concurrent runs |
| Failure handling | Rollback on failure; do not proceed partially |

## 4. Ordering and dependencies

- Migrations are ordered by timestamp.
- Dependency ordering recorded explicitly where migrations depend on each other.
- Compatibility windows: new code must work with both old and new schema during deployment.

## 5. Backfills and data migrations

- Data backfills are separate migrations from schema changes.
- Backfills are tested with production-like data volumes.
- Backfills are idempotent where possible.

## 6. Rollback limitations

- Down migrations revert schema changes.
- Data migrations may not be fully reversible (documented per migration).
- Forward-fix strategy: fix forward rather than roll back for data-loss-risk migrations.

## 7. Coordination

- Division 03 owns the migration system.
- Coordinate with Division 02 before implementing database-specific schemas.
- Migrations are reviewed through the architecture governance process (Division 01).

## 8. What is NOT done in this phase

- No migration tooling is installed or configured.
- No migration is executed against a database.
- No database provider is selected (UDR-001 unresolved).

---
*Database Migration Standard established for Phase 003*