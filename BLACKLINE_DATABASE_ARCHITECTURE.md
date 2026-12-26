# BLACKLINE DATABASE ARCHITECTURE

## 1. Purpose

This document defines the database architecture for Blackline Digital's Core Internal Operating System. It establishes a reliable, secure, scalable, and maintainable data foundation that supports the complete 200-phase backend programme.

Database architecture definition only; no database is provisioned, no migration is executed against a production system, and no paid infrastructure is introduced. UDR-001 (database provider selection) remains unresolved and requires owner input before any database provider is selected or provisioned.

## 2. Scope

### In scope
- Storage technology evaluation and categorisation by data category
- Canonical data modelling standards
- Data domain ownership and boundaries
- Entity relationship catalogue
- Organisation and client data isolation
- Identifier architecture
- Schema standards
- Transaction and consistency model
- Event outbox data model
- Migration system standard
- Data versioning and historical integrity
- Data classification and protection
- Retention and deletion policies
- Backup and recovery architecture
- Database access layer architecture
- Connection and performance standards
- Analytics and intelligence data architecture
- Data governance and lineage
- Threat model

### Out of scope (deferred to later phases)
- Database provisioning (Phase 011, depends on UDR-001)
- Core entity schema implementation (Phase 012, depends on Phase 011)
- Migration framework implementation (Phase 013, depends on Phase 011)
- Production backup activation
- Paid storage or analytical warehouse

## 3. Storage technology categories

Blackline stores several categories of data. Each category maps to an appropriate storage technology based on its access patterns, integrity requirements, and operational characteristics. No provider is selected in this phase; UDR-001 records the unresolved provider decisions.

| Data category | Description | Appropriate storage category | Rationale |
|-------------|-------------|------------------------------|-----------|
| Transactional data | Authoritative business records (companies, workers, agents, clients, projects, invoices, orders) | Relational (RDBMS) | Strong consistency, ACID transactions, referential integrity, structured relationships |
| Operational data | Service state, workflow execution, health, coordination information | Relational + key-value | Transactional integrity for state; fast keyed access for coordination |
| Analytical data | Derived information for reporting, trends, forecasts, intelligence | Analytical / read model | Separated from transactional workloads to avoid destabilising operations |
| Event data | Records of meaningful changes and system activity | Event store / append-only log | Immutable, ordered, replayable, supports outbox pattern |
| Knowledge data | Structured knowledge, documentation relationships, retrieval metadata | Document / search index | Flexible schema, full-text search, relationship traversal |
| File and object data | Documents, attachments, generated artefacts, binary content | Object storage | Large binary content, separate from structured records |

### Guidance
- Do not introduce a separate database for every division. Use authoritative data ownership and clear access boundaries to determine storage responsibilities.
- Prefer a single authoritative relational database for transactional data (Division 03 owns the data access layer; Division 02 owns the platform registry).
- Use read models and analytical stores derived from transactional data; never let analytical workloads write directly to transactional tables.
- Vector storage may be considered for future knowledge and retrieval workloads (Division 19); no provider selected in this phase.

## 4. Architectural principles

- **One authoritative record per entity.** No duplicated or conflicting versions of the same business entity.
- **Clear ownership.** Every authoritative entity has one designated owning division.
- **Access through contracts.** Divisions reference other divisions' records by logical identifier; they do not silently create competing authoritative copies.
- **Data classification governs access.** Classification (Public, Internal, Confidential, Restricted, Highly restricted) determines encryption, access restrictions, masking, and retention.
- **Transaction boundaries respected.** No single database transaction coordinates operations across unrelated services.
- **Backup before change.** Schema and data changes are versioned, tested, and recoverable.

## 5. Division responsibilities (data)

Division 03 (Database and Data Architecture) owns:
- The data access layer, schema standards, migration system, and retention policies.
- Coordination of cross-division data access boundaries.
- Backup and recovery architecture (with Division 20).

Other divisions own their business data and access it through Division 03's data access layer contracts.

## 6. What is NOT done in this phase

- No database provider is selected or provisioned (UDR-001 unresolved).
- No production database is created or modified.
- No paid backup or analytical warehouse is activated.
- No existing data is destroyed, reset, or overwritten (there is no existing data in this documentation-only repository).

---
*Database Architecture established for Phase 003 — architecture and standards foundation only*