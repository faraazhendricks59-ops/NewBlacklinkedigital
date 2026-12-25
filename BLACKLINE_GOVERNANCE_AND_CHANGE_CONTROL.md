# BLACKLINE GOVERNANCE AND CHANGE CONTROL

## 1. Purpose

This document establishes the governance framework and change control process for Blackline Digital. It defines how decisions are made, how changes are proposed, approved, implemented, and audited, and how the Evolution Engine operates within controlled boundaries. This is governance documentation only; no governance capability is claimed as implemented unless separately verified.

## 2. Governance Principles

- **Owner authority:** The company operator holds ultimate authority over all system decisions.
- **No bypass:** No agent, worker, integration, or service may bypass the central authority model.
- **Approval required:** All changes to production systems require explicit approval.
- **Audit trail:** All governance decisions and changes are recorded in an immutable audit log.
- **Controlled evolution:** The Evolution Engine operates only within approved authority and follows strict safeguards.
- **Separation of duties:** Proposal, approval, implementation, and verification are separate roles.

## 3. Governance Structure

### 3.1 Roles

| Role | Responsibility | Authority |
|------|---------------|-----------|
| Company Operator | Ultimate authority over the system | Approve all changes; define operating mode; authorise payments |
| Approver | Review and approve/reject change proposals | Approve or reject within scope |
| Implementer | Implement approved changes | Implement only approved changes |
| Verifier | Verify implementation against acceptance criteria | Verify but not approve |
| Auditor | Audit governance records and compliance | Audit but not change |

### 3.2 Decision Rights

| Decision Type | Decision Maker | Required Approval |
|--------------|---------------|-------------------|
| Operating mode change | Company Operator | Operator approval |
| New domain or service | Company Operator | Operator approval |
| Provider selection | Company Operator | Operator approval |
| Payment provider activation | Company Operator | Operator approval |
| Feature release to production | Approver | Approver approval |
| Emergency control activation | Company Operator or designated approver | Approver approval |
| Agent capability expansion | Approver | Approver approval |
| Budget increase | Company Operator | Operator approval |
| Security policy change | Company Operator | Operator approval |
| Documentation update | Implementer | No approval required |

## 4. Change Control Process

### 4.1 Change Lifecycle

Every change follows this lifecycle:

1. **Proposed** — Change identified and documented in a change proposal
2. **Reviewed** — Change reviewed by relevant stakeholders
3. **Approved/Rejected** — Approver or operator decides
4. **Scheduled** — Approved changes scheduled for implementation
5. **Implemented** — Change implemented by authorised implementer
6. **Verified** — Change verified against acceptance criteria
7. **Accepted** — Change accepted by operator or designated approver
8. **Deployed** — Change deployed (only after acceptance; not during backend programme)
9. **Monitored** — Change monitored for issues
10. **Rolled back** — If issues detected, change is rolled back

### 4.2 Change Proposal Contents

Every change proposal includes:

- Change title and description
- Business purpose and justification
- Technical scope and impact
- Affected domains and services
- Data and API implications
- Security and privacy implications
- Dependencies on other changes
- Risk assessment
- Rollback plan
- Proposed implementation timeline
- Proposed verifier
- Proposed approver

### 4.3 Approval Gates

| Gate | When | Who |
|------|------|-----|
| Design review | Before implementation | Technical reviewer |
| Security review | Before implementation for security-sensitive changes | Security reviewer |
| Approval gate | Before implementation | Approver or operator |
| Verification gate | After implementation | Verifier |
| Acceptance gate | After verification | Operator or designated approver |

### 4.4 Emergency Changes

Emergency changes follow an expedited process:

1. Emergency identified and declared
2. Emergency control activated if needed (kill switch, circuit breaker)
3. Change proposed and reviewed in parallel with emergency response
4. Expedited approval by operator or designated emergency approver
5. Change implemented
6. Post-incident review and documentation

Emergency changes must still be recorded in the audit log and reviewed post-incident.

## 5. Evolution Engine Governance

### 5.1 Evolution Engine Lifecycle

The Evolution Engine follows this controlled lifecycle:

**Observe → Research → Design → Build in Isolation → Verify → Obtain Approval → Progressively Deploy → Monitor → Roll Back if Necessary**

### 5.2 Evolution Engine Safeguards (Mandatory)

The Evolution Engine must **never**:

- Grant itself additional permissions
- Bypass approvals
- Disable security controls
- Alter audit history
- Access production secrets without authorisation
- Push unverified changes into production
- Remove recovery mechanisms
- Change permissions without authorisation

### 5.3 Evolution Engine Approval Requirements

All Evolution Engine actions require:

- Proposed improvement documented
- Isolated implementation in test environment
- Verification against acceptance criteria
- Explicit approval before progressive deployment
- Monitoring after deployment
- Rollback plan if issues detected

## 6. Audit and Evidence

### 6.1 Audit Log

All governance events are recorded:

- Change proposals and decisions
- Approvals and rejections
- Implementations and verifications
- Deployments and rollbacks
- Emergency control activations
- Evolution Engine actions

### 6.2 Evidence Requirements

- Approval decisions recorded with approver identity and timestamp
- Implementation linked to commit hash
- Verification linked to test results
- Acceptance linked to operator sign-off
- Rollback linked to incident record

## 7. Risk Management

### 7.1 Risk Categories

| Category | Examples | Mitigation |
|----------|----------|------------|
| Security | Unauthorised access, data breach | Authentication, authorisation, encryption, audit |
| Operational | Service outage, data loss | Backup, recovery, monitoring, redundancy |
| Compliance | Regulatory violation | Policy enforcement, audit evidence, review |
| Financial | Unauthorised spending | Payment disabled until authorised, budget controls |
| Technical | Data corruption, integration failure | Testing, validation, rollback |

### 7.2 Risk Assessment

- Every change includes a risk assessment
- High-risk changes require operator approval
- Risks tracked in risk register
- Risk reviews conducted regularly

## 8. Compliance

### 8.1 Compliance Requirements

- All changes documented and approved
- Audit logs retained and protected
- Access reviews conducted regularly
- Security assessments performed periodically
- Data retention and deletion policies enforced

### 8.2 No Unsupported Claims

- No claim of legal compliance, certification, or regulatory approval without proper evidence and review
- No claim of production readiness without verification
- No fabrication of compliance evidence

---
*Governance and Change Control established for Phase 000*