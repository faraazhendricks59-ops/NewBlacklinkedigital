# BLACKLINE API GOVERNANCE STANDARD

## 1. Purpose

This standard defines the rules for designing, versioning, securing, and governing all APIs in Blackline Digital. It ensures APIs are consistent, discoverable, secure, and evolve without breaking dependents.

## 2. API Design Standards

- Resource-oriented URLs using kebab-case (e.g., `/v1/agent-registrations`).
- HTTP methods used semantically: GET (read), POST (create), PUT/PATCH (update), DELETE (remove).
- Versioned API paths (`/v1/`, `/v2/`); version included in the URL path.
- JSON is the standard data interchange format.
- ISO 8601 for all timestamps.
- UUIDs for all resource identifiers.
- Standard HTTP status codes for responses.
- Consistent error response format:
  ```json
  {
    "error": {
      "code": "ERROR_CODE",
      "message": "Human readable message",
      "details": {}
    }
  }
  ```

## 3. OpenAPI Specification

- Every API has an OpenAPI 3.0 specification.
- Specifications stored in version control under `apis/`.
- Specifications validated before implementation.
- API changes require specification update; specification is the contract.

## 4. Authentication and Authorisation

- Per-endpoint authentication and authorisation enforced at the API gateway (Division 08) and service level.
- Service-to-service authentication via service tokens.
- Client authentication via client-facing identity provider (Division 04).
- Role-based (RBAC) and resource-based (ABAC) permissions.
- Default deny: no access unless explicitly granted.
- Tokens validated per request; authorisation results cached with TTL.

## 5. Request and Response Contracts

- Request validation: all inputs validated against OpenAPI schema; parameterised queries only (no string concatenation).
- Response validation: responses validated to prevent data leakage.
- Request size limits enforced.
- Idempotency keys required for state-changing operations.
- Pagination for list endpoints (cursor-based, consistent page size defaults).
- Rate limiting per client and per endpoint.

## 6. Error Structures

- Appropriate HTTP status codes: 400 (validation), 401 (auth), 403 (forbidden), 404 (not found), 409 (conflict), 422 (unprocessable), 429 (rate limited), 500 (server error).
- Error codes are stable and documented.
- No stack traces in production error responses.
- Correlation IDs propagated through all service calls for distributed tracing.

## 7. Versioning and Deprecation

- API versions in URL path (`/v1/`, `/v2/`).
- Backward-compatible changes within a version (additive fields only).
- Breaking changes require a new version.
- Deprecated fields marked for at least one version cycle.
- Clients notified of deprecation; migration path provided.

## 8. Auditability

- All API traffic logged for audit and observability.
- Authentication and authorisation events logged.
- Sensitive data redacted from logs.
- API access classified according to data classification.

## 9. Governance

- Division 08 owns the API platform and API governance.
- All API specifications reviewed before implementation.
- Breaking changes require Division 01 (architecture governance) approval.
- No endpoint exposed without authorisation and rate limiting.

---
*API Governance Standard established for Phase 001*