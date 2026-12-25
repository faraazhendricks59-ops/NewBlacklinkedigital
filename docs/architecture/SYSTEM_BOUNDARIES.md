# SYSTEM BOUNDARIES

## Internal Company System Boundary
The internal company system encompasses all of the following, with strictly restricted access:
- Internal command centre
- Employee and worker records
- Internal AI agents and agent conversations
- Source code and private repositories
- Infrastructure credentials and secrets
- Financial administration and records
- Internal operational records
- Security controls and configurations
- Company governance functions

**Access rules:**
- Owner: Full access
- Authorised human workers: Role-based, scope-limited access
- Registered AI agents: Controlled permissions only
- Clients: No access to any internal systems

## Authorised Worker Access Boundary
- Authorised workers are explicitly invited and authorised by the owner
- Identity must be verified before any access is granted
- Role-based permissions with explicit scopes
- Access time restrictions may apply
- Sessions must be auditable and terminable

## AI Agent Identity and Execution Boundary
- Each AI agent has a unique, registered identity
- Agent execution is governed by declared scope, resource budget, and approval policies
- Agents cannot impersonate human workers
- Agents cannot grant themselves additional permissions
- Agent conversations and executions are auditable
- Agents operate under controlled permissions defined in Division 10

## Infrastructure and Provider Integration Boundary
- Cloudflare: DNS, edge routing, WAF, DDoS protection, Workers, Queues, Workflows
- Vercel: Application hosting, builds, preview deployments, production deployment management
- Additional infrastructure: Database, object storage, durable queues, workflow execution, AI providers, secrets, monitoring, backups
- All provider integrations must respect free-tier limitations and quotas
- Provider substitution must be architecturally supported

## Restricted Client-Facing Interface Boundary
Client-facing interfaces must be architecturally separated from internal systems:
- **Must never automatically provide access to:**
  - Internal command centre
  - Employee and worker records
  - Internal AI agents
  - Internal agent conversations
  - Source code and private repositories
  - Infrastructure credentials
  - Secrets
  - Financial administration
  - Internal operational records
  - Security controls
  - Company governance functions
- Client identities must be separate external principals
- Clients must not be modelled as internal company workers

## External Services and APIs Boundary
- External services and APIs must communicate through authenticated, authorised endpoints
- All external integrations must have explicit approval
- Webhook endpoints must have forgery protection
- API rate limiting and quota enforcement
- External data must be validated before internal integration

## Trust Boundaries and Permitted Communication

| From → To | Trust Level | Communication Type |
|-----------|-------------|-------------------|
| Owner → Any system | Full | All authorised operations |
| Authorised worker → Relevant systems | Role-based | Approved actions only |
| AI agent → Authorised systems | Controlled | Declared scope only |
| Client → Client-facing interfaces | External | API-only, no internal access |
| Infrastructure → Provider APIs | Provider-dependent | Authenticated only |
| Internal systems → External APIs | Conditional | Approved integrations only |

## Key Trust Principles
1. **Deny by default:** No access unless explicitly granted
2. **Separation of identities:** Client identities are external principals, not internal workers
3. **Auditability:** All cross-boundary communication is logged and auditable
4. **Principle of least privilege:** Minimum necessary access for any operation
5. **Explicit scopes:** Every permission must have a defined scope and boundary
---
*System boundaries established for Phase 001*