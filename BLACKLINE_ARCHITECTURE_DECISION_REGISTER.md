# BLACKLINE ARCHITECTURE DECISION REGISTER

## 1. Purpose

This document records important architecture decisions for Blackline Digital. Each decision records the decision, context, alternatives considered, reasoning, consequences, dependencies, and status. No unverified provider or technology assumption is presented as a final decision. Unresolved decisions are clearly marked and require owner input before implementation.

## 2. Decision Record Format

| Field | Description |
|-------|-------------|
| Decision ID | Unique identifier (ADR-NNN) |
| Title | Short decision title |
| Status | Proposed / Approved / Rejected / Superseded / Unresolved |
| Date | Decision date |
| Context | The problem or situation requiring a decision |
| Decision | The decision made |
| Alternatives Considered | Other options evaluated |
| Reasoning | Why this decision was made |
| Consequences | Positive and negative consequences |
| Dependencies | Other decisions or requirements this depends on |
| Owner | Decision owner |
| Phase | Planned implementation phase |

## 3. Architecture Decisions

### ADR-001: Backend-First Architecture

| Field | Value |
|-------|-------|
| Decision ID | ADR-001 |
| Title | Backend-First: No Frontend During 200-Phase Programme |
| Status | Approved |
| Date | Phase 000 |
| Context | Blackline Digital is a comprehensive internal operating system. The mandate requires all 200 backend phases to complete before any frontend design or implementation. |
| Decision | All 200 phases focus exclusively on backend engineering, infrastructure, data, security, integrations, execution, automation, intelligence, governance, reliability, and system integration. No frontend implementation, WordPress, React, UI components, or public website construction during the backend programme. |
| Alternatives Considered | Full-stack development in parallel; frontend-first; frontend alongside backend |
| Reasoning | Backend architecture and engineering must be solid before frontend design begins. The system is a serious platform, not a collection of dashboard pages. Frontend work would distract from backend foundation and could create coupling that constrains backend design. |
| Consequences | + Clear separation of concerns; + Backend can be designed without UI constraints; - No user interface until Phase 200; - Stakeholders cannot visualise the system until late |
| Dependencies | None (foundational decision) |
| Owner | Company Operator |
| Phase | 001 |

### ADR-002: 22-Division Architecture

| Field | Value |
|-------|-------|
| Decision ID | ADR-002 |
| Title | 22-Division Backend Architecture |
| Status | Approved |
| Date | Phase 000 |
| Context | The system needs an organisational structure for backend domains. The existing repository documentation references 22 divisions. |
| Decision | The architecture is organised into exactly 22 backend domains/divisions, numbered 1–22. No invalid division references (23–27) are permitted. |
| Alternatives Considered | 10 divisions; 15 divisions; flat structure without divisions |
| Reasoning | 22 divisions provide sufficient granularity for a comprehensive operating system while remaining manageable. The existing repository already uses 22 divisions. |
| Consequences | + Clear domain boundaries; + Existing documentation alignment; - More domains to coordinate |
| Dependencies | ADR-001 (backend-first) |
| Owner | Company Operator |
| Phase | 001 |

### ADR-003: Control Plane / Execution Separation

| Field | Value |
|-------|-------|
| Decision ID | ADR-003 |
| Title | Control Plane and Workload Execution Separation |
| Status | Approved |
| Date | Phase 000 |
| Context | The system needs to distinguish between coordination (control plane) and actual work (execution). The control plane must not become an unrestricted execution environment. |
| Decision | The control plane coordinates service registration, configuration, trust, policy, and emergency controls. Workload execution services perform actual work with narrowly scoped authority and independent monitoring. |
| Alternatives Considered | Monolithic execution within control plane; fully decentralized execution without control plane |
| Reasoning | Separation prevents the control plane from becoming a security risk and execution bottleneck. Narrowly scoped execution authority limits blast radius. |
| Consequences | + Clear responsibility boundaries; + Security through narrow scopes; - More services to manage; - Inter-service communication overhead |
| Dependencies | ADR-001, ADR-002 |
| Owner | Company Operator |
| Phase | 001 |

### ADR-004: Identity Separation (Operator / Worker / Agent / Client)

| Field | Value |
|-------|-------|
| Decision ID | ADR-004 |
| Title | Four Principal Types with Strict Identity Separation |
| Status | Approved |
| Date | Phase 000 |
| Context | The system serves operators, human workers, AI agents, and external clients. Identities must not be confused across types. |
| Decision | Four separate identity types: company operator, authorised human workers, registered AI agents, and external clients. Clients are external principals, never internal workforce. Authorised worker is not the same as active session. |
| Alternatives Considered | Single identity type for all; shared staff accounts |
| Reasoning | Identity separation is a core security requirement. Shared staff accounts and public access to internal records are prohibited by the Master Vision. |
| Consequences | + Strong identity boundaries; + Clear access control; - More complex identity management |
| Dependencies | ADR-002, ADR-003 |
| Owner | Company Operator |
| Phase | 002 |

### ADR-005: Provider-Abstracted Infrastructure

| Field | Value | 
|-------|-------|
| Decision ID | ADR-005 |
| Title | Replaceable Provider Adapters for All External Services |
| Status | Approved |
| Date | Phase 000 |
| Context | Blackline uses Cloudflare, Vercel, database, AI, queue, auth, secrets, storage, and payments. Provider lock-in must be avoided. |
| Decision | All external providers are accessed through replaceable provider adapters behind common interfaces. No provider is assumed to be free, unlimited, or available in every region. |
| Alternatives Considered | Direct provider integration (locked-in); multi-provider without abstraction |
| Reasoning | Provider abstraction enables cost optimization, regional availability, and migration without application changes. |
| Consequences | + Vendor neutrality; + Cost optimization; - Adapter development overhead; - Abstraction layer complexity |
| Dependencies | ADR-001, ADR-003 |
| Owner | Company Operator |
| Phase | 006 |

### ADR-006: Backend-First: Cloudflare and Vercel as Intended Infrastructure

| Field | Value |
|-------|-------|
| Decision ID | ADR-006 |
| Title | Cloudflare for Edge, Vercel for Hosting, Separate Execution Infrastructure |
| Status | Approved |
| Date | Phase 000 |
| Context | The repository documentation identifies Cloudflare and Vercel as the intended infrastructure ecosystem, with separate execution infrastructure for coding agents and long-running workloads. |
| Decision | Cloudflare provides edge services (DNS, WAF, Workers, Queues). Vercel provides application hosting, builds, and previews. Isolated execution infrastructure (separate from hosting) handles coding agents, terminals, builds, and test execution. |
| Alternatives Considered | Single provider for all; self-hosted everything |
| Reasoning | Cloudflare and Vercel are documented as the intended ecosystem. Separate execution infrastructure is required because ordinary web hosting is not suitable for persistent terminals or long-running coding workloads. |
| Consequences | + Documented ecosystem alignment; + Separation of hosting from execution; - Two primary providers to manage |
| Dependencies | ADR-005 |
| Owner | Company Operator |
| Phase | 005 |

### ADR-007: Payments Disabled Until Owner Authorisation

| Field | Value |
|-------|-------|
| Decision ID | ADR-007 |
| Title | Payment Providers Inactive Until Explicit Owner Authorisation |
| Status | Approved |
| Date | Phase 000 |
| Context | The system includes commercial and financial capabilities. Payments must not be activated without explicit owner authorisation. |
| Decision | Payment providers remain inactive until the owner explicitly authorises implementation and activation. No payment confirmations, transactions, or financial balances are fabricated. |
| Alternatives Considered | Payments enabled by default; payments with sandbox mode |
| Reasoning | Preventing unauthorised financial activity is a core safety requirement. AI must never invent financial data. |
| Consequences | + Financial safety; - No payment capability until owner action |
| Dependencies | ADR-005, ADR-004 |
| Owner | Company Operator |
| Phase | 007 |

### ADR-008: No Secrets in Source Code

| Field | Value |
|-------|-------|
| Decision ID | ADR-008 |
| Title | Zero Secrets in Source Code, Logs, or Commits |
| Status | Approved |
| Date | Phase 000 |
| Context | Secrets must be protected from leakage through version control, logs, or terminal output. |
| Decision | Secrets are stored in a dedicated secrets service and injected at runtime. No API keys, passwords, or tokens in source code, documentation, commits, or logs. |
| Alternatives Considered | Environment variables in repo; encrypted secrets in repo |
| Reasoning | Secret leakage through version control is a common and severe security failure. Runtime injection through a secrets service is the established secure pattern. |
| Consequences | + Strong secret protection; - Requires secrets service infrastructure |
| Dependencies | ADR-005 |
| Owner | Company Operator |
| Phase | 008 |

### ADR-009: Requirement Identifier Scheme BL-{DOMAIN}-NNNN

| Field | Value |
|-------|-------|
| Decision ID | ADR-009 |
| Title | Requirement Identifier Scheme |
| Status | Approved |
| Date | Phase 000 |
| Context | Requirements need unique, traceable identifiers across 22 domains and 200 phases. |
| Decision | Requirements use the format `BL-{DOMAIN}-{NNNN}` where DOMAIN is an uppercase domain code and NNNN is a four-digit zero-padded sequence. |
| Alternatives Considered | Simple sequential IDs; UUID-based IDs; hierarchical dotted IDs |
| Reasoning | Domain-coded identifiers provide immediate domain visibility and are sortable. Four digits allow up to 9999 requirements per domain. |
| Consequences | + Domain visibility; + Sortable; - Slightly longer IDs |
| Dependencies | ADR-002 |
| Owner | Company Operator |
| Phase | 001 |

### ADR-010: Requirement States (Proposed → Approved → Designed → Implemented → Verified → Accepted)

| Field | Value |
|-------|-------|
| Decision ID | ADR-010 |
| Title | Requirement Lifecycle States |
| Status | Approved |
| Date | Phase 000 |
| Context | Requirements must be distinguishable by maturity level to prevent claiming unimplemented work as complete. |
| Decision | Requirements use states: Proposed, Approved, Designed, Implemented, Verified, Accepted, Deferred, Rejected. No requirement is marked Implemented, Verified, or Accepted merely because it appears in a document. |
| Alternatives Considered | Binary implemented/not-implemented; three-state (planned, done, blocked) |
| Reasoning | Multi-state lifecycle provides clear visibility into requirement maturity and prevents false claims of completion. |
| Consequences | + Clear requirement maturity; - More states to track |
| Dependencies | ADR-009 |
| Owner | Company Operator |
| Phase | 001 |

### ADR-011: Exactly 200 Backend Phases (001–200)

| Field | Value |
|-------|-------|
| Decision ID | ADR-011 |
| Title | Exactly 200 Numbered Backend Phases |
| Status | Approved |
| Date | Phase 000 |
| Context | The programme must contain exactly 200 substantial backend phases. |
| Decision | The roadmap contains exactly 200 individually numbered phases (001–200), consecutive with no gaps, no overlaps, no duplicates, and no placeholder entries. Each phase has a meaningful engineering objective. |
| Alternatives Considered | 100 phases; 500 phases; variable phase count |
| Reasoning | 200 phases provides sufficient granularity for a comprehensive backend programme without being arbitrary. The existing repository already establishes this expectation. |
| Consequences | + Comprehensive coverage; - Large number of phases to manage |
| Dependencies | ADR-001, ADR-002 |
| Owner | Company Operator |
| Phase | 001 |

### ADR-012: No Unverified Claims

| Field | Value |
|-------|-------|
| Decision ID | ADR-012 |
| Title | No Unverified Implementation Claims |
| Status | Approved |
| Date | Phase 000 |
| Context | Documentation describes planned capabilities; none should be claimed as implemented without engineering evidence. |
| Decision | No capability described in documentation is claimed as implemented unless separately verified through engineering evidence. Documentation and implementation are clearly distinguished. |
| Alternatives Considered | Claim documentation as implementation; mark all as planned |
| Reasoning | Preventing false claims is essential for credibility. The Final Completion Report explicitly states "No unsupported implementation claims." |
| Consequences | + Credibility; - Cannot claim progress from documentation alone |
| Dependencies | ADR-010 |
| Owner | Company Operator |
| Phase | 001 |

## 4. Unresolved Decisions (Require Owner Input)

The following decisions are documented but **unresolved** — they require owner input before implementation:

| ID | Decision | Context | Required Input |
|----|----------|---------|----------------|
| UDR-001 | Database provider | Authoritative transactional database provider not yet selected | Provider selection and plan verification |
| UDR-002 | Execution provider | Provider for agents/terminals/builds not yet selected | Provider selection and plan verification |
| UDR-003 | AI model providers | Exact AI model providers not yet selected | Provider selection, model routing, cost controls |
| UDR-004 | Queue and workflow provider | Queue/workflow provider not yet selected | Provider selection and plan verification |
| UDR-005 | Production hosting topology | Production hosting topology not yet defined | Topology design and cost verification |
| UDR-006 | Authentication provider configuration | Final auth provider configuration not yet defined | Provider selection and configuration |
| UDR-007 | Numerical SLO targets | SLO targets not yet defined | Numerical SLO values |
| UDR-008 | Budget limits | Actual budget limits not yet defined | Budget amounts and approval thresholds |
| UDR-009 | Legal and accounting requirements | Legal/accounting requirements requiring professional advice | Professional advice and documentation |
| UDR-010 | Payment provider | Payment provider not yet selected (payments disabled until authorised) | Provider selection after owner authorisation |

## 5. Decision Rules

- Decisions are recorded before implementation where possible
- Unresolved decisions block dependent implementation
- No unverified provider assumption is presented as final
- Owner retains authority over all decisions
- Decisions can be superseded by new decisions with recorded reasoning

---
*Architecture Decision Register established for Phase 000 — 12 decisions recorded, 10 unresolved*