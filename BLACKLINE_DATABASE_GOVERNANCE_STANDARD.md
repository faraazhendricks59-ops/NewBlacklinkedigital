# BLACKLINE DATABASE GOVERNANCE STANDARD

## 1. Purpose

This standard defines the rules for database design, schema management, data access, integrity, backup, and governance across Blackline Digital. It ensures data is consistent, secure, recoverable, and owned by a single authoritative division.

## 2. Schema Ownership

- Each database table/schema has exactly one owning division per `BLACKLINE_22_DIVISION_OWNERSHIP_MODEL.md`.
- Division 03 (Database and Data Architecture) owns the data access layer and migration framework.
- Other divisions access data only through the owning division's typed data access layer — no direct cross-division database access.

## 3. Identifier Standards

- All tables use UUID primary keys.
- All tables have `created_at` and `updated_at` timestamps.
- Foreign keys declared explicitly.
- Soft deletes where data retention requires.
- Data classification column on sensitive tables (Public, Internal, Confidential, Restricted).

## 4. Relationship Integrity

- Foreign key constraints enforced at database level.
- Referential integrity maintained across related entities.
- Cascade rules defined per relationship (restrict, cascade, set-null).
- No orphan records; relationship integrity checked regularly.

## 5. Migration Discipline

- Versioned migrations with up/down support.
- Migrations are idempotent where possible.
- Migrations tested on staging before production.
- Migration locking to prevent concurrent runs.
- Migration history tracked in database.
- No schema changes outside the migration framework.
- No direct schema modifications.

## 6. Transaction Boundaries

- ACID transactions for financial and security data.
- Transaction boundaries kept minimal.
- Data validation at application layer; constraints enforced at database level.
- Check constraints, unique constraints, not-null constraints used appropriately.

## 7. Indexing and Query Performance

- Indexes on frequently queried columns and foreign keys.
- Query execution plans reviewed for performance.
- Connection pooling with configurable limits.
- Read replicas for read-heavy workloads.
- Parameterised queries only (no string concatenation) to prevent SQL injection.

## 8. Backup and Recovery

- Automated daily backups.
- Point-in-time recovery capability.
- Backup restore tested regularly (quarterly minimum).
- Backups encrypted at rest.
- Backup retention per data classification.
- Recovery Time Objective (RTO) and Recovery Point Objective (RPO) defined per service.

## 9. Data Classification and Retention

- Data classified as Public, Internal, Confidential, or Restricted.
- Classification governs access, storage, encryption, and retention.
- Retention periods defined per data class.
- Automated deletion enforced per retention policy.
- Deletion audited; data not retained beyond retention period.

## 10. Environment Isolation

- Multiple environments: dev, staging, production.
- Production data never in dev/staging without sanitisation.
- Environment-specific configuration; no cross-environment data leakage.

## 11. Governance

- Division 03 owns database governance.
- Schema changes require Division 03 approval and an ADR for significant changes.
- Data access through typed interfaces only; raw SQL prohibited in service code.

---
*Database Governance Standard established for Phase 001*