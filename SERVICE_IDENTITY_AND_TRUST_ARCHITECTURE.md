# SERVICE IDENTITY AND TRUST ARCHITECTURE

## 1. Purpose

This document defines the service-to-service trust model for Blackline Digital's Core Platform. It establishes how service identities are issued, owned, validated, and revoked, and how services authenticate and authorise each other.

Architecture foundation only; no credential issuance or runtime trust service is claimed as implemented.

## 2. Principal types

| Type | Description |
|------|-------------|
| Human user identity | Authenticated person |
| External client identity | External principal with scoped client-facing access |
| AI agent identity | Registered agent under defined policies |
| Backend service identity | Backend service for service-to-service communication |
| Integration identity | Third-party integration identity |
| Infrastructure identity | Infrastructure component identity |

## 3. Service identity

A service identity is independently verifiable. It is distinct from human, client, agent, integration, and infrastructure identities.

### Service identity issuance
- Service identities are issued through the Control Plane trust service.
- Each service receives a unique service identity at registration.
- Service identities are environment-scoped.

### Identity ownership
- The owning division is responsible for its service identities.
- The Control Plane trust service maintains the trust records.

### Credential references
- Credential references (not plaintext secrets) are stored in the service registry.
- Actual secrets are resolved through the secrets-management boundary (Division 09).
- Never store plaintext production secrets in source code or committed configuration.

### Authentication requirements
- Service-to-service calls require authenticated service identity.
- Authentication is enforced server-side by the receiving service and/or Control Plane.

### Token or credential validation boundaries
- Tokens are validated at service boundaries.
- Validation includes identity, scope, environment, and expiration.

### Rotation requirements
- Service credentials are rotated on a defined schedule.
- Rotation is handled through the secrets-management boundary.

### Revocation
- A service identity can be revoked by the Control Plane or owning division.
- Revoked services cannot authenticate or be discovered.

### Expiration
- Service identities and credentials have defined expiration.
- Expired identities are not trusted.

### Environment isolation
- Service identities are isolated by environment (dev, staging, production).
- A development identity cannot authenticate in production.

### Service-to-service authorisation
- Authorisation is evaluated per-call using the policy model (Division 04/05).
- Least privilege: a service receives only the permissions needed for its work.

### Trust failure behaviour
- Failed authentication: request rejected, event logged.
- Failed authorisation: request rejected, event logged.
- Revoked or expired identity: request rejected, service flagged for review.

## 4. What is NOT created in this phase

- No plaintext production secrets are created or stored.
- No permanent privileged service identities are created.
- No production credentials are issued.

Secure abstractions and documented interfaces are provided; a later secrets-management phase (Division 09, Phases 071–080) provides the complete implementation.

---
*Service Identity and Trust Architecture established for Phase 002*