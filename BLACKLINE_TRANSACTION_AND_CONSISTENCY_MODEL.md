# BLACKLINE TRANSACTION AND CONSISTENCY MODEL

## 1. Purpose

This document defines transaction boundaries and consistency guarantees across Blackline Digital's major domains.

Transaction model definition only; no transactional code is claimed as implemented.

## 2. Consistency levels

| Level | Description | Use cases |
|-------|-------------|-----------|
| Strong consistency | Immediate visibility of committed changes | Financial transactions, permission changes, security-critical operations |
| Eventual consistency | Changes propagate over time | Analytical data, read models, non-critical notifications |

## 3. Transaction boundaries

- One database transaction coordinates operations within a single bounded context/service.
- Do not assume one database transaction can safely coordinate operations across unrelated services.
- For distributed workflows, use explicit coordination patterns (saga, outbox, event-driven).

## 4. Isolation and locking

- Default isolation level: Read Committed.
- Serializable isolation where financial correctness requires it.
- Optimistic locking using `version` column for concurrent updates.
- Pessimistic locking only where explicitly justified.

## 5. Idempotency and duplicate handling

- State-changing operations support idempotency keys.
- Duplicate requests with the same idempotency key return the original result.
- Unique constraints enforce idempotency at the database level where applicable.

## 6. Retry and deadlock handling

- Transaction retries with exponential backoff and jitter.
- Deadlock detection and retry (bounded number of attempts).
- Failed transactions roll back completely; no partial state.

## 7. Consistency by domain

| Domain | Consistency | Rationale |
|--------|------------|-----------|
| Financial | Strong | Transaction history and reconciliation require correctness |
| Permissions | Strong | Security decisions must be immediately consistent |
| Workflow execution | Strong (per step) | Step state transitions must be atomic |
| Analytics | Eventual | Derived data can lag |
| Knowledge | Eventual | Search/index propagation acceptable |

## 8. What is NOT done in this phase

- No transactional code is deployed.
- No database provider is configured.

---
*Transaction and Consistency Model established for Phase 003*