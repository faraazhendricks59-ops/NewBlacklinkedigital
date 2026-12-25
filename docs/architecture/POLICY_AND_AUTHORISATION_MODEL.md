# POLICY AND AUTHORISATION MODEL

## Conceptual Policy Model

Every protected action must be checked against applicable policy dimensions. The policy decision is distinct from policy enforcement — every service must enforce authorisation server-side; frontend visibility is never sufficient authorisation.

### Policy Dimensions (Every Protected Action Checked Against)

| Dimension | Description | Example |
|-----------|-------------|---------|
| **Identity** | Who is performing the action | User ID, agent ID, service account ID |
| **Role** | What role grants permission | "admin", "developer", "worker", "client" |
| **Permission** | What specific action is allowed | "read:projects", "write:documents", "execute:terminal" |
| **Resource** | What resource is affected | "project:123", "document:456", "terminal:789" |
| **Project Scope** | What project context applies | "project:alpha", "project:beta", or "global" |
| **Environment** | What environment is targeted | "production", "staging", "development" |
| **Action** | What type of action is being performed | "create", "read", "update", "delete", "execute" |
| **Risk** | What risk level applies | "low", "medium", "high", "critical" |
| **Budget** | What budget constraints apply | "operating budget", "agent resource budget", "quota remaining" |
| **Approval Requirement** | What approval is needed | "owner approval", "manager approval", "no approval required" |
| **Time Restriction** | When the action is permitted | "business hours only", "no restrictions", "maintenance window" |
| **Security Policy** | Which security policy applies | "least privilege", "separation of duties", "data classification" |

### Policy Decision vs Policy Enforcement

**Policy Decision:**
- Conceptual evaluation: "Should this action be allowed?"
- Performed by the control plane (Division 2)
- Returns allow/deny decision with conditions
- Must be explicit and auditable

**Policy Enforcement:**
- Operational implementation: "This action is/is not allowed"
- Performed by the service handling the request
- Must be server-side — frontend visibility is never sufficient
- Must consistently apply the policy decision

**Key rule:** An agent must not bypass policy enforcement by directly invoking an API, tool, terminal, or integration. Every service must enforce authorisation server-side.

### Identity, Role, and Permission Model

**Identity:** Every human worker and AI agent has a unique, registered identity (Division 4). Identities have:
- Owner verification status
- Worker/agent classification
- Active session tracking (separate from authorised worker status)
- Suspended/departed status tracking

**Role:** Roles are assigned to identities with explicit scopes. Roles include:
- Owner (ultimate authority)
- Human worker roles (department/team-specific)
- Agent roles (skill-specific, scope-specific)
- Service roles (function-specific)

**Permission:** Every permission has:
- A unique name (e.g., "BL-PROJECT-READ-0001")
- An explicit scope (e.g., "project:123", "agent:456")
- A risk classification (e.g., "low", "medium", "high", "critical")
- An approval requirement (e.g., "owner", "manager", "none")
- A time restriction (e.g., "business-hours", "no restriction")
- A resource boundary (e.g., "project:123 only")

### Policy Evaluation Process

1. **Request intake:** Service receives request with identity, action, resource, and context
2. **Dimension extraction:** Extract all 11 policy dimensions from request and context
3. **Policy lookup:** Query applicable policies from the control plane (Division 2)
4. **Decision evaluation:** Evaluate identity, role, permission, resource, project scope, environment, action, risk, budget, approval requirement, and time restriction against policies
5. **Decision output:** Return allow/deny decision with conditions and rationale
6. **Enforcement:** Service enforces the decision — never allow based on frontend visibility alone
7. **Audit logging:** Log the decision, evaluation, and rationale for audit evidence

### Distinction: Policy Decision vs Unsupported Claim

- **Proposed:** Policy evaluated, decision pending
- **Approved:** Policy decision approved by owner or delegated authority
- **Architected:** Policy model designed and documented
- **Implemented:** Policy enforcement coded and tested
- **Verified:** Policy enforcement validated through testing
- **Accepted:** Owner has accepted the policy and its application

### Frontend Security Treatment

Frontend security must be treated as a first-class requirement even though frontend design and implementation are deferred (per Phase 001 backend-first approach). Key principles:

1. **Frontend visibility is never sufficient authorisation** — backend enforcement required for every action
2. **Frontend security architecture must be documented now** — Division 5 (Security Architecture) must include frontend threat model
3. **All security controls must exist server-side** — never rely on frontend to prevent unauthorised actions
4. **Frontend may show/hide based on identity**, but must not gate security enforcement
5. **All API calls must include proper authorisation** regardless of what the frontend displays

### Policy Application Examples

| Scenario | Policy Dimensions Applied | Expected Decision |
|----------|--------------------------|-------------------|
| Worker reads project they own | Identity=worker, Resource=project:owner, Action=read, Project Scope=owner's project | Allow |
| Agent executes terminal command | Identity=agent:456, Action=execute, Resource=terminal:789, Budget=agent budget, Approval=none (within scope) | Allow if within budget |
| Client reads another client's data | Identity=client:ABC, Resource=project:XYZ, Action=read, Project Scope=client:XYZ | Deny (different client) |
| Worker modifies system config | Identity=worker:789, Action=modify, Resource=config:system, Risk=high, Approval=owner | Deny without owner approval |
| Agent accesses another agent's tasks | Identity=agent:456, Resource=tasks:agent:789, Action=read, Project Scope=agent:789 | Deny (different agent) |