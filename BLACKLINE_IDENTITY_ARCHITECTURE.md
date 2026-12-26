# BLACKLINE IDENTITY ARCHITECTURE

## 1. Purpose

This document defines the identity architecture for Blackline Digital — the central identity, authentication, workforce and access management foundation. It establishes one authoritative identity architecture that every protected backend subsystem can rely on.

Identity architecture definition only; no identity service is claimed as implemented unless separately verified.

## 2. Scope

### In scope
- Principal types and identity lifecycle
- Owner authority
- Authentication architecture
- Session management
- MFA and passkeys
- Central RBAC
- Fine-grained policy and resource-based authorisation
- Workforce management architecture
- Operating mode integration
- Onboarding and offboarding
- AI agent identity integration
- Service and integration identities
- Delegation and approval architecture
- Access review and privilege governance
- Audit and identity event integration
- Data architecture and database implementation
- API and service contracts
- Threat model
- Testing and verification

### Out of scope (deferred to later phases)
- Identity service provisioning (depends on UDR-001 database provider selection)
- External authentication provider activation (requires explicit credentials; not activated in this phase)
- Frontend authentication pages, dashboards or workforce interfaces
- Production identity provider configuration

## 3. Separation of concerns

Identity, authentication, authorisation and session are separate concepts:

| Concept | Definition |
|---------|-----------|
| Identity | Who or what the principal is |
| Authentication | How the principal proves its identity |
| Authorisation | What the principal is permitted to do |
| Session | The temporary authenticated context through which a principal interacts |
| Role | A collection of responsibilities or permission assignments |
| Permission | An explicitly defined action a principal may perform under specified conditions |
| Scope | The resources, projects, environments or organisational areas to which authority applies |
| Delegation | A controlled transfer of limited authority to another principal |

These concepts are separate in the data model and implementation.

## 4. Central identity registry

Blackline maintains one central identity registry with:
- Unique identities for every principal
- Explicit principal types
- Defined identity lifecycle states
- Central enforcement of identity status changes

No division creates a competing identity system.

## 5. Security principles

- All protected operations enforce permissions on the server
- Hiding a UI element is never sufficient authorisation
- Default deny: no access unless explicitly granted
- Server-side authorisation on every protected operation
- No principal bypasses the central authority model
- Identity suspension or revocation invalidates active sessions and previously issued credentials
- All privileged actions are auditable
- No plaintext passwords, authentication tokens, MFA secrets or other credentials stored in audit events or ordinary tables

## 6. What is NOT done in this phase

- No identity service is deployed or activated
- No external authentication provider is activated (no invented credentials)
- No frontend authentication pages or workforce interfaces
- No fake accounts, fake workforce members or invented credentials
- No production identity provider configuration

---
*Identity Architecture established for Phase 004 — architecture and contract foundation only*