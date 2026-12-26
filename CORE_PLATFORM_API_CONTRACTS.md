# CORE PLATFORM API CONTRACTS

## 1. Purpose

This document defines internal API contracts for Blackline Digital's Core Platform.

API contract specification only; no running API is claimed as implemented.

See `apis/core-platform.openapi.yaml` for the machine-readable OpenAPI contract.

## 2. API design rules

- Resource-oriented URLs using kebab-case.
- Versioned API paths (`/v1/`).
- JSON request and response bodies.
- ISO 8601 timestamps.
- UUID resource identifiers.
- Standard HTTP status codes.
- Consistent error response format.
- Correlation IDs propagated through all calls.
- All protected operations enforce permissions on the server.
- Internal administrative APIs are not exposed to external clients.

## 3. API operations

| Operation | Method | Path | Auth | Authorisation |
|-----------|--------|------|------|---------------|
| Service registration | POST | /v1/services | Service identity | Service owner |
| Service metadata retrieval | GET | /v1/services/{id} | Service identity | Authorised caller |
| Service status update | PATCH | /v1/services/{id}/status | Service identity | Service owner |
| Service discovery | GET | /v1/discovery | Service identity | Authorised caller |
| Capability registration | POST | /v1/capabilities | Service identity | Service owner |
| Capability lookup | GET | /v1/capabilities/{id} | Service identity | Authorised caller |
| Configuration retrieval | GET | /v1/config/{key} | Service identity | Authorised caller |
| Configuration update | PUT | /v1/config/{key} | Service identity | Authorised caller (+ approval for security) |
| Feature state retrieval | GET | /v1/features/{id}/state | Service identity | Authorised caller |
| Event publication | POST | /v1/events | Service identity | Service owner |
| Event subscription registration | POST | /v1/subscriptions | Service identity | Service owner |
| Workflow definition registration | POST | /v1/workflows | Service identity | Service owner |
| Workflow status retrieval | GET | /v1/workflows/{id}/status | Service identity | Authorised caller |
| Environment lookup | GET | /v1/environments/{id} | Service identity | Authorised caller |
| Health reporting | POST | /v1/health | Service identity | Service owner |
| Emergency control request | POST | /v1/emergency | Operator identity | Operator |

## 4. Error codes

| Code | Meaning |
|------|---------|
| SERVICE_NOT_FOUND | Service does not exist |
| SERVICE_ALREADY_REGISTERED | Duplicate service registration |
| INVALID_SERVICE_IDENTITY | Service identity could not be validated |
| UNAUTHORISED | Caller lacks permission |
| FORBIDDEN | Caller is not authorised for this operation |
| CONFIGURATION_INVALID | Configuration failed validation |
| CAPABILITY_NOT_ACTIVE | Capability is not active |
| WORKFLOW_NOT_FOUND | Workflow does not exist |
| ENVIRONMENT_ISOLATION_VIOLATION | Cross-environment access attempted |
| EMERGENCY_UNAUTHORISED | Caller not authorised for emergency control |

## 5. Idempotency

State-changing operations (registration, update, event publication, emergency control) support idempotency keys to prevent duplicate operations from retries.

## 6. Rate limits

- Per-service and per-endpoint rate limits are enforced.
- Rate limit headers are returned in responses.

## 7. Audit requirements

- All administrative and security-affecting operations are audited.
- Audit records include: initiating identity, target, action, timestamp, result.
- Audit records are append-only and tamper-evident.

## 8. Versioning

- API versions are in the URL path (`/v1/`, `/v2/`).
- Breaking changes require a new version.
- Backward-compatible changes are additive within a version.

---
*Core Platform API Contracts established for Phase 002*