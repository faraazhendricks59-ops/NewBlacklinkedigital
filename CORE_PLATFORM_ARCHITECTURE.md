# CORE PLATFORM ARCHITECTURE

## 1. Purpose

This document defines the architecture of the Core Platform for Blackline Digital — the shared backend foundation through which internal services identify themselves, register capabilities, discover approved dependencies, receive configuration, communicate through defined contracts, report health, and participate in controlled workflows.

This document is architecture and contract foundation only. No capability described here is claimed as implemented unless separately verified through engineering evidence.

## 2. Scope

### In scope
- Platform service registration and discovery
- Service identity and trust foundations
- Central platform configuration management
- Feature and capability control registry
- Platform event model foundation
- Workflow coordination foundation
- Environment architecture
- Health and operational status model
- Emergency control foundations
- Provider abstraction architecture
- Core platform data model
- Internal API contracts
- Failure and recovery model
- Threat model

### Out of scope (deliberately deferred)
- Full AI agent orchestration engine (Division 10, Phases 081–100)
- Complete Universal Task and Execution Engine (Division 10/16, Phases 165+)
- Business domain services (workforce, client, commercial, etc.)
- Production service instances
- Paid messaging or queue infrastructure
- Frontend interfaces

## 3. Architectural style

The Core Platform follows a **modular coordination-layer** architecture:

- **Control plane coordinates; workload services execute.** The Core Platform is the coordination layer. It does not execute business workloads.
- **Each business domain owns its logic and data.** The Core Platform provides shared coordination capabilities, not business logic.
- **Provider-abstracted.** Infrastructure dependencies are accessed through replaceable adapter interfaces.
- **Backend-first.** No frontend implementation during the 200-phase backend programme.
- **Documentation and contract foundation first.** Phase 002 establishes schemas, contracts, and standards; runnable service code is introduced in subsequent phases as a codebase is established.

## 4. Core Platform responsibilities vs. other divisions

| Responsibility | Core Platform (Div 02) | Owning division |
|----------------|----------------------|-----------------|
| Service registration | R | 02 |
| Service discovery | R | 02 |
| Service identity | R | 02 (in coordination with Div 04) |
| Service metadata | R | 02 |
| Platform configuration | R | 02 |
| Capability registry | R | 02 |
| Feature/activation state | R | 02 |
| Internal service contracts | R | 02 |
| Platform event model | R | 02 |
| Workflow coordination foundation | R | 02 |
| Environment model | R | 02 |
| Health reporting model | R | 02 |
| Emergency control foundations | R | 02 |
| Provider abstractions | R | 02 |
| Business domain logic | U | Respective division |
| Authoritative business data | U | Respective division (Div 03 for data layer) |
| Human identity & auth | U | Div 04 |
| Secrets management | U | Div 09 |
| Security policy & audit | U | Div 05 |
| API platform/gateway | U | Div 08 |

R = Responsible/Owner, U = Consumer/User

## 5. Control Plane and workload execution separation

### Control Plane responsibilities
- Service registration and discovery
- Platform configuration source of truth
- Service metadata and capability registry
- Feature controls and activation state
- Policy coordination points
- Environment configuration
- Operational health aggregation
- Workflow definitions and coordination foundations
- Quotas and platform limits
- Emergency stop signals
- Platform-level administrative operations

### Workload execution responsibilities
- Business processing
- Agent task execution
- Coding and builds
- External API requests
- Data processing
- Client project operations
- Background jobs
- Approved automation

### Boundary rules
- Workload services must not automatically receive administrative Control Plane authority.
- Workload services obtain narrowly scoped permissions through service identity and capability grants verified server-side.
- A workload service must not modify its own security policy or grant itself new capabilities.
- The Control Plane does not execute workloads; it delegates execution to execution services.

## 6. Platform components

| Component | Purpose | Interface | Data owned |
|-----------|---------|-----------|------------|
| Service registry | Register and discover backend services | Registry API | Service registry entries |
| Configuration service | Structured, validated, environment-aware config | Configuration API | Configuration values, versions |
| Capability registry | Feature/capability definitions and activation state | Capability API | Capability definitions, states |
| Event model | Internal event schemas and subscriptions | Event API | Event schemas, subscriptions |
| Workflow foundation | Workflow definitions and execution state foundations | Workflow API | Workflow definitions, executions |
| Health service | Health and operational status reporting | Health API | Health observations |
| Emergency control | Platform-level emergency controls | Emergency API | Emergency control records |
| Identity trust | Service identity and trust validation | Trust API | Service trust records |

## 7. Data ownership principle

The Core Platform owns platform-level coordination data only:
- Service registry entries
- Platform configuration values and versions
- Capability definitions and states
- Event schemas and subscriptions
- Workflow definitions and execution foundations
- Health observations
- Emergency control records

The Core Platform must not duplicate authoritative identity, user, client, or financial records owned by other divisions. It uses references and defined contracts when another division owns the data.

## 8. Versioning and compatibility

- Platform APIs are versioned in the URL path (`/v1/`, `/v2/`).
- Service registry entries carry a `version` and `metadataVersion`.
- Configuration carries a version and change history.
- Breaking changes require a new API version; backward-compatible changes are additive within a version.

## 9. Security boundary

- All protected Control Plane operations enforce server-side authorisation.
- Service registration requires authenticated service identity; anonymous or external-client registration is prohibited.
- A service cannot impersonate another registered service.
- Secret values are never stored in platform configuration; they are referenced and resolved through the secrets-management boundary (Division 09).

---
*Core Platform Architecture established for Phase 002 — architecture and contract foundation only*