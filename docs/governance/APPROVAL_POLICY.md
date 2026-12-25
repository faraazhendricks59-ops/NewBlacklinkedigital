# APPROVAL POLICY

## Approval Framework

### Core Principles

#### Owner Authority
- **Owner is the ultimate authority** (per specification §3.2)
- No AI agent, worker, integration, workflow, or system component may independently:
  - Grant itself additional authority
  - Change owner permissions
  - Disable security controls
  - Bypass approval requirements
  - Access restricted production credentials
  - Alter or erase audit evidence
  - Approve its own restricted actions
  - Deploy unverified production changes
  - Authorise unapproved spending

#### Deny by Default
- All actions denied unless explicitly permitted through approval process
- Every protected action must be checked against applicable policy dimensions
- Frontend visibility is never sufficient authorisation

#### Explicit Scopes
- Every approval has defined scope (resource, project, environment, time restriction)
- No implicit or global approvals — every approval tied to specific context
- Scope documented in approval record

#### Auditability
- Every approval recorded with: identity, timestamp, rationale, conditions
- Audit records immutable and tamper-evident
- All approvals subject to audit at any time

### Approval Dimensions (Every Protected Action Checked Against)

| Dimension | Description |
|-----------|-------------|
| **Identity** | Who is requesting the action |
| **Role** | What role grants this permission |
| **Permission** | What specific action is allowed |
| **Resource** | What resource is affected |
| **Project Scope** | What project context applies |
| **Environment** | What environment is targeted |
| **Action** | What type of action (create, read, update, delete, execute) |
| **Risk** | What risk level applies |
| **Budget** | What budget constraints apply |
| **Approval Requirement** | What approval is needed (owner, manager, none) |
| **Time Restriction** | When the action is permitted |

### Approval Types

#### Owner Approval
- **Required for:** Critical changes, owner-perimeter changes, security control modifications, financial commitments, deployment to production with no prior verification, any change affecting owner authority
- **Who can approve:** The company owner only
- **No delegation permitted** for these categories

#### Manager/Delegated Approval
- **Required for:** High-risk changes, medium-risk changes with appropriate authority
- **Who can approve:** Authorised managers or delegated identities (as defined by owner)
- **Scope limitations:** Delegated approvals have explicit scope and conditions

#### No Approval Required
- **For:** Low-risk changes within declared scope and resource budget
- **Conditions:** Must be within explicit scope; no permission escalation; within resource budget
- **Documentation:** Still logged for audit purposes even when no external approval required

#### Automatic Approval (Within Constraints)
- **For:** Routine operations within pre-approved boundaries
- **Constraints:** Must be within explicit scope; must not exceed resource budget; must comply with all policy dimensions; must not escalate permissions or scope over time
- **Monitoring:** Automatic agent operations monitored for patterns indicating need for review

### Approval Workflow

#### Standard Approval Workflow
1. **Approval request submitted** with: identity, action, resource, project scope, environment, risk level, budget impact, time restriction, and all applicable policy dimensions
2. **Policy evaluation** by control plane (Division 2) — all 11 dimensions evaluated against governing policies
3. **Decision returned:** Allow/deny with conditions and rationale
4. **Enforcement:** Service enforces the decision server-side (frontend visibility never sufficient)
5. **Audit logging:** Approval request, evaluation, and decision all logged

#### Emergency Approval Workflow
1. **Emergency identified** — immediate threat or critical system failure
2. **Emergency approval requested** from owner or delegated emergency authority
3. **Expedited evaluation** with documented rationale for bypassing standard workflow
4. **Approval granted** with conditions for normal workflow resumption
5. **Post-emergency review** within 24 hours to document and normalise workflow

#### Deferred Approval Workflow
1. **Approval requested** but conditions not yet met
2. **Deferred with rationale** — why approval cannot happen now
3. **Conditions documented** — what must change for approval to proceed
4. **Scheduled re-evaluation** — when and how approval will be re-evaluated
5. **Automatic reminder** or manual follow-up based on deferral terms

### Approval Recording

#### Approval Record Contents
Every approval record must contain:
- **Approval ID:** Unique approval identifier (e.g., "APPR-0001", "BL-APPROVAL-0001")
- **Requestor identity:** Who requested the approval
- **Approver identity:** Who granted the approval (owner or delegated)
- **Timestamp:** When approval granted
- **Action requested:** What action was approved
- **Scope:** Resource, project, environment, time restriction
- **Rationale:** Why the action was approved
- **Conditions:** Any conditions attached to the approval
- **Policy references:** Which policy dimensions and governing policies apply
- **Audit reference:** Link to audit record

#### Approval Record Keeping
- **All approval records retained** minimum 7 years or per regulatory requirement
- **Records immutable:** Cannot be altered after creation; corrections require new record with reference
- **Records accessible:** Available for internal and external audits
- **Regular review:** Approval patterns reviewed quarterly for compliance and necessity

### Approval Denial

#### Denial Reasons
- Insufficient identity authority for requested action
- Action outside defined scope or permissions
- Budget exceeded or no budget allocated
- Time restriction in effect (outside permitted window)
- Risk level exceeds approval authority threshold
- Missing required policy dimension (e.g., no budget information provided)
- Security policy violation (least privilege, separation of duties, etc.)

#### Denial Recording
- **Denial recorded** with identity, timestamp, rationale
- **Denial logged** in audit trail
- **Rationale specific** — generic "denied" not acceptable; must specify which dimension(s) failed
- **Path forward documented** — what must change for approval to proceed

### Approval and Agent Operations

#### Agent Approval Requirements
- **Every restricted agent action** requires appropriate approval per policy dimensions
- **Agents cannot bypass policy enforcement** by directly invoking APIs, tools, terminals, or integrations (per specification §3.5 and §5)
- **Agent task requirements** (per Division 10, §10): Every task must have approval requirements as one of 11 required elements
- **Approval scope:** Agent task approval requirements explicitly declared and bounded

#### Automatic Agent Operations
- **Agent operations within declared scope and resource budget** may have automatic approval (configuration-dependent)
- **Automatic approval constraints:**
  - Must be within explicit scope
  - Must not exceed resource budget
  - Must comply with all policy dimensions
  - Must not escalate permissions or scope over time
- **Monitoring:** Automatic agent operations monitored for patterns indicating need for review

### Approval and Financial Systems

#### Financial Commitment Approval
- **Financial commitments and pricing** require appropriate owner or delegated approval (per specification §18)
- **Payments remain disabled** until explicitly authorised (per specification §18)
- **Approval dimensions** for financial commitments: identity, role, permission, resource, project scope, environment, action, risk, budget, approval requirement, time restriction

#### Payment Approval
- **Payments** require explicit owner authorisation (per specification §18)
- **Payment approval workflow** documented and enforced
- **No automatic payments** — all payments require approval before execution

### Approval Compliance

#### Approval Compliance Requirements
- **Every protected action** must have appropriate approval before execution
- **No action based on frontend visibility** alone — server-side enforcement required
- **Agents must not bypass** policy enforcement by directly invoking APIs, tools, terminals, or integrations
- **All approvals auditable** — no untraceable approvals permitted
- **Declined recommendations** remembered appropriately to prevent repeated unnecessary interruptions (per Division 14, §14)

#### Approval Non-Compliance
- **Unauthorised actions** flagged as policy violations
- **Consequences** per violation severity (corrective action, disciplinary action, system restrictions)
- **Pattern detection:** Repeated non-compliance investigated and escalated
- **Process improvement:** Non-compliance insights incorporated into policy and process improvements