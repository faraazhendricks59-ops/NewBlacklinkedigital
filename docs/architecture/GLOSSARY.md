# GLOSSARY

## Key Terms and Definitions

### Agent
An AI system operating under registered identity (Division 10) with declared scope, permissions, resource budget, and approval requirements. Agents cannot impersonate human workers or grant themselves additional permissions.

### Automation Mode
One of three operating modes. Used when no authorised human workers exist other than the owner. Approved agents and automations can perform authorised operations within predefined permissions, scopes, budgets and approval policies.

### Backend First
The programme must complete backend architecture and engineering before frontend design and implementation begin. Frontend security must be architected now. Frontend visual design and implementation remain deferred.

### Control Plane
The central governance system (Division 2) that governs service registration, identity access decisions, policy decisions, configuration, feature flags, agent registration, workflow policies, resource quotas, approvals, service health, emergency controls, and system dependency information — separated from workload execution.

### Client
An external principal that receives architecturally separated client-facing interfaces. Client identities must be separate external principals — must never be modelled as internal company workers.

### Controlled Evolution
System evolution governed through defined process with acceptance gates (business purpose, technical requirements, dependencies, data structures, service/API contracts, permissions, threat model, failure behaviour, recovery behaviour, cost/resource implications, deliverables, verification procedures, measurable acceptance criteria, audit evidence, known limitations, outstanding work, approval status).

### Deferred
Requirement status — requirement deferred to future phase or until conditions change.

### Deny by Default
Security principle — all actions denied unless explicitly permitted. Every protected action must be checked against all applicable policy dimensions.

### Dev Space
Isolated engineering development environment (Division 13) supporting manual coding, AI coding, collaborative human-and-AI coding, multiple coordinated coding agents, isolated workspaces, terminal execution, file management, Git and worktrees, debugging, database development, API development, testing, preview environments, resource controls, snapshots, and recovery.

### Hybrid Mode
One of three operating modes. Supports collaboration between authorised workers and AI agents. Human and agent responsibilities must remain distinguishable and auditable.

### Identity
Unique, registered identity for human workers or AI agents (Division 4 and Division 10). All access control begins with identity verification.

### Implementation
The act of actually building and deploying a system component. Per specification: "Code written is not proof of completion." Implementation claims require verification.

### Infrastructure
Provider responsibilities and execution infrastructure (Division 6 and Division 7): Cloudflare, Vercel, dedicated execution infrastructure for coding agents, terminals, build processes, development environments, isolated software execution, and testing environments.

### Invention (Unsupported Claim)
Claiming that a system, integration, security feature, provider connection, or capability exists unless it has actually been implemented and verified. Per specification §3.5: distinguish clearly between Proposed, Approved, Architected, Implemented, Verified, and Accepted.

### Owner
The company owner who holds ultimate authority over the Blackline Digital operating system. No AI agent, worker, integration, workflow, or system component may independently grant itself additional authority or change owner permissions.

### Phase Acceptance Standard
Mandatory standard for every future phase (specification §26). Every phase must document: business purpose, technical requirements, dependencies, data structures, service and API contracts, permissions, threat model, failure behaviour, recovery behaviour, cost and resource implications, deliverables, verification procedures, measurable acceptance criteria, audit evidence, known limitations, outstanding work, approval status.

### Private Company Operating System
Blackline is a private company operating system, not a public SaaS platform. Internal access restricted to the company owner, human workers explicitly invited and authorised by the owner, and registered AI agents operating under controlled permissions.

### Proposed
Requirement status — requirement proposed but not yet approved.

### Workforce Mode
One of three operating modes. Used when authorised human workers are part of the organisation. Supports teams, departments, assignments, responsibilities, supervision, delegation and approval workflows.

### Verified
Requirement status — requirement verified through testing and validation.

### Zone
Trust boundary in the system context map (Division 8). Zones A through F define different trust levels and permitted communication patterns between internal systems, authorised workers, AI agents, infrastructure, client interfaces, and external services.
---
*Glossary established for Phase 001 — all key terms defined for consistent usage across all documents*