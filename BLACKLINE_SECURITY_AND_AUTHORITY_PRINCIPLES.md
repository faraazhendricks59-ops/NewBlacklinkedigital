# BLACKLINE SECURITY AND AUTHORITY PRINCIPLES

## Security as Core Architectural Requirement

Security is a core architectural requirement, not a final development task. The system must account for the following:

### Authentication

- Operator authentication
- Human worker authentication
- Agent authentication
- Client authentication
- Multi-factor authentication where applicable
- Session management and security

### Authorisation

- Role-based permissions
- Resource-level access controls
- Policy-based access decisions
- Session and device trust
- Policy decisions considered for every protected action:
  - Identity
  - Role
  - Permission
  - Resource
  - Project
  - Environment
  - Action
  - Risk
  - Session and device trust
  - Budget
  - Approval status

### Policy Enforcement

- Every protected action must be authorised by the backend
- No agent may bypass the policy engine
- Policy decisions consider relevant factors in the order listed above
- Policy decisions must be documented and auditable
- Policy violations must be logged and escalated

### Resource-Level Access

- Access controls at the resource level
- Role-based permissions scoped to specific resources
- Permission escalation requires explicit approval
- Permission revocation procedures are documented and enforced

### Session Security

- Session management with security controls
- Device trust enforcement
- Session timeout and expiration
- Concurrent session limits
- Session termination procedures

### Network Protections

- Network segmentation
- Firewall controls
- API protection
- Rate limiting to prevent abuse
- Egress restrictions to prevent data exfiltration

### Credential and Secrets Management

- Credential isolation across systems
- Secrets rotation on defined schedules
- Protected configuration management
- Key handling procedures
- Credential access logging and auditing

### Data Security

- Data encryption in transit and at rest
- Privacy controls per data classification
- Backup protection procedures
- Incident response procedures
- Recovery procedures with verified outcomes

### Supply-Chain Security

- Vendor risk assessment
- Component provenance tracking
- Dependency scanning
- Third-party access controls

### Incident Response

- Documented incident response procedures
- escalation procedures
- Recovery procedures with verified outcomes
- Post-incident review and learning

### Audit Logging

- All protected actions logged with identity, action, timestamp and outcome
- Audit records must be tamper-evident
- Audit retention per regulatory requirements
- Audit accessibility for authorised review

## Authority Principles

### Operator Authority

- The company operator holds ultimate authority over Blackline
- The operator can change any configuration, policy or setting
- The operator can authorise or revoke any access or permission
- The operator can approve or reject any production change
- The operator can authorize or restrict agent operations

### Agent Authority Restrictions

- Agents cannot bypass the policy engine
- Agents cannot grant themselves additional permissions
- Agents cannot change their own scope or resource budget
- Agents cannot alter audit history
- Agents cannot remove recovery mechanisms
- Agents cannot push unverified production changes
- Agents cannot change workforce or client permissions without authorisation

### Workforce Authority

- The operator retains authority over workforce access
- The operator can change workforce permissions
- The operator can authorise or revoke workforce access
- The operator can authorise or restrict agent operations affecting workforce
- Workforce permissions must follow the principle of least privilege

### Client Access Authority

- The operator retains authority over client access
- The operator can change client access permissions
- The operator can authorise or restrict client access to resources
- Client access must follow the principle of least privilege
- Client identities are external principals, not internal workforce members or operators

## Security Principles Summary

- **Least privilege:** Access limited to minimum necessary
- **Defence in depth:** Multiple layers of security controls
- **Separation of duties:** No single entity controls all aspects
- **Policy enforcement:** All actions authorised by backend policy engine
- **Auditability:** All actions logged and auditable
- **Operator sovereignty:** Operator holds ultimate authority
- **Agent restrictions:** Agents operate within defined policies and scopes
- **Client separation:** Clients are external principals with restricted access

---
*Security and Authority Principles established for Phase 000*