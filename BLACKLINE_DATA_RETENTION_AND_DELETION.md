# BLACKLINE DATA RETENTION AND DELETION

## 1. Purpose

This document defines lifecycle policies for major record types in Blackline Digital.

Retention definition only; no retention jobs are deployed.

## 2. Record lifecycle

| Stage | Description |
|-------|-------------|
| Creation | Record created with ownership and provenance |
| Validation | Record validated against schema and business rules |
| Active use | Record in normal operation |
| Modification | Record updated (versioned, audited) |
| Archival | Record moved to archive storage |
| Retention | Record retained per policy |
| Legal hold | Record preserved for legal/regulatory reasons |
| Deletion | Record removed (soft or permanent) |
| Recovery limitations | Limits on recovering deleted data |

## 3. Retention by category

| Category | Retention | Notes |
|----------|-----------|-------|
| Financial records | 7+ years (or per legal requirement) | Immutable history |
| Audit logs | Per compliance requirement | Tamper-evident |
| Worker records | Employment duration + defined period | Post-departure per policy |
| Client records | Client relationship duration + defined period | Per agreement |
| Event data | Defined period (shorter than business records) | Replayable within period |
| Operational/health data | Short period (days to weeks) | Monitoring data |
| Knowledge documents | Indefinite with versioning | Source provenance retained |

## 4. Soft vs. permanent deletion

- Soft deletion is the default (record retained, marked `deleted_at`).
- Permanent deletion requires explicit authorised operation and retention policy approval.
- Historical records required for financial, security, or legal reasons are never permanently deleted.

## 5. Deletion across stores

Deleted records handled in:
- Search indexes: removed or marked deleted.
- Caches: invalidated.
- Analytical stores: handled per retention (derived data may retain aggregates).
- Backups: retained until backup expiration, then purged.
- Replicas: propagated through normal replication.
- Object storage: objects deleted or retained per policy.

## 6. Privacy and legal

Future privacy and legal workflows can be implemented without compromising critical financial or security history. Do not claim POPIA compliance simply because a retention policy is documented.

## 7. What is NOT done in this phase

- No retention jobs are scheduled.
- No deletion procedures are activated.

---
*Data Retention and Deletion established for Phase 003*