# BLACKLINE MASTER ARCHITECTURE

## 1. Purpose

This document defines the master architecture of Blackline Digital — a private, company-owned internal operating system. It establishes the major backend domains, system boundaries, service responsibilities, dependencies, and integration principles. This architecture is documentation and design foundation only; no capability described here is claimed as implemented unless separately verified.

## 2. Architectural Style

Blackline uses a **modular, service-oriented backend architecture** with:

- A **central control plane** for coordination, configuration, trust, and policy decisions.
- **Narrowly scoped workload execution services** for actual work performed by agents, applications, integrations, and engineering environments.
- **Strict separation** between control plane and workload execution.
- **Provider-abstracted infrastructure** so Blackline is not locked into a single vendor.
- **Backend-first delivery**: all 200 backend phases complete before any frontend design or implementation.

## 3. System Context

Blackline operates as a private system with four principal types:

- **Company Operator** — holds ultimate authority over the system.
- **Authorised Human Workers** — explicitly invited and authorised by the operator.
- **AI Agents** — registered identities operating under defined policies, scopes, permissions, and budgets.
- **External Clients** — external principals with narrowly scoped access to their own client-facing resources only.

Clients never automatically receive access to internal command centres, employee records, private agent conversations, source code, infrastructure controls, secrets, financial records, or other clients' information.

## 4. Backend Domains (22)

The architecture is organised into 22 backend domains. Each domain has a defined purpose, responsibilities, boundaries, data ownership, dependencies, interfaces, security requirements, failure modes, recovery requirements, and integration requirements.

| # | Domain | Purpose | Owning Service |
|---|--------|---------|----------------|
| 1 | Core Platform & Control Plane | Service registration, discovery, configuration, trust, policy, emergency controls | Control Plane Service |
| 2 | Database & Data Architecture | Authoritative transactional data, schemas, migrations, backup, retention | Data Service |
| 3 | Identity & Access Management | Identity, authentication, sessions, RBAC, ABAC, authorisation | Identity Service |
| 4 | Security & Privacy | Encryption, audit, rate limiting, privacy controls, incident management | Security Service |
| 5 | Infrastructure & Edge Systems | Cloudflare edge, DNS, WAF, Workers, isolated execution | Infrastructure Service |
| 6 | Application Hosting & Deployment | Vercel hosting, builds, previews, deployment, rollback | Hosting Service |
| 7 | Integration & API Platform | API gateway, REST/OpenAPI, webhooks, provider adapters | API Gateway |
| 8 | Secrets & Configuration Management | Secret storage, injection, rotation, configuration | Secrets Service |
| 9 | AI Agent Orchestration | Agent registration, lifecycle, orchestration, task delegation, memory | Agent Orchestration Service |
| 10 | Custom Skills & Capabilities | Skill registry, manifests, permission declarations, versioning | Skills Service |
| 11 | Coding Agent Ecosystem | Coding agent registration, tool access, code review, build integration | Coding Agent Service |
| 12 | Isolated Dev & Execution Infrastructure | Isolated terminals, workspaces, builds, test execution | Execution Service |
| 13 | Engineering Intelligence | Code analysis, task delegation, documentation, quality scoring | Intelligence Service |
| 14 | Software Delivery & Supply Chain | Build pipeline, release, rollback, supply chain security | Delivery Service |
| 15 | Internal Company Operations | Operational records, org structure, workforce, workflows | Operations Service |
| 16 | Client & Project Delivery | Client records, workspaces, projects, deliverables, support | Client Service |
| 17 | Commercial & Financial Systems | Service catalogue, quotes, invoices, payments (disabled until authorised) | Commercial Service |
| 18 | Knowledge & Research Intelligence | Knowledge engine, search, documentation, provenance | Knowledge Service |
| 19 | Observability & Reliability | Logging, metrics, tracing, health, SLOs, backup, recovery | Observability Service |
| 20 | Governance & Controlled System Evolution | Governance policies, risk, compliance, approvals, Evolution Engine | Governance Service |
| 21 | Testing & Verification | Test frameworks, validation, acceptance criteria, verification | Test Service |
| 22 | Cross-System Integration & Readiness | End-to-end integration, readiness verification, production readiness | Integration Service |

## 5. Control Plane and Workload Execution Separation

### Control Plane Responsibilities
- Service registration and discovery
- System configuration (source of truth)
- Identity and service trust
- Permissions and policy decisions
- Agent registration
- Workflow policies
- Capability controls
- Budgets and quotas
- Approval requirements
- Emergency controls
- System health and operational status

### Workload Execution Responsibilities
- Actual work performed by agents, applications, integrations, workflows, engineering environments
- Narrowly scoped authority only
- Independently monitored

### Separation Principle
The control plane must **not** become an unrestricted execution environment. Execution services receive narrowly scoped authority and are independently monitored.

## 6. Domain Boundaries and Data Ownership

| Domain | Data Owned | Key Dependencies | Key Interfaces |
|--------|-----------|-----------------|----------------|
| Core Platform & Control Plane | Service registry, configuration, policies | None | Control plane API (internal) |
| Database & Data Architecture | All authoritative business data | Core Platform | Data access layer (typed) |
| Identity & Access Management | Identities, sessions, roles, permissions | Core Platform | Identity API |
| Security & Privacy | Audit logs, secrets metadata, classifications | Identity, Data | Security event stream |
| Infrastructure & Edge Systems | Infrastructure configuration, edge rules | None | Cloudflare API, IaC definitions |
| Application Hosting & Deployment | Deployment records, build artifacts | Infrastructure | Vercel API, deployment pipeline |
| Integration & API Platform | API contracts, webhook registrations, provider adapters | Core Platform | REST/OpenAPI, webhooks |
| Secrets & Configuration Management | Secrets, configuration values | Core Platform | Secrets API |
| AI Agent Orchestration | Agent identities, execution records, budgets | Identity, Secrets | Agent API |
| Custom Skills & Capabilities | Skill manifests, permission declarations | Agent Orchestration | Skills API |
| Coding Agent Ecosystem | Coding agent records, task history | Agent Orchestration | Coding agent API |
| Isolated Dev & Execution Infrastructure | Environment definitions, execution logs | Infrastructure | Execution API |
| Engineering Intelligence | Code analysis results, task recommendations | Coding Agent, Dev Spaces | Intelligence API |
| Software Delivery & Supply Chain | Build records, release records, rollback records | Hosting, Delivery | Delivery API |
| Internal Company Operations | Org structure, workforce, operational records | Identity, Data | Operations API |
| Client & Project Delivery | Client records, projects, deliverables | Identity, Data | Client API |
| Commercial & Financial Systems | Service catalogue, quotes, invoices | Client, Operations | Commercial API |
| Knowledge & Research Intelligence | Documents, research records, knowledge graph | All domains | Knowledge API |
| Observability & Reliability | Logs, metrics, traces, SLOs | All domains | Observability API |
| Governance & Controlled System Evolution | Governance records, approvals, Evolution Engine state | All domains | Governance API |
| Testing & Verification | Test results, acceptance evidence | All domains | Test API |
| Cross-System Integration & Readiness | Integration test results, readiness assessments | All domains | Integration API |

No circular dependencies are permitted between domains.

## 7. Integration Principles

- All cross-domain communication occurs through documented interfaces.
- Each domain owns its data; other domains access it only through the owning domain's interface.
- Provider abstractions are used for Cloudflare, Vercel, database, and AI providers to prevent vendor lock-in.
- APIs follow versioned REST/OpenAPI standards.
- Webhooks support event-driven integration with signature verification.
- Idempotency keys are required for state-changing operations.
- Circuit breakers and retries handle provider failure.

## 8. Security Requirements (Architecture-Level)

- Identity verification, authentication, and authorisation are enforced at every service boundary.
- Role-based and resource-based permissions apply to all principals.
- Session management includes device and session trust.
- Multi-factor authentication is supported.
- Secrets are managed in a dedicated service with rotation.
- Encryption in transit (TLS 1.2+) and at rest.
- Comprehensive audit logging for all security-relevant events.
- Rate limiting and abuse prevention at edge and API layers.
- Data classification governs access, storage, and transmission.
- No agent, worker, integration, or service may bypass the central authority model.

## 9. Failure Modes and Recovery

Each domain documents:
- Its failure modes (service down, data corruption, network partition, provider outage)
- Its recovery requirements (backup restore, failover, circuit breaker, rollback)
- Its observability requirements (logs, metrics, traces, health checks)

Recovery procedures are tested through regular drills but are not claimed as verified until executed.

## 10. Backend-First Constraint

No frontend design, frontend implementation, WordPress, React, UI components, or public website construction occurs during the 200-phase backend programme. The backend must reach its required readiness state before any frontend work begins.

## 11. Infrastructure Assumptions (Documented, Not Provisioned)

- Cloudflare: edge services, DNS, WAF, Workers, Queues
- Vercel: application hosting, build infrastructure, preview environments
- Isolated execution: coding agents, terminals, builds, test execution
- Data infrastructure: database, caching, queues, object storage, backups
- AI providers: replaceable adapters, model selection, usage tracking, cost controls

No paid infrastructure is provisioned, no DNS is changed, no production services are deployed, and no secrets are exposed during this phase.

---
*Master Architecture established for Phase 000 — 22 domains documented*