# BLACKLINE CLOUDFLARE INFRASTRUCTURE ARCHITECTURE

## 1. Purpose

This document defines the Cloudflare infrastructure architecture for Blackline Digital's Core Internal Operating System — Division 06 — Cloudflare Infrastructure and Edge Systems.

Cloudflare provides the edge and infrastructure capabilities required to support Blackline's private operating system, including secure traffic entry, edge protection, routing, backend execution, asynchronous processing, event-driven workloads and infrastructure observability.

Architecture and contract foundation only; no Cloudflare resources are provisioned, no live DNS, firewall, WAF or routing changes are made, and no paid infrastructure is activated. UDR-001 (database provider selection) and provider selection decisions remain unresolved.

## 2. Scope

### In scope
- Cloudflare's architectural role within Blackline's wider infrastructure (alongside Vercel, database provider, isolated execution layer, AI providers and integration platform)
- Complete logical infrastructure topology (Mermaid diagrams)
- Environment architecture (local development through production and isolated agent execution)
- Cloudflare account and resource governance (accounts, zones, DNS, Workers, Queues, Workflows, R2, Durable Objects, access policies, WAF, rate limits)
- Workers architecture standard and service contracts
- Queues and asynchronous processing architecture
- Workflows and orchestration boundaries
- Durable coordination and state assessment
- Object storage architecture (R2)
- Containers and isolated execution suitability assessment
- Secure network architecture (TLS, WAF, DDoS, bot/abuse controls, origin protection)
- DNS and domain architecture (blacklinedigitalgroup.us.com)
- Vercel integration boundaries
- Caching architecture
- Infrastructure observability contract
- Cost, quotas and capacity governance
- Infrastructure-as-code and configuration governance
- Provider access security specification
- Disaster recovery architecture
- Provider abstraction contracts
- Infrastructure validation scripts/schemas
- Automated tests for implemented configuration contracts

### Out of scope (explicit exclusions per §26)
- Frontend pages or interfaces
- Deploying new production Workers
- Changing live DNS, firewall or WAF rules
- Provisioning paid Cloudflare resources or paid storage/compute
- Enabling production queues or workflows
- Modifying production Vercel routing
- Exposing internal services publicly
- Storing secrets in source code
- Replacing the canonical database architecture
- Treating Cloudflare as the coding-agent execution authority
- Claiming provider resources are live without verification

## 3. Cloudflare's architectural role

Cloudflare is Blackline's edge and infrastructure platform. It is responsible for:

- DNS and domain routing
- Traffic entry and edge protection
- Web application firewall integration
- DDoS protection
- Rate limiting
- Edge request filtering
- Cloudflare Workers
- Cloudflare Queues
- Cloudflare Workflows
- Cloudflare Containers where appropriate and available
- Object storage through R2 where justified
- Durable coordination through suitable Cloudflare services
- Infrastructure telemetry
- Provider-level access and configuration controls

Cloudflare must NOT become the owner of every backend responsibility. Clear separation is preserved:

| Platform | Primary responsibility |
|----------|----------------------|
| Cloudflare | Edge, routing, protection and suitable distributed workloads |
| Vercel | Application hosting, previews, builds and deployments |
| Database provider | Persistent relational data and transactional records |
| Isolated execution layer | Coding agents, terminals, builds and controlled development workloads |
| AI providers | Model inference and AI capabilities |
| Integration platform | External service connections and API coordination |

## 4. Provider abstraction principles

- Blackline avoids coupling core business logic directly to Cloudflare-specific implementation details.
- Reusable contracts are defined for edge request handling, background jobs, queue producers/consumers, durable workflows, object storage, distributed coordination, infrastructure health, provider capability discovery and usage/cost reporting.
- Provider adapters are created where appropriate.
- Artificial abstractions that make simple operations more complicated are avoided.
- Objective is controlled portability, not pretending every provider has identical capabilities.

## 5. What is NOT done in this phase

- No Cloudflare resources are provisioned.
- No live DNS, firewall, WAF or routing changes are made.
- No paid infrastructure is activated.
- No provider capabilities are claimed as live without verification.

---
*Cloudflare Infrastructure Architecture established for Phase 006 — architecture and contract foundation only*