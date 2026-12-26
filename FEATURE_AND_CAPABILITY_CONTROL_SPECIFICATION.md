# FEATURE AND CAPABILITY CONTROL SPECIFICATION

## 1. Purpose

This specification defines the central capability registry and feature-control foundation for Blackline Digital's Core Platform. It distinguishes between feature availability, activation, permission, and operational health — which must not be treated as interchangeable.

Specification foundation only; no runtime feature-control service is claimed as implemented.

## 2. Four distinct concepts

| Concept | Definition |
|---------|------------|
| Feature availability | Whether a capability exists in the installed system |
| Feature activation | Whether the capability is enabled in a particular environment or scope |
| Permission | Whether a specific principal is authorised to use the capability |
| Operational health | Whether the capability is currently functioning |

## 3. Capability registry

A capability definition contains:
- capabilityId (unique)
- name
- description
- owning division
- version
- dependencies (other capabilities required)
- version constraints
- default activation state per environment

A capability state contains:
- capabilityId
- environment
- scope
- activation state (active/inactive)
- activation history
- deactivation reason (if inactive)

## 4. Activation model

- Global capability definitions exist in the registry.
- Service-level capabilities can be scoped to specific services.
- Environment-specific activation: a capability may be active in dev but inactive in production.
- Scoped activation: activation can be limited to a scope (tenant, division, service).
- Dependency requirements: a capability can only activate if its dependencies are active.
- Version constraints: a capability may require a minimum version of a dependency.
- Activation history is recorded (who, when, why).
- Deactivation is supported with reason tracking.
- Emergency disabling is supported (see Emergency Control Architecture).

## 5. Enforcement

- A disabled feature must not become available simply because a user or agent directly calls its backend endpoint.
- The backend enforces the feature state and the relevant authorisation policy.
- Feature checks happen at the service boundary (server-side).

## 6. Permission integration

- Capability use requires both activation AND permission.
- Permission is evaluated using the authority model (Division 04/05).
- A principal may have permission but the feature may be inactive; in that case the feature is unavailable.

## 7. Status reporting

- Capability status includes: availability, activation, permission, health.
- Status is reported through the health and observability model (Division 20).

---
*Feature and Capability Control Specification established for Phase 002*