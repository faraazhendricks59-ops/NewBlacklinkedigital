# BLACKLINE APPLICATION SECURITY STANDARD

## 1. Purpose

This document defines backend application security standards and reusable validation contracts for Blackline Digital.

Application security standard definition only; no application security middleware is claimed as implemented.

## 2. Input validation

- All inputs validated against schema
- Parameterised queries only (no string concatenation)
- Request size limits enforced
- Content-type validation
- Filename sanitisation
- Path traversal prevention

## 3. Output encoding

- Output encoded for target context
- Safe error responses (no stack traces to callers)
- Sensitive data redacted from responses

## 4. Authentication enforcement

- Authentication enforced on all protected endpoints
- Session validation on each request
- Token validation server-side

## 5. Authorisation

- Object-level authorisation
- Function-level authorisation
- Resource ownership validation
- Deny-by-default

## 6. Request security

- Idempotency for sensitive operations
- Replay protection where appropriate
- Request origin validation
- CSRF protection where browser cookie authentication is used
- XSS prevention
- SQL injection prevention
- Command injection prevention
- SSRF prevention
- Path traversal prevention
- Insecure deserialisation prevention
- Open redirect prevention

## 7. API lifecycle

- API versioning and deprecation security
- Abuse and automation protection

## 8. API contract requirements

Every API contract must define:
- Authentication requirements
- Authorisation requirements
- Validation requirements
- Rate-limit requirements
- Audit requirements
- Failure behaviour

## 9. CORS

CORS is not relied upon as an authorisation mechanism.

## 10. HTTP security headers

- Security headers configured
- Content-Type validation

## 11. What is NOT done in this phase

- No application security middleware is deployed
- No API is activated in production

---
*Application Security Standard established for Phase 005*