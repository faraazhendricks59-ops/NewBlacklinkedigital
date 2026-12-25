# BLACKLINE SYSTEM BOUNDARIES

## Internal vs External Separation

Blackline maintains strict boundaries between internal company systems and external client-facing interfaces.

### Internal Company System

The internal company system includes:

- Company operations and internal workflows
- Organisational structure and department data
- Workforce records and authorisation data
- AI agent identities, capabilities and execution records
- Software engineering infrastructure and development environments
- Repository and source code control
- Infrastructure and execution environment configurations
- Financial and commercial records
- Governance and compliance records
- Knowledge base and research records
- Monitoring and reliability data
- Audit and audit evidence

Access to the internal company system is restricted to:

- The company operator, who holds ultimate authority
- Explicitly authorised human workers
- Registered AI agents operating under defined policies

### External Client Interfaces

Blackline provides separately scoped client-facing access through architecturally separated interfaces.

Client access is restricted to explicitly authorised client-facing resources. Client identities are external principals, not internal workforce members or owners of the company's organisation.

### Prohibited Client Access

Clients must never automatically receive access to:

- Internal command centres
- Employee records
- Private agent conversations
- Internal agent conversations
- Source code and private repositories
- Infrastructure controls and credentials
- Secrets
- Other clients' information
- Internal financial records
- Internal governance systems
- Private company documentation

### Client Identity Model

- Client identities are external principals
- Clients must never be modelled as internal workforce members or owners of the company's organisation
- Client identities must be separate external principals
- Client access is always authenticated and authorised through client-facing interfaces only

## Operating Mode Boundaries

Blackline supports three operational modes:

### Automation Mode

- The company operator operates without additional authorised human workers
- AI agents and automations may execute permitted tasks within defined scopes, permissions, budgets and approval policies
- The system must distinguish authorised workforce from available workforce from active sessions from suspended workforce from departed workforce
- Offline workers remain authorised unless their access is explicitly changed
- The system must not automatically change the operating mode merely because workers are offline
- The operator retains ultimate authority in every mode

### Workforce Mode

- Authorised human workers operate the system through assigned roles, departments, responsibilities and approval structures
- Agents may continue operating within their assigned authority
- The system must distinguish authorised workforce from available workforce from active sessions from suspended workforce from departed workforce
- Offline workers remain authorised unless their access is explicitly changed
- The operator retains ultimate authority in every mode

### Hybrid Mode

- Human workers and AI agents collaborate
- Tasks may be delegated between humans and agents, with explicit accountability, approvals and execution records
- The mode must never be inferred solely from whether workers are currently online
- The system must distinguish authorised workforce from available workforce from active sessions from suspended workforce from departed workforce
- Offline workers remain authorised unless their access is explicitly changed
- The operator retains ultimate authority in every mode

## Identity Boundaries

- **Operator identities:** Hold ultimate authority over the system
- **Authorised human worker identities:** Explicitly invited and authorised by the operator
- **AI agent identities:** Registered AI agents operating under defined policies and scopes
- **Client identities:** External principals with narrowly scoped access to their own approved client-facing resources only

No agent may bypass the policy engine. Policy decisions consider relevant factors such as identity, role, permission, resource, project, environment, action, risk, session and device trust, budget, and approval status.

## Infrastructure Boundaries

- Cloudflare infrastructure: DNS, edge routing, WAF, DDoS protection, Workers, Queues, suitable execution capabilities
- Vercel infrastructure: Application hosting, build processes, previews and application deployment
- Isolated execution infrastructure: Terminals, persistent workspaces, coding agents, builds, long-running execution workloads
- Data infrastructure: Database, storage, queues and related services behind well-defined interfaces
- AI infrastructure: AI providers and models accessed through a provider abstraction layer

## Data Boundaries

- Internal company records are completely separated from client data at all levels
- Client data is modelled as external and segregated from internal records
- Sensitive information must be protected according to its classification
- All divisions must use documented interfaces and clear ownership rather than introducing conflicting versions of the same business entity

---
*System Boundaries established for Phase 000*