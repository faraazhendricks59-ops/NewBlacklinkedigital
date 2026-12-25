# BLACKLINE INFRASTRUCTURE STRATEGY

## Cloudflare

Cloudflare is used for appropriate edge infrastructure, including:

- DNS and edge routing
- WAF (Web Application Firewall)
- Firewall policies
- Workers suitable for edge execution
- Queues for message handling
- Workflows for orchestration
- Suitable container capabilities where available

**Cloudflare responsibilities:**

- DNS management and resolution
- Edge routing optimisation
- WAF rule management and enforcement
- DDoS protection configuration
- Workers deployment and management
- Queues configuration and monitoring
- Workflows orchestration
- Suitable container capabilities for edge execution

**Important:** Do not assume ordinary Workers are suitable for persistent terminals or long-running coding workloads. Isolated execution infrastructure is required for such workloads.

## Vercel

Vercel is used for application hosting, including:

- Application hosting
- Build infrastructure
- Preview environments
- Application deployment

**Vercel responsibilities:**

- Application hosting
- Build infrastructure and management
- Preview environment creation and management
- Production deployment integrations
- Application delivery controls

**Important:** Do not assume Vercel Functions are suitable for persistent terminals or long-running coding workloads. Isolated execution infrastructure is required for such workloads.

## Isolated Execution Infrastructure

An isolated execution layer is required for workloads that need:

- Terminals
- Persistent workspaces
- Coding agents
- Build processes
- Long-running execution workloads

**Important:** Do not assume ordinary Workers or Vercel Functions are suitable for every long-running workload. Isolated execution infrastructure must be used for:

- Persistent terminals
- Long-running coding workloads
- Build processes requiring persistent state
- Database development environments
- API development environments with persistent connections

The engineering architecture must distinguish application hosting from isolated workload execution.

## Data Infrastructure

Database, object storage, queue and workflow services must sit behind well-defined interfaces where practical. This ensures:

- Clear ownership and responsibility boundaries
- Controlled access through documented interfaces
- Protection of sensitive data through classification and access controls
- Controlled provider changes without forcing every internal subsystem to be rewritten

## AI Infrastructure

AI providers and models must be accessed through a provider abstraction layer. This ensures:

- Provider changes can be made without forcing every internal subsystem to be rewritten
- Model capabilities and limitations are documented and tracked
- Provider-specific quotas and rate limits are tracked and monitored
- Fallback models are identified and configured

**Important:** Before choosing a provider or capability, verify actual plan availability, regional availability, pricing, execution limits, storage limits and technical restrictions.

**Prefer-first infrastructure:** Prefer free-first infrastructure where practical, but never design critical capabilities around imaginary unlimited free resources. Provider capabilities, current pricing and plan limitations must be verified before implementation decisions.

## Infrastructure Abstractions

The platform must support provider changes without forcing every internal subsystem to be rewritten. This is achieved through:

- Well-defined interface contracts
- Provider-agnostic configuration where possible
- Abstraction layers between core functionality and provider-specific implementations
- documented provider-specific configurations that can be swapped

## Free-First Approach

Prefer free-first infrastructure where practical, but:

- Never design critical capabilities around imaginary unlimited free resources
- Actual plan availability, regional availability, pricing, execution limits, storage limits and technical restrictions must be verified before implementation decisions
- Provider capabilities and limitations must be documented and tracked
- Free-tier limitations must be explicitly documented and respected
- Paid-tier capabilities must be justified by real requirements, not assumed needs

---
*Infrastructure Strategy established for Phase 000*