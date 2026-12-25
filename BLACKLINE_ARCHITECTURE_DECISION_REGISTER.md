# BLACKLINE ARCHITECTURE DECISION REGISTER

## 1. Purpose

This document records important architecture decisions for Blackline Digital. Each decision records the decision, context, alternatives considered, reasoning, consequences, dependencies, related requirements, related phases, and status. ADRs are historically traceable: accepted decisions are never deleted, superseded decisions retain their original content plus a `supersededBy` reference, and no ADR is silently rewritten.

No unverified provider or technology assumption is presented as a final decision. Unresolved decisions are clearly marked and require owner input before implementation.

## 2. ADR Record Format

| Field | Description |
|-------|-------------|
| Decision ID | Unique identifier (ADR-NNN) |
| Title | Short decision title |
| Date | Decision date (ISO 8601 or phase reference) |
| Status | proposed, accepted, superseded, or rejected |
| Context | The problem or situation requiring a decision |
| Problem | The specific problem being addressed |
| Options considered | Alternative options evaluated |
| Advantages/disadvantages | Pros and cons of each option |
| Security implications | Security impact of the decision |
| Cost and operational implications | Cost and operational impact |
| Dependencies | Other decisions or requirements this depends on |
| Selected decision | The decision made |
| Reasoning | Why this decision was made |
| Consequences | Positive and negative consequences |
| Reversal/migration strategy | How to reverse or migrate if needed |
| Related requirements | Requirement IDs (BL-REQ-{DOMAIN}-NNNN) this decision affects |
| Related phases | Phase numbers affected by this decision |

## 3. Architecture Decisions

### ADR-001: Backend-First Architecture

| Field | Value |
|-------|-------|
| Decision ID | ADR-001 |
| Title | Backend-First: No Frontend During 200-Phase Programme |
| Date | Phase 000 |
| Status | accepted |
| Context | Blackline Digital is a comprehensive internal operating system. The mandate requires all 200 backend phases to complete before any frontend design or implementation. |
| Problem | Prevent frontend work from constraining backend design or creating a collection of dashboard pages instead of a serious platform. |
| Options considered | Full-stack development in parallel; frontend-first; frontend alongside backend |
| Advantages/disadvantages | + Clear separation of concerns; + Backend designed without UI constraints; - No user interface until Phase 200; - Stakeholders cannot visualise system until late |
| Security implications | No public exposure during backend programme; server-side enforcement only |
| Cost and operational implications | Documentation effort only during Phase 000–001; no frontend tooling costs |
| Dependencies | None (foundational decision) |
| Selected decision | All 200 phases focus exclusively on backend engineering. No frontend implementation, WordPress, React, UI components, or public website during the backend programme. |
| Reasoning | Backend architecture and engineering must be solid before frontend design begins. Frontend work would distract from backend foundation and could create coupling that constrains backend design. |
| Consequences | + Clear separation of concerns; + Backend can be designed without UI constraints; - No user interface until Phase 200 |
| Reversal/migration strategy | Frontend work begins only after Phase 200 completes and backend reaches readiness state; reversal not applicable |
| Related requirements | BL-REQ-PRG-0009 |
| Related phases | 001–200 |

### ADR-002: 22-Division Architecture

| Field | Value |
|-------|-------|
| Decision ID | ADR-002 |
| Title | 22-Division Backend Architecture |
| Date | Phase 000 |
| Status | accepted |
| Context | The system needs an organisational structure for backend domains. Existing repository documentation references 22 divisions. |
| Problem | Organise 200 phases and requirements into accountable domains without invalid division references. |
| Options considered | 10 divisions; 15 divisions; flat structure without divisions |
| Advantages/disadvantages | + Clear domain boundaries; + Existing documentation alignment; - More domains to coordinate |
| Security implications | Division boundaries become security boundaries; no cross-division data ownership ambiguity |
| Cost and operational implications | More domains to coordinate; clear ownership reduces duplicated effort |
| Dependencies | ADR-001 (backend-first) |
| Selected decision | The architecture is organised into exactly 22 backend divisions, numbered 01–22. No invalid division references (23–27) are permitted. |
| Reasoning | 22 divisions provide sufficient granularity for a comprehensive operating system while remaining manageable. |
| Consequences | + Clear domain boundaries; + Existing documentation alignment; - More domains to coordinate |
| Reversal/migration strategy | Divisions can be merged or split only via new ADR with Division 01 approval |
| Related requirements | BL-REQ-PRG-0005 |
| Related phases | 001–200 |

### ADR-003: Control Plane / Execution Separation

| Field | Value |
|-------|-------|
| Decision ID | ADR-003 |
| Title | Control Plane and Workload Execution Separation |
| Date | Phase 000 |
| Status | accepted |
| Context | The system needs to distinguish between coordination (control plane) and actual work (execution). The control plane must not become an unrestricted execution environment. |
| Problem | Prevent the control plane from becoming a security risk and execution bottleneck. |
| Options considered | Monolithic execution within control plane; fully decentralized execution without control plane |
| Advantages/disadvantages | + Clear responsibility boundaries; + Security through narrow scopes; - More services to manage; - Inter-service communication overhead |
| Security implications | Execution services receive narrowly scoped authority; independently monitored |
| Cost and operational implications | More services to manage; inter-service communication overhead |
| Dependencies | ADR-001, ADR-002 |
| Selected decision | The control plane coordinates service registration, configuration, trust, policy, and emergency controls. Workload execution services perform actual work with narrowly scoped authority and independent monitoring. |
| Reasoning | Separation prevents the control plane from becoming a security risk and execution bottleneck. Narrowly scoped execution authority limits blast radius. |
| Consequences | + Clear responsibility boundaries; + Security through narrow scopes; - More services to manage |
| Reversal/migration strategy | Reunification only via new ADR with security review |
| Related requirements | BL-REQ-CORE-0007, BL-REQ-CORE-0008, BL-REQ-CORE-0009 |
| Related phases | 002–010 |

### ADR-004: Identity Separation (Operator / Worker / Agent / Client)

| Field | Value |
|-------|-------|
| Decision ID | ADR-004 |
| Title | Four Principal Types with Strict Identity Separation |
| Date | Phase 000 |
| Status | accepted |
| Context | The system serves operators, human workers, AI agents, and external clients. Identities must not be confused across types. |
| Problem | Prevent identity confusion and ensure each principal type has appropriate access boundaries. |
| Options considered | Single identity type for all; shared staff accounts |
| Advantages/disadvantages | + Strong identity boundaries; + Clear access control; - More complex identity management |
| Security implications | Clients are external principals, never internal workforce; authorised worker is not the same as active session |
| Cost and operational implications | More complex identity management; clearer audit trails |
| Dependencies | ADR-002, ADR-003 |
| Selected decision | Four separate identity types: company operator, authorised human workers, registered AI agents, and external clients. Clients are external principals, never internal workforce. |
| Reasoning | Identity separation is a core security requirement. Shared staff accounts and public access to internal records are prohibited by the Master Vision. |
| Consequences | + Strong identity boundaries; + Clear access control; - More complex identity management |
| Reversal/migration strategy | Identity model changes require Division 04 and Division 05 approval |
| Related requirements | BL-REQ-IAM-0001 to BL-REQ-IAM-0010 |
| Related phases | 021–030 |

### ADR-005: Provider-Abstracted Infrastructure

| Field | Value |
|-------|-------|
| Decision ID | ADR-005 |
| Title | Replaceable Provider Adapters for All External Services |
| Date | Phase 000 |
| Status | accepted |
| Context | Blackline uses Cloudflare, Vercel, database, AI, queue, auth, secrets, storage, and payments. Provider lock-in must be avoided. |
| Problem | Prevent vendor lock-in and enable cost-optimised provider selection. |
| Options considered | Direct provider integration (locked-in); multi-provider without abstraction |
| Advantages/disadvantages | + Vendor neutrality; + Cost optimization; - Adapter development overhead; - Abstraction layer complexity |
| Security implications | Provider credentials isolated through adapters; no hard-coded provider assumptions |
| Cost and operational implications | Adapter development overhead; ability to switch providers based on cost/region |
| Dependencies | ADR-001, ADR-003 |
| Selected decision | All external providers are accessed through replaceable provider adapters behind common interfaces. No provider is assumed to be free, unlimited, or available in every region. |
| Reasoning | Provider abstraction enables cost optimization, regional availability, and migration without application changes. |
| Consequences | + Vendor neutrality; + Cost optimization; - Adapter development overhead |
| Reversal/migration strategy | Provider swap via adapter implementation; no application code changes |
| Related requirements | BL-REQ-INF-0006, BL-REQ-INT-0008 |
| Related phases | 046, 068 |

### ADR-006: Cloudflare and Vercel as Intended Infrastructure

| Field | Value |
|-------|-------|
| Decision ID | ADR-006 |
| Title | Cloudflare for Edge, Vercel for Hosting, Separate Execution Infrastructure |
| Date | Phase 000 |
| Status | accepted |
| Context | Repository documentation identifies Cloudflare and Vercel as the intended infrastructure ecosystem, with separate execution infrastructure for coding agents and long-running workloads. |
| Problem | Align infrastructure choices with documented ecosystem while separating hosting from execution. |
| Options considered | Single provider for all; self-hosted everything |
| Advantages/disadvantages | + Documented ecosystem alignment; + Separation of hosting from execution; - Two primary providers to manage |
| Security implications | Edge security (Cloudflare) separated from application hosting (Vercel) |
| Cost and operational implications | Two primary providers to manage; isolated execution for long-running workloads |
| Dependencies | ADR-005 |
| Selected decision | Cloudflare provides edge services (DNS, WAF, Workers, Queues). Vercel provides application hosting, builds, and previews. Isolated execution infrastructure (separate from hosting) handles coding agents, terminals, builds, and test execution. |
| Reasoning | Cloudflare and Vercel are documented as the intended ecosystem. Ordinary web hosting is not suitable for persistent terminals or long-running coding workloads. |
| Consequences | + Documented ecosystem alignment; + Separation of hosting from execution; - Two primary providers to manage |
| Reversal/migration strategy | Provider changes via ADR; isolated execution remains separate from hosting |
| Related requirements | BL-REQ-INF-0001 to BL-REQ-INF-0020 |
| Related phases | 041–060 |

### ADR-007: Payments Disabled Until Owner Authorisation

| Field | Value |
|-------|-------|
| Decision ID | ADR-007 |
| Title | Payment Providers Inactive Until Explicit Owner Authorisation |
| Date | Phase 000 |
| Status | accepted |
| Context | The system includes commercial and financial capabilities. Payments must not be activated without explicit owner authorisation. |
| Problem | Prevent unauthorised financial activity and fabrication of financial data. |
| Options considered | Payments enabled by default; payments with sandbox mode |
| Advantages/disadvantages | + Financial safety; - No payment capability until owner action |
| Security implications | Payment providers inactive until authorised; AI must never invent financial data |
| Cost and operational implications | No payment processing costs until owner authorises |
| Dependencies | ADR-005, ADR-004 |
| Selected decision | Payment providers remain inactive until the owner explicitly authorises implementation and activation. No payment confirmations, transactions, or financial balances are fabricated. |
| Reasoning | Preventing unauthorised financial activity is a core safety requirement. AI must never invent financial data. |
| Consequences | + Financial safety; - No payment capability until owner action |
| Reversal/migration strategy | Payment activation requires owner authorisation and new ADR |
| Related requirements | BL-REQ-FIN-0008, BL-REQ-FIN-0009 |
| Related phases | 183–184 |

### ADR-008: No Secrets in Source Code

| Field | Value |
|-------|-------|
| Decision ID | ADR-008 |
| Title | Zero Secrets in Source Code, Logs, or Commits |
| Date | Phase 000 |
| Status | accepted |
| Context | Secrets must be protected from leakage through version control, logs, or terminal output. |
| Problem | Prevent secret leakage through version control and logging. |
| Options considered | Environment variables in repo; encrypted secrets in repo |
| Advantages/disadvantages | + Strong secret protection; - Requires secrets service infrastructure |
| Security implications | Secrets stored in dedicated secrets service and injected at runtime |
| Cost and operational implications | Requires secrets service infrastructure; scanning tooling |
| Dependencies | ADR-005 |
| Selected decision | Secrets are stored in a dedicated secrets service and injected at runtime. No API keys, passwords, or tokens in source code, documentation, commits, or logs. |
| Reasoning | Secret leakage through version control is a common and severe security failure. Runtime injection through a secrets service is the established secure pattern. |
| Consequences | + Strong secret protection; - Requires secrets service infrastructure |
| Reversal/migration strategy | Any secret found in repo triggers immediate rotation and removal |
| Related requirements | BL-REQ-SECR-0001 to BL-REQ-SECR-0010 |
| Related phases | 071–080 |

### ADR-009: Requirement Identifier Scheme

| Field | Value |
|-------|-------|
| Decision ID | ADR-009 |
| Title | Requirement Identifier Scheme |
| Date | Phase 000 |
| Status | accepted |
| Context | Requirements need unique, traceable identifiers across 22 domains and 200 phases. |
| Problem | Provide unique, sortable, domain-visible requirement IDs. |
| Options considered | Simple sequential IDs; UUID-based IDs; hierarchical dotted IDs |
| Advantages/disadvantages | + Domain visibility; + Sortable; - Slightly longer IDs |
| Security implications | None direct |
| Cost and operational implications | None |
| Dependencies | ADR-002 |
| Selected decision | Requirements use the format `BL-REQ-{DOMAIN}-{NNNN}` where DOMAIN is an uppercase domain code and NNNN is a four-digit zero-padded sequence. |
| Reasoning | Domain-coded identifiers provide immediate domain visibility and are sortable. Four digits allow up to 9999 requirements per domain. |
| Consequences | + Domain visibility; + Sortable; - Slightly longer IDs |
| Reversal/migration strategy | ID scheme changes require new ADR and register migration |
| Related requirements | BL-REQ-PRG-0001 |
| Related phases | 001 |

### ADR-010: Requirement Lifecycle States

| Field | Value |
|-------|-------|
| Decision ID | ADR-010 |
| Title | Requirement Lifecycle States |
| Date | Phase 000 |
| Status | accepted |
| Context | Requirements must be distinguishable by maturity level to prevent claiming unimplemented work as complete. |
| Problem | Distinguish Proposed, Approved, Implemented, Verified, Accepted and prevent treating them as interchangeable. |
| Options considered | Binary implemented/not-implemented; three-state (planned, done, blocked) |
| Advantages/disadvantages | + Clear requirement maturity; - More states to track |
| Security implications | None direct |
| Cost and operational implications | More states to track; clearer governance visibility |
| Dependencies | ADR-009 |
| Selected decision | Requirements use states: Proposed, Under review, Approved, Scheduled, In implementation, Implemented, Verified, Deferred, Rejected, Deprecated. Implemented and Verified are distinct and never interchangeable. |
| Reasoning | Multi-state lifecycle provides clear visibility into requirement maturity and prevents false claims of completion. |
| Consequences | + Clear requirement maturity; - More states to track |
| Reversal/migration strategy | Lifecycle changes require Division 01 approval |
| Related requirements | BL-REQ-PRG-0001 |
| Related phases | 001 |

### ADR-011: Exactly 200 Backend Phases

| Field | Value |
|-------|-------|
| Decision ID | ADR-011 |
| Title | Exactly 200 Numbered Backend Phases |
| Date | Phase 000 |
| Status | accepted |
| Context | The programme must contain exactly 200 substantial backend phases. |
| Problem | Provide a fixed, granular programme without placeholder phases. |
| Options considered | 100 phases; 500 phases; variable phase count |
| Advantages/disadvantages | + Comprehensive coverage; - Large number of phases to manage |
| Security implications | None direct |
| Cost and operational implications | Large number of phases to manage; clear progression |
| Dependencies | ADR-001, ADR-002 |
| Selected decision | The roadmap contains exactly 200 individually numbered phases (001–200), consecutive with no gaps, no overlaps, no duplicates, and no placeholder entries. Each phase has a meaningful engineering objective. |
| Reasoning | 200 phases provides sufficient granularity for a comprehensive backend programme without being arbitrary. |
| Consequences | + Comprehensive coverage; - Large number of phases to manage |
| Reversal/migration strategy | Phase count changes require new ADR and owner approval |
| Related requirements | BL-REQ-PRG-0004 |
| Related phases | 001–200 |

### ADR-012: No Unverified Claims

| Field | Value |
|-------|-------|
| Decision ID | ADR-012 |
| Title | No Unverified Implementation Claims |
| Date | Phase 000 |
| Status | accepted |
| Context | Documentation describes planned capabilities; none should be claimed as implemented without engineering evidence. |
| Problem | Prevent documentation from being mistaken for implementation. |
| Options considered | Claim documentation as implementation; mark all as planned |
| Advantages/disadvantages | + Credibility; - Cannot claim progress from documentation alone |
| Security implications | Prevents false security claims |
| Cost and operational implications | Evidence collection required for all claims |
| Dependencies | ADR-010 |
| Selected decision | No capability described in documentation is claimed as implemented unless separately verified through engineering evidence. Documentation and implementation are clearly distinguished. |
| Reasoning | Preventing false claims is essential for credibility. The Final Completion Report explicitly states "No unsupported implementation claims." |
| Consequences | + Credibility; - Cannot claim progress from documentation alone |
| Reversal/migration strategy | Claims require evidence; unverified claims must be retracted |
| Related requirements | BL-REQ-PRG-0008 |
| Related phases | 001–200 |

### ADR-013: Requirement ID Scheme Evolution (Phase 001)

| Field | Value |
|-------|-------|
| Decision ID | ADR-013 |
| Title | Requirement ID Scheme Evolved to BL-REQ-{DOMAIN}-NNNN |
| Date | Phase 001 |
| Status | accepted |
| Context | Phase 000 used `BL-{DOMAIN}-NNNN`. Phase 001 introduces a formal requirements taxonomy and lifecycle requiring a distinct requirement marker. |
| Problem | Distinguish requirement identifiers from architecture decision IDs and other artefacts. |
| Options considered | Keep `BL-{DOMAIN}-NNNN`; adopt `BL-REQ-{DOMAIN}-NNNN`; adopt UUID-based IDs |
| Advantages/disadvantages | + Clear requirement marker; + Sortable; - Requires register migration from Phase 000 format |
| Security implications | None direct |
| Cost and operational implications | Register migration effort; traceability links updated |
| Dependencies | ADR-009, ADR-010 |
| Selected decision | Phase 001 requirements use the format `BL-REQ-{DOMAIN}-{NNNN}`. Phase 000's `BL-{DOMAIN}-NNNN` identifiers are mapped to the new scheme in the master requirements register. |
| Reasoning | The `REQ` marker makes requirement identifiers immediately distinguishable from ADRs and other artefacts, supporting traceability and governance. |
| Consequences | + Clear requirement marker; - Register migration from Phase 000 format |
| Reversal/migration strategy | Migration recorded in change history; old IDs retained as aliases |
| Related requirements | BL-REQ-PRG-0001 |
| Related phases | 001 |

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

- Decisions are recorded before implementation where possible.
- Unresolved decisions block dependent implementation.
- No unverified provider assumption is presented as final.
- Owner retains authority over all decisions.
- Decisions can be superseded by new decisions with recorded reasoning; original content preserved.
- ADRs are stored in `architecture/decisions/ADR-NNN-title.md` and indexed in this register.

---
*Architecture Decision Register established for Phase 001 — 13 decisions recorded, 10 unresolved*