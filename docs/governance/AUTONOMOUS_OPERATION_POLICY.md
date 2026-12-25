# AUTONOMOUS OPERATION POLICY

## Agent Autonomy Constraints

### Core Principle
Blackline Digital supports controlled automation through AI agents, but all agent operations must operate within explicit boundaries. No agent may act outside its declared scope, resource budget, or permission set.

### Agent Operational Constraints

#### 1. No Impersonation
- **Agents cannot impersonate human workers** or human agent identities
- **Identity separation:** Agent identities strictly separate from human worker identities (Division 4 and Division 10)
- **Detection:** System monitors for agent impersonation attempts; security incident if detected
- **Consequence:** Policy violation; immediate corrective action

#### 2. No Self-Authorisation
- **Agents cannot grant themselves additional permissions** or expand their scope
- **Permission enforcement:** System enforces permission boundaries; any self-granting attempt blocked
- **Audit logging:** All permission attempted events logged with identity and action
- **Prevention:** Technical controls prevent agents from modifying their own permissions

#### 3. Scope Adherence
- **Agents must operate within declared scope** — scope expansion requires explicit approval
- **Scope declaration:** Each task must have declared scope (Division 10, per-task governance — 11 required elements)
- **Scope monitoring:** System monitors agent operations against declared scope
- **Scope violation:** Agent operation outside declared scope flagged as policy violation

#### 4. Budget Compliance
- **Agents must not exceed declared resource budgets** (CPU, memory, storage, time)
- **Budget enforcement:** System enforces budget limits; agent terminated when budget exceeded
- **Budget monitoring:** Ongoing monitoring of agent resource usage
- **Budget exhaustion:** Agent terminated when budget exceeded; event logged with rationale

#### 5. Approval Compliance
- **Agents must not bypass approval requirements** — all restricted actions require proper approval
- **Per-task governance** (Division 10, §10): Every task must have approval requirements as one of 11 required elements
- **Approval scope:** Agent task approval requirements explicitly declared and bounded
- **Bypass prevention:** Technical controls prevent agents from circumventing approval workflow

#### 6. Audit Compliance
- **All agent actions are auditable** — no untraceable actions permitted
- **Audit logging:** Every agent action logged with identity, timestamp, action, and outcome
- **Audit retention:** Minimum 7 years or per regulatory requirement
- **Audit querying:** System supports querying agent audit history by identity, task, or time period

#### 7. Identity Separation
- **Agent identities strictly separate** from human worker identities
- **No merging** of human and agent accountability
- **Clear attribution:** All actions attributed to either human or agent identity

#### 8. Task Ownership
- **Every task has accountable owner** — human or agent with explicit declaration
- **Task assignment:** Cannot be assigned without explicit owner declaration
- **Ownership clarity:** Task ownership must be unambiguous at all times

#### 9. Evidence Collection
- **Task must have evidence collection mechanism** — no "invisible" tasks
- **Evidence requirements:** Defined evidence types for task completion and compliance
- **Evidence logging:** All evidence collected and archived with task record

#### 10. Escalation Awareness
- **Escalation path must be known and documented** before task execution begins
- **Escalation procedure:** Defined path when task encounters issues or exceeds bounds
- **Escalation triggering:** Conditions that trigger escalation documented and understood

### Agent Task Requirements (All 11 Required Per Division 10 §10)

Every task must have:
1. **Accountable owner** — Human or agent with explicit accountability
2. **Declared scope** — Clear boundaries of what the task covers
3. **Required permissions** — Explicit permission set for task execution
4. **Resource budget** — CPU, memory, storage, time limits declared and enforced
5. **Priority** — Task priority level for scheduling and resource allocation
6. **Applicable deadline** — Deadline for task completion; overdue tasks escalated
7. **Approval requirements** — Who must approve and under what conditions
8. **Status** — Current task status (declared, executing, paused, completed, failed, escalated)
9. **Evidence** — Collectible evidence of task completion and compliance
10. **Escalation path** — What happens if task encounters issues or exceeds bounds
11. **Agent constraints reminder** — Agents cannot impersonate human workers or grant themselves permissions

### Autonomous Operation Boundaries

#### Permitted Autonomous Operations
- Agents may perform operations within declared scope and resource budget
- Agents may execute approved tasks without real-time human approval for each step (within approved boundaries)
- Agents may coordinate with other agents within coordinated frameworks (Division 10)
- Agents may perform routine operations within pre-approved policy constraints

#### Prohibited Autonomous Operations
- **Agents must never:**
  - Impersonate human workers or human identities
  - Grant themselves additional permissions or expand their scope
  - Operate outside declared scope without explicit approval
  - Exceed declared resource budgets
  - Bypass approval requirements for restricted actions
  - Perform actions without evidence collection mechanism
  - Operate without known escalation path
  - Overwrite another agent's or human's work silently
  - Access resources outside their assigned scope
  - Make claims of production readiness or system capabilities without verification
  - Modify their own permissions or approval requirements

#### Boundary Enforcement
- **Technical enforcement:** System architecture prevents prohibited operations (not just policy)
- **Monitoring enforcement:** Real-time monitoring detects and flags boundary violations
- **Audit enforcement:** All boundary violations auditable and subject to corrective action
- **Violation response:** Boundary violations investigated; consequences per policy violation severity

### Human-Agent Collaboration

#### Collaboration Principles
- **Human and agent responsibilities remain distinguishable and auditable** (per specification §5 operating modes)
- **No transfer of authority** from human to agent or vice versa without explicit approval
- **Offline worker does not cease** to be an authorised worker (workforce status independent of session status)
- **Mode transitions** must not orphan tasks, alter permissions unexpectedly, or transfer authority to an agent

#### Collaboration Mechanisms
- **Task assignment:** Explicit assignment of tasks to humans or agents (or shared with clear ownership)
- **Approval workflows:** Human-in-the-loop for restricted actions; agent operations within approved boundaries
- **Status visibility:** Both human and agent task statuses visible and auditable
- **Communication:** Explicit communication channels for human-agent collaboration on shared tasks

### Monitoring and Escalation

#### Agent Monitoring
- **Real-time monitoring:** Agent execution monitored in real-time for policy violations
- **Metric tracking:** Resource usage, task completion rates, error rates, approval compliance
- **Alerting:** Automatic alerts for policy violations, budget exhaustion, scope creep
- **Monitoring audit:** All monitoring data logged and auditable

#### Escalation Procedures
- **Escalation trigger conditions:** Budget exhaustion, scope violation, approval violation, error rates
- **Escalation path:** Defined escalation path from monitoring alert to human review
- **Escalation response:** Human review and intervention within defined timeframes
- **Escalation documentation:** All escalations documented with outcome and lessons learned

#### Failure Scenarios
1. **Rogue agent execution:** System intervention; task termination; audit logging; investigation
2. **Resource exhaustion:** Agent terminated; resource freed; budget review and adjustment if needed
3. **Scope creep:** Agent operation halted; scope re-evaluation; approval required for expansion
4. **Approval bypass attempt:** Policy violation detected; agent restrictions applied; investigation

### Policy Violations and Consequences

#### Violation Detection
- **System-detected:** Technical controls flag boundary violations in real-time
- **Monitoring-detected:** Alerts from monitoring system
- **Audit-detected:** Post-incident audit discovers violations
- **Human-reported:** Humans report observed or suspected violations

#### Violation Consequences
- **Warning:** First-time minor violation; documented; corrective action
- **Restriction:** Temporary or permanent restriction of agent operations based on violation severity
- **Suspension:** Agent suspension with investigation and required re-authorisation
- **Termination:** Agent termination with permanent revocation of privileges (for severe or repeated violations)
- **Policy revision:** Violation insights incorporated into policy updates

#### Violation Reporting
- **Any identity may report violations** via defined reporting mechanism
- **Reporter protection:** Good-faith reporters protected from retaliation
- **Investigation:** All reports investigated within defined timeframes
- **Outcome documentation:** Investigation outcomes documented and communicated