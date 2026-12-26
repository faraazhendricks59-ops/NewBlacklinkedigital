# BLACKLINE VERCEL INFRASTRUCTURE ARCHITECTURE

## 1. Purpose

This document defines the Vercel application infrastructure architecture for Blackline Digital's Division 07 — Vercel Application and Deployment Infrastructure.

Vercel provides application hosting, build infrastructure, preview deployment generation, deployment lifecycle management, environment-specific application configuration, deployment metadata, release promotion support, deployment health integration, and rollback capabilities within Blackline's wider infrastructure ecosystem.

Architecture and contract foundation only; no Vercel resources are provisioned, no live deployments are performed, no live Vercel project settings or production domains are changed, and no paid Vercel services are activated. UDR-001 (database provider selection) and provider selection decisions remain unresolved.

## 2. Scope

### In scope
- Vercel's responsibilities within Blackline's infrastructure ecosystem
- Application hosting topology
- Project and application organisation
- Environment separation
- Build architecture
- Deployment lifecycle state machine
- Release governance specification
- Git and source integration standard
- Cloudflare integration boundary
- Runtime suitability assessment
- Database connection architecture
- Environment configuration standard
- Preview deployment security standard
- Provider access governance
- Deployment threat model
- Release health and rollback specification
- Deployment event catalogue
- Cost and capacity register
- Infrastructure configuration standards
- Control plane integration contract
- Deployment metadata schema
- Architecture decision records
- Configuration validation scripts
- Automated tests
- Phase 007 implementation report

### Out of scope (explicit exclusions per §25)
- Frontend pages or frontend programme implementation
- Deploying to production
- Changing live Vercel project settings
- Changing live production domains
- Modifying Cloudflare DNS or routing
- Provisioning paid Vercel services
- Exposing internal services publicly
- Granting unrestricted agent deployment permissions
- Running production database migrations
- Automatically promoting unverified builds
- Committing credentials
- Replacing Cloudflare's infrastructure responsibilities
- Replacing the isolated coding-agent execution architecture

## 3. Vercel's architectural role

Vercel is Blackline's application hosting and deployment infrastructure platform. It is responsible for:

- Application hosting
- Build execution
- Preview deployment generation
- Deployment lifecycle management
- Application runtime services where appropriate
- Environment-specific application configuration
- Deployment metadata
- Release promotion support
- Deployment health integration
- Rollback capabilities supported by the provider

Vercel operates as a controlled infrastructure provider within Blackline's architecture. Vercel does NOT own:

- Identity authority (Division 04)
- Central access policy decisions (Division 05)
- Canonical business data (Division 03)
- Agent permission management (Division 04 / Division 10)
- Company governance (Division 01 / Division 21)
- Financial authority (Division 18)
- Secrets governance (Division 09)
- Infrastructure-wide emergency authority (Division 05 / Division 20)
- Unrestricted coding-agent execution (Division 13)

## 4. Platform separation principles

| Platform | Primary responsibility |
|----------|----------------------|
| Cloudflare | Edge, routing, protection and suitable distributed workloads |
| Vercel | Application hosting, builds, previews and deployments |
| Database provider | Persistent relational data and transactional records |
| Isolated execution layer | Coding agents, terminals, builds and controlled development workloads |
| AI providers | Model inference and AI capabilities |
| Integration platform | External service connections and API coordination |

## 5. What is NOT done in this phase

- No Vercel project settings are changed.
- No live production domains are modified.
- No paid Vercel services are activated.
- No live deployments are performed.
- No frontend application is built.

---
*Vercel Infrastructure Architecture established for Phase 007 — architecture and contract foundation only*