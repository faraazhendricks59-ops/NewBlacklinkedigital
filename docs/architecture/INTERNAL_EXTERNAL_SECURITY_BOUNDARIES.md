# INTERNAL AND EXTERNAL SECURITY BOUNDARIES

## Context Map — Trust Boundaries and Permitted Communication

### Zone A: Internal Company System
**Contents:** Internal command centre, employee and worker records, internal AI agents and agent conversations, source code and private repositories, infrastructure credentials, secrets, financial administration, internal operational records, security controls, company governance functions.

**Access:** Owner + explicitly authorised human workers + registered AI agents.

**External exposure:** Zero — completely isolated from all client-facing interfaces.

**Trust principle:** Internal identities are internal principals. Client identities must be separate external principals — do not model clients as internal company workers.

---

### Zone B: Authorised Worker Access
**Contents:** Worker profiles, department/team assignments, responsibility mappings, supervision delegations, workforce status (authorised, available, active, suspended, departed).

**Access:** Explicitly invited human workers authorised by the owner.

**External exposure:** Worker identities are internal principles. Client access to worker information is prohibited.

**Trust principle:** An offline worker does not cease to be an authorised worker. Workforce status is independent of active session status.

---

### Zone C: AI Agent Identities and Execution
**Contents:** Registered agent identities, declared skills, execution environments, task assignments, resource budgets, approval policies, execution histories.

**Access:** Governed by permission scopes and approval policies (Division 10).

**External exposure:** Agent identities are separate from human worker identities. Clients never receive agent access or visibility.

**Trust principle:** Agents cannot impersonate human workers or grant themselves permissions. Agent conversations and executions are auditable.

---

### Zone D: Infrastructure and Provider Integrations
**Contents:** Cloudflare services (DNS, edge routing, WAF, DDoS protection, Workers, Queues, Workflows), Vercel hosting, databases, object storage, AI providers, secrets management, monitoring systems.

**Access:** Authenticated service-to-service communication with proper credentials (managed via Division 9).

**External exposure:** Provider APIs accessed through authenticated endpoints only. All provider integrations must respect free-tier limitations and quotas.

**Trust principle:** Infrastructure is a boundary zone — compromise of an external provider service must not expose internal company data.

---

### Zone E: Restricted Client-Facing Interfaces
**Contents:** Customer portals, project dashboards, quotation systems, contact forms, billing interfaces.

**Access:** External clients via authenticated API keys or session tokens.

**Internal separation:** Strict architectural separation from Zones A-C (internal systems). Client-facing interface must never provide access to internal systems.

**Client identities:** Separate external principals. Must never be modelled as internal company workers.

**Trust principle:** Client identities are untrusted by default. All client-initiated actions must go through proper authorisation.

---

### Zone F: External Services and APIs
**Contents:** Third-party APIs, payment processors, communication services, research APIs, integration partners.

**Access:** Authorised integrations only, with explicit approval and monitoring.

**External exposure:** Public-facing endpoints with appropriate authentication and rate limiting.

**Trust principle:** External services are zone F — communication must be authenticated, authorised, and auditable. No implicit trust.

---

## Trust Boundary Matrix

| From \ To | Zone A | Zone B | Zone C | Zone D | Zone E | Zone F |
|-----------|--------|--------|--------|--------|--------|--------|
| **Zone A** | — | Verified worker | Controlled agent | Authenticated service | Conditional* | Approved integration |
| **Zone B** | — | — | Governed coordination | Service auth | Prohibited* | Approved integration |
| **Zone C** | — | Governed coordination | — | Authenticated execution | Prohibited* | Approved integration |
| **Zone D** | Authenticated | Service auth | Authenticated execution | — | Conditional* | Provider API |
| **Zone E** | Prohibited* | Prohibited* | Prohibited* | Conditional* | — | Client-initiated |
| **Zone F** | Approved integration | Approved integration | Approved integration | Provider API | Client-initiated | — |

*\*Prohibited means explicitly forbidden — client identities are external principals, never internal workers.*

---

## Permitted Communication Patterns

### A → B (Internal → Authorised Workers)
- **Permitted:** Role-scoped access to internal resources
- **Requirements:** Identity verification, authorisation check, permission scope validation
- **Logging:** All access logged with identity and resource details

### A → C (Internal → AI Agents)
- **Permitted:** Agent operations within declared scope
- **Requirements:** Agent authentication, scope validation, budget check, approval verification where required
- **Logging:** Agent identity, task, scope, resource usage logged

### A → D (Internal → Infrastructure)
- **Permitted:** Service operations within provider limits
- **Requirements:** Provider authentication, credential rotation, quota enforcement
- **Logging:** Service action, provider response, quota state change logged

### A → E (Internal → Client Interfaces) — **PROHIBITED**
- **Forbidden:** Direct communication from internal systems to client interfaces
- **Rationale:** Client identities are external principals; internal data must not flow to client-facing systems
- **Exception:** Through architecturally separated API gateway with proper authorisation

### A → F (Internal → External Services)
- **Permitted:** Authorised integrations only
- **Requirements:** Integration approval, webhook validation, data validation, audit logging
- **Logging:** All external integration calls logged with data payload and authorisation

### E → F (Client Interfaces → External Services)
- **Permitted:** Client-authorised operations through separated interfaces
- **Requirements:** API authentication, rate limiting, data validation, client authorisation
- **Logging:** Client identity, action, result, error details logged

---

## Trust Boundary Enforcement Principles

### 1. Server-Side Enforcement
Every service must enforce authorisation server-side. Frontend visibility is never sufficient authorisation. An agent must not bypass policy enforcement by directly invoking an API, tool, terminal, or integration.

### 2. Identity Separation
Client identities must be separate external principals. Do not model clients as internal company workers. This is a fundamental trust boundary — violation means the entire security model is compromised.

### 3. Deny by Default
No access unless explicitly granted. Every protected action must be checked against all applicable policy dimensions (identity, role, permission, resource, project scope, environment, action, risk, budget, approval requirement, time restriction).

### 4. Explicit Scopes
Every permission must have a defined scope and boundary. "Global" permissions must be explicitly authorised by the owner. No implicit or assumed permissions.

### 5. Audit All Cross-Boundary Communication
All communication across trust boundaries must be logged and auditable. Audit records must be tamper-evident and immutable.

### 6. Principle of Least Privilege
Every access granted must be the minimum necessary for the operation. No broader permissions than required.

### 7. Separation of Duties
No single identity (human or agent) should have the ability to both initiate and complete a sensitive action without additional approval. Critical actions require multiple independent approvals.

### 8. Defence in Depth
Multiple layers of security controls at each boundary. Compromise of one layer does not grant access across the boundary.

### 9. Immutable Audit Evidence
Audit records must be tamper-evident. No component may alter or erase audit evidence. All changes must be logged with immutable timestamps.

### 10. Incident Response
Incident response procedures must be documented for each boundary type. Response must preserve audit evidence and maintain boundary integrity.
---
*Internal and external security boundaries established for Phase 001*