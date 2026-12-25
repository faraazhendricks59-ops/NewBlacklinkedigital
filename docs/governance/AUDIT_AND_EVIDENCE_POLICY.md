# AUDIT AND EVIDENCE POLICY

## Evidence Standards

### Immutable Audit Trails
- **All audit evidence** must be tamper-evident and immutable after creation
- **No component may alter or erase audit evidence** (per specification §5 security principles)
- **Immutable timestamps:** All audit records include immutable timestamps
- **Cryptographic integrity:** Where applicable, audit records cryptographically signed or hashed

### Evidence Collection
- **Evidence collected** at point of action or decision, not retroactively (unless specifically documented)
- **Evidence associated** with identity, timestamp, action, and outcome
- **Evidence type** documented for each evidence category
- **Evidence archival** with retention policy (minimum 7 years or per regulatory requirement)

### Evidence Categories

#### Identity and Access Evidence
- **Authentication events:** All authentication attempts (successful and failed) with identity, timestamp, method
- **Authorisation events:** All authorisation decisions with identity, action, resource, decision (allow/deny), rationale
- **Permission changes:** All permission modifications with identity, previous permission, new permission, rationale, approval
- **Session events:** All session creation, termination, suspension with identity, timestamp, duration

#### Change Evidence
- **Change requests:** All change submissions with identity, timestamp, classification, rationale
- **Change approvals:** All approvals with identity, timestamp, decision, conditions, rationale
- **Change implementation:** All implementation steps with identity, timestamp, steps completed, verification results
- **Change closure:** All closures with identity, timestamp, verification complete, lessons learned

#### Approval Evidence
- **Approval records:** All approvals with ID, requestor, approver, timestamp, action, scope, rationale, conditions (per Approval Policy §3)
- **Denial records:** All denials with identity, timestamp, rationale for which policy dimension(s) failed
- **Deferred approvals:** All deferrals with identity, timestamp, rationale, conditions for re-evaluation

#### Agent Operation Evidence
- **Task execution evidence:** All agent task execution with identity, task, status, start/end timestamp, evidence collected
- **Permission checks:** All agent permission check results with identity, task, permission, result, rationale
- **Budget usage:** All agent resource usage with identity, task, budget declared, budget used, exhaustion event
- **Scope violations:** All scope violation events with identity, task, declared scope, actual scope, violation details

#### Financial Evidence
- **Financial transactions:** All transactions with identity, timestamp, amount, classification, status, rationale
- **Invoice records:** All invoices with identity, timestamp, amounts, terms, payment status
- **Payment records:** All payments with identity, timestamp, amount, method, project, status, transaction reference
- **Expense records:** All expenses with identity, timestamp, amount, category, receipt, approver, project

#### Policy and Governance Evidence
- **Policy violations:** All violations with identity, timestamp, violation type, rationale, corrective action
- **Governance decisions:** All governance decisions with identity, timestamp, decision, rationale, approval
- **Risk assessments:** All risk assessments with identity, timestamp, risks, mitigation, status
- **Compliance evidence:** All compliance evidence with identity, timestamp, evidence type, retention, audit status

### Evidence Archival

#### Archival Policy
- **Minimum 7-year retention** for all audit evidence unless regulatory requirement specifies otherwise
- **Categorised by evidence type** for retention-appropriate management
- **Indexed for accessibility** — evidence searchable and retrievable for audits
- **Protected from modification** — archived evidence immutable and protected

#### Archival Methods
- **Write-once storage** where technically possible
- **Cryptographic hashing** of evidence records for integrity verification
- **Multiple backup** locations for disaster recovery
- **Access controls** on archived evidence (per Division 4 identity and permission model)

#### Evidence Retrieval
- **Evidence retrievable** within defined timeframes for audit purposes
- **Search functionality** across evidence categories and time ranges
- **Export capability** for external audit requirements
- **Redaction capabilities** where legally required (with audit trail of redactions)

### Evidence in Phase 001

#### Phase 001 Evidence Documentation
Per specification §29.14, Phase 001 must document audit evidence including:
- **Master charter evidence:** Charter rationale, owner authorisation, scope definition
- **Architecture decision evidence:** Context, problem, options considered, selected decision, reasoning, consequences, risks, alternatives rejected
- **Requirement evidence:** Identifier, name, description, domain, priority, status, dependencies, security classification, acceptance criteria, planned division, planned phase, evidence reference
- **Phase acceptance evidence:** Documentation of all 17 required items per specification §26.13
- **Governance evidence:** Policy documents, approval records, risk registers, change logs
- **Security evidence:** Threat model, security principles enforcement, incident response framework
- **Infrastructure evidence:** Provider configurations (documented, not implemented), resource allocations (documented)
- **Agent operation evidence:** Task governance structures (defined, not operational — Phase 001 is documentation-first)

#### Phase 001 Evidence — What Is Not Present
- **No production audit evidence** — Phase 001 is documentation/architecture phase only
- **No runtime audit logs** — no agents running, no production infrastructure, no deployment activity
- **No financial audit records** — payments disabled, no financial implementation
- **No agent execution evidence** — no agents deployed or executing tasks
- **No deployment audit records** — nothing deployed to production

#### Phase 001 Evidence — What Must Be Present
- **Documented evidence structures** for all categories (planned, not operational)
- **Evidence reference identifiers** in requirements and decisions (for future operational use)
- **Evidence collection procedures** documented (for implementation phases)
- **Evidence archival policies** documented (retention, retrieval, protection)
- **Audit readiness evidence** — system designed for audit compatibility (not yet implemented)

### Audit Readiness

#### Audit Readiness Criteria
- **All governance data maintained** in audit-ready state (per specification §21)
- **Immutable audit trails** for all governance-relevant actions
- **Evidence accessible** for internal and external audits without delay
- **Audit trail maintenance** continuous and ongoing

#### Audit Readiness Checks (Per Specification §29)
- "Perform documentation consistency checks using tools already available in the environment"
- "Report any checks that could not be performed"
- "Do not install dependencies solely for this phase"

#### Phase 001 Audit Readiness Status
- **Audit structures documented** — evidence categories, retention policies, retrieval methods defined
- **Audit infrastructure not yet implemented** — Phase 001 documentation-first approach
- **Ready for operational phase** when implementation begins and audit evidence collection begins
- **Consistency checks** performed on documentation (using environment tools, not new installations)

### Evidence Cross-Referencing

#### Evidence Reference Scheme
- Every requirement, decision, and governance action references its evidence
- **Evidence identifiers** follow consistent scheme (e.g., "EV-CHANGE-0001", "EV-APPROVAL-0001", "EV-AGENT-0001")
- **Cross-references** between related evidence records
- **Evidence lookup** — system supports querying evidence by identifier, category, or time range

#### Cross-Reference Examples
- **Requirement BL-SEC-0001** references evidence "EV-THREAT-0001" (threat model document)
- **Decision ADR-0001** references evidence "EV-DECISION-0001" (decision rationale documentation)
- **Agent task** references evidence "EV-AGENT-0001" (task execution evidence)

#### Cross-Reference Maintenance
- **All cross-references validated** on creation and periodically reviewed
- **Broken references** documented and repaired or marked as superseded
- **Quarterly review** of all evidence cross-references for currency and correctness
---
*Audit and evidence policy established for Phase 001*