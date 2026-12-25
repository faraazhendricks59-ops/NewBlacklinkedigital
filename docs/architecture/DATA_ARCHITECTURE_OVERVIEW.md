# DATA AND DATA ARCHITECTURE OVERVIEW

## Conceptual Data Ownership Model

### Owner Identity
- **Ultimate owner:** The company owner holds ultimate authority over all data and system configuration
- **Data ownership provenance:** Every data entity must trace ownership to an explicit identity (human or agent)
- **No anonymous data:** All data must have a known owner — either the owner, an authorised human worker, or a registered AI agent

### Worker Identity
- **Authorised workers:** Explicitly invited and authorised by the owner; identity verified via Division 4
- **Worker roles:** Department/team-specific roles with explicit scopes
- **Worker data ownership:** Worker profiles, assignments, performance records, employment status
- **Suspended/departed workers:** Retain data ownership rights; data not deleted without owner approval

### Agent Identities
- **Registered agents:** Each AI agent has a unique, registered identity (Division 10)
- **Agent data ownership:** Task records, execution histories, skill definitions, capability mappings
- **Agent accountability:** Every task must have an accountable owner (human or agent)
- **No anonymous agents:** All agent actions are attributable to registered agent identities

### Roles and Permissions
- **Role-based access control:** Every permission assigned through explicit role assignment
- **Permission scopes:** Each permission has a defined scope (resource, project, agent, environment)
- **Deny by default:** No permissions granted unless explicitly assigned through role model
- **Separation of duties:** Critical actions require multiple independent permissions

### Departments and Teams
- **Department structure:** Organisational groupings with responsibility assignments
- **Team structure:** Project or functional teams within departments
- **Data ownership by department:** Department-specific metrics, resource allocations, performance data
- **Cross-department data:** Requires explicit approval and audit logging

### Tasks
- **Task ownership:** Every task has an accountable owner (Division 10 task requirements)
- **Task data:** Description, scope, permissions, resource budget, priority, deadline, status, evidence, escalation path
- **Task lifecycle:** Created → Assigned → In Progress → Completed → Verified → Closed
- **Task separation:** Human tasks and agent tasks remain distinguishable and auditable

### Projects
- **Project ownership:** Explicitly assigned to owner, department, or team
- **Project data:** Scope, milestones, deliverables, participants, status, financial records
- **Client projects:** Separate from internal projects with explicit boundary enforcement
- **Project inheritance:** Data ownership follows organisational structure

### Clients
- **Client identity:** Separate external principals (never internal company workers)
- **Client data:** Project-specific data, communication records, quotation/contract history, invoice records
- **Client data segregation:** Strictly separated from internal company records (Division 5, Division 8)
- **Client data retention:** Defined retention schedule with export and deletion procedures

### Approvals
- **Approval records:** Every approval tracked with identity, rationale, timestamp, and conditions
- **Approval data ownership:** Traced to the approving identity (owner or delegated authority)
- **Approval lineage:** Linked to the requirements, decisions, or actions being approved
- **Approval audit:** All approvals are auditable and tamper-evident

### Workflows
- **Workflow data:** Definition, instance records, step completions, approvals at each step, final outcome
- **Workflow ownership:** Traced to the creator/initiator with audit trail
- **Workflow separation:** Internal workflows vs client workflows strictly separated

### Credentials Metadata
- **Credentials registry:** All credentials registered with metadata (type, rotation schedule, last rotation, next rotation, owner)
- **Credential ownership:** Traced to the identity that manages/rotates the credential
- **Credential rotation logs:** Immutable logs of all rotation events
- **Credential access audit:** All credential access attempts logged

### Deployments
- **Deployment records:** Every deployment tracked with identity, version, environment, timestamp, rollback information
- **Deployment ownership:** Traced to the deploying identity (human or agent with proper approval)
- **Deployment audit:** All deployments logged with full context for rollback and verification
- **Deployment rollback:** Auditable procedure with traceability to original deployment

### Documents
- **Document ownership:** Traced to creator with version history
- **Document classification:** Sensitivity classification with access controls
- **Document retention:** Defined retention schedule with deletion procedures
- **Document export:** Controlled export with audit logging

### Financial Records
- **Financial data ownership:** Traced to identity responsible for recording/approving
- **Financial classification:** Revenue, expense, invoice, payment, salary, tax categories
- **Financial retention:** Legal and regulatory retention schedules
- **Financial audit:** All financial transactions auditable with immutable records

### Knowledge Records
- **Knowledge ownership:** Traced to creator/organiser with categorisation
- **Knowledge classification:** Internal, confidential, restricted, external categories
- **Knowledge sharing:** Controlled with access logging
- **Knowledge retention:** Defined retention with periodic review

### Operational Telemetry
- **Telemetry data:** System performance, operational metrics, health indicators
- **Telemetry ownership:** System-wide with departmental breakdowns
- **Telemetry retention:** Defined retention with privacy considerations
- **Telemetry access:** Role-based access with masking of sensitive data

## Data Classification

### Sensitive Data Categories
1. **Employee/Worker PII:** Names, contact information, employment records, performance data
2. **Agent Identities and Capabilities:** Registered agent IDs, skill sets, execution histories
3. **Financial Data:** Revenue, expenses, invoices, payments, salaries, financial projections
4. **Client Data:** Project details, communication records, contract terms, payment information
5. **Infrastructure Credentials:** API keys, secrets, certificates, connection strings
6. **Security Secrets:** Encryption keys, authentication tokens, security policy details
7. **Internal Operations Data:** Operational metrics, process details, workforce schedules
8. **Governance Records:** Policy documents, approval records, compliance evidence, risk registers
9. **Agent Conversations and Executions:** Full conversation logs, task execution histories
10. **Source Code and Repositories:** Private code, intellectual property, development history

### Data Classification Levels
- **Public:** Available to all authorised identities; no restriction
- **Internal:** Available to authorised workers and agents with appropriate role; limited sharing
- **Confidential:** Restricted to specified roles/identities; explicit approval required for sharing
- **Restricted:** Limited to owner and explicitly authorised identities; legal/regulatory handling required
- **Highly Restricted:** Owner-only access; unauthorised access is a security incident

## Data Ownership, Retention, Deletion, Export, Lineage and Provenance

### Owner Identity for Data
Every data entity must have a known owner identity. The owner identity is one of:
- The company owner
- An authorised human worker (with explicit delegation)
- A registered AI agent (with accountable owner)

### Retention Requirements
- **Personal data:** Retained per employment/agent contract and legal requirement; minimum 3 years after departure
- **Financial records:** Retained per tax law requirements (minimum 7 years in most jurisdictions)
- **Audit records:** Retained minimum 7 years or per regulatory requirement
- **Operational telemetry:** Retained 12 months minimum; 3 years for trend analysis
- **Knowledge records:** Retained indefinitely unless explicitly deleted; version history maintained
- **Deployment records:** Retained indefinitely with rollback capability
- **Approval records:** Retained minimum 7 years or per regulatory requirement

### Deletion Procedures
- **No automatic deletion:** No data entity may be deleted without explicit owner or delegated approval
- **Delete request workflow:** Formal request → owner/delegated approval → execution → verification → audit logging
- **Secure deletion:** Cryptographic deletion for sensitive data; retention metadata preserved for audit
- **Deletion audit:** All deletions logged with identity, rationale, and verification

### Export Procedures
- **Controlled export:** Data export requires explicit approval based on data classification
- **Export audit:** All exports logged with identity, data scope, destination, and purpose
- **Data minimisation:** Only export data necessary for approved purpose
- **Client data export:** Clients may export their project data with identity verification

### Lineage and Provenance
- **Lineage tracking:** Every data entity must trace provenance from origin to current state
- **Provenance metadata:** Must include source, transformations, ownership changes, timestamp
- **Lineage querying:** System must support querying data lineage for any entity
- **Impact analysis:** Lineage changes must trigger impact assessment before implementation

### Internal vs Client Data Separation
- **Internal company records:** Complete separation from client data at all levels
- **Client data modelled as external:** Clients are external principals, never internal workers
- **Data partitioning:** Database/schemas or logical separation between internal and client data
- **Access partitioning:** Different identity systems and permission models for internal vs client data

## Future Considerations

### Database Provider Evaluation
- Must evaluate and document database provider before implementation
- Must free-tier limitations and quotas documented
- Must support data classification and retention requirements
- Must support lineage and provenance tracking
- Must support encryption at rest and in transit

### Production Schema Decision
- Do not invent a final database provider or production schema without evaluation
- Schema must align with data classification and ownership model
- Schema must support separation of internal and client data
- Schema must support audit and provenance requirements

---
*Data and data architecture overview established for Phase 001*