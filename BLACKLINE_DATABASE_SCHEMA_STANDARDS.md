# BLACKLINE DATABASE SCHEMA STANDARDS

## 1. Purpose

This document defines schema standards for Blackline Digital's databases.

Schema standards definition only; no schema is deployed to a provider.

## 2. Naming

Follow BLACKLINE_CANONICAL_DATA_MODEL.md:
- Tables: snake_case, plural.
- Columns: snake_case.
- Primary keys: `<entity>_id`, UUID.
- Foreign keys: `fk_<table>_<column>_<ref_table>`.
- Indexes: `idx_<table>_<column>`.
- Constraints: `uq_`, `chk_` prefixes.

## 3. Required columns

Every authoritative table includes:
- `<entity>_id` UUID PRIMARY KEY
- `created_at` TIMESTAMPTZ NOT NULL DEFAULT NOW()
- `updated_at` TIMESTAMPTZ NOT NULL DEFAULT NOW()
- `version` INTEGER NOT NULL DEFAULT 1
- `deleted_at` TIMESTAMPTZ NULL (soft deletion)
- `owning_division` VARCHAR(2) NOT NULL CHECK (01-22)

## 4. Constraints

- Foreign keys declared explicitly at the database level.
- ON DELETE RESTRICT by default (prevents orphaned records; cascading deletion avoided for financial/security/audit data).
- UNIQUE constraints where business uniqueness applies.
- NOT NULL unless documented.
- CHECK constraints for enumerations and ranges.

## 5. Indexing

- Indexes on foreign key columns.
- Indexes on frequently queried columns (status, environment, owning_division).
- No indexes on sensitive values that could enable inference attacks.

## 6. Classification

Every table and sensitive column carries a classification (Public, Internal, Confidential, Restricted, Highly restricted) stored in metadata.

## 7. What is NOT done in this phase

- No CREATE TABLE statements are executed against a provider.
- No migration is applied.

---
*Database Schema Standards established for Phase 003*