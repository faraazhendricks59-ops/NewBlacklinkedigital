# BLACKLINE EVENT OUTBOX DATA MODEL

## 1. Purpose

This document establishes a database-compatible outbox pattern for Blackline Digital, coordinated with the Phase 002 event architecture.

Outbox model definition only; no outbox table is created or publisher is deployed.

## 2. Pattern

1. A business transaction occurs.
2. Its corresponding event is recorded atomically in the same transaction (outbox table).
3. A controlled publisher reads the outbox and publishes events to the transport.
4. Events are delivered to approved consumers.
5. Duplicate delivery is handled safely by consumers (idempotency).
6. Delivery attempts and failures are tracked.

This avoids a situation where a database update succeeds but its important event is permanently lost.

## 3. Outbox record structure

| Field | Type | Description |
|-------|------|-------------|
| outbox_id | UUID PK | Outbox record identifier |
| aggregate_type | VARCHAR | Type of the aggregate that produced the event |
| aggregate_id | UUID | Identifier of the aggregate |
| event_type | VARCHAR | Type of event |
| event_payload | JSONB | Event data |
| occurred_at | TIMESTAMPTZ | When the event occurred |
| published_at | TIMESTAMPTZ NULL | When published (NULL = pending) |
| publication_state | VARCHAR | PENDING, PUBLISHED, FAILED |
| retry_count | INTEGER | Number of delivery attempts |
| last_error | TEXT NULL | Last error message |
| next_retry_at | TIMESTAMPTZ NULL | Next retry timestamp |

## 4. Consumer idempotency

Consumers must:
- Track processed event identifiers.
- Reject duplicate event processing.
- Handle out-of-order delivery gracefully.

## 5. Retry and dead-letter

- Retry with exponential backoff and jitter.
- Bounded number of retry attempts.
- Failed events moved to a dead-letter table for manual review.
- Dead-letter events are not silently discarded.

## 6. Relationship to Phase 002

- Uses the same event naming conventions, schema versions, correlation IDs, and causation IDs.
- Does not build a second competing event architecture.
- Division 02 owns the platform event API; Division 03 owns the outbox data model.

## 7. What is NOT done in this phase

- No outbox table is created.
- No publisher is deployed.
- No event transport is provisioned.

---
*Event Outbox Data Model established for Phase 003*