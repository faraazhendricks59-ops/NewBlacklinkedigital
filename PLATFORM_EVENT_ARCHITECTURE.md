# PLATFORM EVENT ARCHITECTURE

## 1. Purpose

This document defines the foundational internal event model for Blackline Digital's Core Platform. The platform uses events to communicate important state changes across domains.

Architecture foundation only; no event transport or production queue is claimed as implemented.

## 2. Event model

Each event contains:
- eventId (unique identifier)
- eventName (namespaced, e.g., `platform.service.registered`)
- schemaVersion
- producerIdentity (service that produced the event)
- timestamp (ISO 8601)
- correlationId (for tracing related events)
- causationId (the event that caused this event, if any)
- environment
- payloadClassification (Public/Internal/Confidential/Restricted)
- payload (event data)
- eventOwnership (division that owns the event type)

## 3. Event types

| Type | Description | Example |
|------|-------------|---------|
| Domain event | Business domain state change | `client.project.created` |
| Platform event | Platform state change | `platform.service.registered` |
| Security event | Security-relevant occurrence | `security.authentication.failed` |
| Audit event | Auditable action | `audit.configuration.changed` |
| Operational event | Operational occurrence | `ops.deployment.started` |
| Workflow event | Workflow state change | `workflow.step.completed` |

## 4. Event lifecycle

- Producer publishes event with schemaVersion.
- Event is assigned eventId and timestamp.
- Consumers subscribe to event types.
- Delivery semantics: at-least-once where supported.
- Retry policy: exponential backoff with limit.
- Duplicate handling: consumers must be idempotent.
- Dead-letter handling: undeliverable events go to a dead-letter queue.
- Event retention: defined per classification.

## 5. Distinctions

- An event notification is NOT proof that the underlying operation succeeded.
- Consumers must validate events and handle duplicates safely.
- Events are not commands; they notify of state that has occurred.

## 6. Outbox design

- Where appropriate, an outbox-compatible design supports consistency between database transactions and event publication.
- Events are written to an outbox table within the same transaction as the business change.
- A separate process publishes outbox events to the transport.

## 7. Transport

- No paid messaging provider or production queue is introduced without explicit authorisation.
- An appropriate existing local or repository-supported implementation is used.
- Provider adapters abstract the transport for future provider selection.

## 8. Observability

- Event publication and delivery are observable (counts, latency, errors).
- Dead-letter queue depth is monitored.

---
*Platform Event Architecture established for Phase 002*