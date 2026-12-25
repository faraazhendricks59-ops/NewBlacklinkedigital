# SYSTEM CONTEXT MAP

## Context Diagram Zones

### Zone A: Internal Company System
- **Contents:** Internal command centre, employee/worker records, internal AI agents, source code, infrastructure credentials, secrets, financial administration, operational records, security controls, governance functions
- **Access:** Owner + explicitly authorised humans + registered AI agents
- **External exposure:** None — completely isolated from client-facing interfaces

### Zone B: Authorised Worker Access
- **Contents:** Worker profiles, department/team assignments, responsibility mappings, supervision delegations
- **Access:** Explicitly invited human workers authorised by owner
- **External exposure:** Worker identities are internal principles; clients must not be modelled as workers

### Zone C: AI Agent Identities and Execution
- **Contents:** Registered agent identities, declared skills, execution environments, task assignments, resource budgets
- **Access:** Governed by permission scopes and approval policies (Division 10)
- **External exposure:** Agent identities are separate from human worker identities. Clients never receive agent access.

### Zone D: Infrastructure and Provider Integrations
- **Contents:** Cloudflare services (DNS, WAF, Workers, Queues), Vercel hosting, databases, object storage, AI providers, secrets management
- **Access:** Authenticated service-to-service communication
- **External exposure:** Provider APIs accessed through authenticated endpoints only. Free-tier limitations and quotas.

### Zone E: Restricted Client-Facing Interfaces
- **Contents:** Customer portals, project dashboards, quotation systems, contact forms
- **Access:** External clients via authenticated API keys or session tokens
- **Internal separation:** Strict architectural separation from Zones A-C (internal systems)
- **Client identities:** Separate external principals. Must never be modelled as internal workers.

### Zone F: External Services and APIs
- **Contents:** Third-party APIs, payment processors, communication services, research APIs
- **Access:** Authorised integrations only, with explicit approval
- **External exposure:** Public-facing endpoints with appropriate authentication and rate limiting

## Trust Boundaries

### A → B (Internal → Authorised Workers)
- **Trust level:** High — worker identity verified
- **Permitted:** Role-scoped access to internal resources
- **Requirements:** Authentication, authorisation check, permission scope validation

### A → C (Internal → AI Agents)
- **Trust level:** Medium — agent identity registered, permissions controlled
- **Permitted:** Agent operations within declared scope
- **Requirements:** Agent authentication, scope validation, budget check, approval verification where required

### A → D (Internal → Infrastructure)
- **Trust level:** Provider-dependent — services must authenticate
- **Permitted:** Service operations within provider limits
- **Requirements:** Provider authentication, credential rotation, quota enforcement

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

## Prohibited Cross-Boundary Communications

1. **Clients → Internal systems:** Never permitted — all client access must go through architecturally separated interfaces
2. **Agent → Internal worker impersonation:** Agents must not impersonate human workers
3. **Direct API bypass:** No agent or component may bypass policy enforcement by directly invoking APIs, tools, terminals, or integrations
4. **Shared staff accounts:** No shared accounts between humans or between humans and agents
5. **Public → Internal:** No public access to any internal system components

## Diagram (Text Representation)

```
+----------------------+      +----------------------+
|   Zone A: Internal   |      |  Zone F: External    |
|   Company System     |      |   Services & APIs    |
+----------+-----------+      +----------+-----------+
           |                             |
           |                             |
+----------v-----------+      +-------v-------+
|  Zone B: Authorised  |      |  Zone E:      |
|  Worker Access       |      |  Client-Facing|
|                      |      |  Interfaces   |
+----------+-----------+      +-------+-------+
           |                             |
           |                             |
+----------v-----------+      +-------v-------+
|  Zone C: AI Agent    |      |  Zone D:      |
|  Identities & Exec   |      |  Infrastructure|
|                      |      |  & Provider Integ|
+----------+-----------+      +----------+----+
                                                            |
                                                            |
+----------------------+         +----------------------+
|  Zone C: AI Agent    |         |  Zone E: Client-Facing |
|  Identities & Exec   |         |  Interfaces            |
+----------------------+         +----------------------+
```

## Boundary Enforcement Principles

1. **Server-side enforcement:** Every service must enforce authorisation server-side. Frontend visibility is never sufficient authorisation.

2. **Agent policy bypass prevention:** An agent must not bypass policy enforcement by directly invoking an API, tool, terminal, or integration.

3. **Identity separation:** Client identities must be separate external principals. Do not model clients as internal company workers.

4. **Audit all cross-boundary communication:** All communication across trust boundaries must be logged and auditable.

5. **Principle of least privilege:** Every access granted must be the minimum necessary for the operation.

6. **Defence in depth:** Multiple layers of security controls at each boundary.

---
*System context map established for Phase 001*