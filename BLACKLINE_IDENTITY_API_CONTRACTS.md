# BLACKLINE IDENTITY API CONTRACTS

## 1. Purpose

This document creates backend contracts for identity and access management operations.

API contract specification only; no running API is claimed as implemented.

See `apis/identity.openapi.yaml` for the machine-readable OpenAPI contract.

## 2. API design rules

- Follow BLACKLINE_API_GOVERNANCE_STANDARD.md (Phase 001)
- Versioned REST/OpenAPI contracts (/v1/)
- JSON request and response bodies
- ISO 8601 timestamps
- UUID resource identifiers
- Standard HTTP status codes
- Consistent error response format
- Correlation IDs propagated
- All protected operations enforce permissions on the server
- Internal administrative APIs are not publicly exposed without explicit protection

## 3. API operations

| Operation | Method | Path | Auth | Authorisation |
|-----------|--------|------|------|---------------|
| Identity registration | POST | /v1/identities | Service/operator identity | Authorised caller |
| Identity lookup | GET | /v1/identities/{id} | Service/operator identity | Authorised caller |
| Identity verification | POST | /v1/identities/{id}/verify | Operator identity | Operator |
| Authentication | POST | /v1/auth/authenticate | Client credentials | Caller |
| Session creation | POST | /v1/sessions | Authenticated principal | Caller |
| Session validation | GET | /v1/sessions/{id} | Authenticated principal | Caller |
| Session refresh | POST | /v1/sessions/{id}/refresh | Authenticated principal | Caller |
| Session revocation | DELETE | /v1/sessions/{id} | Authenticated principal | Caller |
| MFA enrolment | POST | /v1/mfa/enrol | Authenticated principal | Caller |
| MFA verification | POST | /v1/mfa/verify | Authenticated principal | Caller |
| Password recovery | POST | /v1/auth/recover | Unauthenticated (rate-limited) | Caller |
| Passkey registration | POST | /v1/passkeys/register | Authenticated principal | Caller |
| Role management | POST | /v1/roles | Operator identity | Operator |
| Permission lookup | GET | /v1/permissions | Service/operator identity | Authorised caller |
| Authorisation evaluation | POST | /v1/authz/evaluate | Service identity | Service owner |
| Scope assignment | POST | /v1/scopes | Operator identity | Operator |
| Workforce onboarding | POST | /v1/workforce/onboard | Operator identity | Operator |
| Workforce offboarding | POST | /v1/workforce/offboard | Operator identity | Operator |
| Agent identity registration | POST | /v1/agents | Operator identity | Operator |
| Service identity registration | POST | /v1/services/identity | Service identity | Service owner |
| Integration identity registration | POST | /v1/integrations/identity | Operator identity | Operator |
| Delegation management | POST | /v1/delegations | Delegation issuer | Issuer |
| Access review | POST | /v1/access-reviews | Operator identity | Operator |

## 4. For every operation

- Purpose
- Caller requirements
- Authentication
- Authorisation
- Request schema
- Response schema
- Validation
- Error behaviour
- Rate limiting
- Idempotency
- Audit requirements
- Versioning

## 5. What is NOT done in this phase

- No API is deployed
- No authentication endpoints are activated

---
*Identity API Contracts established for Phase 004*