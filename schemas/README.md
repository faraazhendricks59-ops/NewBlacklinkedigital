# Schemas

This directory contains the logical database schema artifacts for Blackline Digital's Data Architecture (Division 03, Phase 003).

## Files

- `blackline-data-model.sql` — Logical canonical data model DDL (PostgreSQL-compatible notation; logical only).
- `migrations/0001_initial_canonical_schema.sql` — Initial migration design (design only; not executed).

## Status

- **No database provider is selected** (UDR-001 unresolved — requires owner input).
- **No schema is executed against any provider.**
- **No migration is applied to any database.**
- Actual DDL must be adapted to the selected provider once UDR-001 is resolved.
