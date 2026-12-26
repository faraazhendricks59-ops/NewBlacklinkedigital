# BLACKLINE EVENT NORMALISATION SPECIFICATION

## 1. Purpose

This document defines a canonical event envelope for Blackline Digital's Universal Integration Platform.

Specification definition only; no event normalisation system is claimed as implemented unless separately verified.

## 2. Canonical event envelope

| Field | Description |
|-------|-------------|
| Event ID | Unique event identifier |
| Event type | Event type |
| Schema version | Schema version |
| Provider ID | Provider identifier |
| Integration ID | Integration identifier |
| Environment | Environment |
| Event timestamp | Event timestamp |
| Received timestamp | Received timestamp |
| Correlation ID | Correlation identifier |
| Source identity | Source identity |
| Payload classification | Payload classification |
| Payload reference | Payload reference |
| Processed status | Processed status |

## 3. Event processing rules

| Rule | Description |
|------|-------------|
| Schema evolution | Schema evolution is supported |
| Event validation | Events are validated |
| Duplicate events | Duplicate events are handled |
| Event ordering | Event ordering is respected |
| Retry handling | Retry handling is performed |
| Failed event isolation | Failed events are isolated |
| Event retention | Event retention is enforced |
| Sensitive payload redaction | Sensitive payloads are redacted |

## 4. Integration with Division 02 and Division 03

| Requirement | Description |
|-------------|-------------|
| Division 02 platform event architecture | Integrates with Division 02's platform event architecture |
| Division 03 data consistency model | Integrates with Division 03's data consistency model |
| Outbox pattern | Uses outbox pattern where transactional consistency is required |

## 5. What is NOT done in this phase

- No event normalisation system is deployed
- No events are emitted or consumed

---
*Event Normalisation Specification established for Phase 008*