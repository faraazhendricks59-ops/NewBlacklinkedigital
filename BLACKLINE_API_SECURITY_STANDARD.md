# BLACKLINE API SECURITY STANDARD

## 1. Purpose

This document defines API security standards for Blackline Digital.

API security standard definition only; no API gateway is claimed as implemented.

## 2. Authentication

- All APIs authenticate callers
- Service-to-service authentication via service tokens
- Client authentication via client-facing identity provider
- No shared credentials

## 3. Authorisation

- Per-endpoint authentication and authorisation
- Role-based and resource-based permissions
- Least privilege enforced
- Default deny

## 4. Request validation

- All inputs validated against OpenAPI schema
- Request size limits enforced
- Idempotency keys for state-changing operations
- Request origin validation

## 5. Response security

- Sensitive data redacted from responses
- Standard error response format
- No stack traces to callers

## 6. Rate limiting

- Per-client and per-endpoint rate limits
- Rate limit headers in responses
- Abuse detection and automatic blocking

## 7. API versioning

- Versioned API paths (/v1/, /v2/)
- Backward-compatible changes within a version
- Breaking changes require new version
- Deprecation notice period

## 8. Audit

- All API traffic logged for audit
- Authentication and authorisation events logged
- Sensitive data redacted from logs

## 9. What is NOT done in this phase

- No API gateway is deployed
- No API is activated in production

---
*API Security Standard established for Phase 005*