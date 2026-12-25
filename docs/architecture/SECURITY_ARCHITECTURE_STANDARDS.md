# Security Architecture Standards

## Security Principles

### Core Principles

#### 1. Least Privilege
- No entity granted more permission than required for its function
- All permissions have explicit scopes and boundaries
- No implicit or global permissions
- Regular privilege review cycles

#### 2. Deny by Default
- All actions denied unless explicitly permitted
- Every protected action must be checked against all applicable policy dimensions
- Frontend visibility is never sufficient authorisation

#### 3. Explicit Scopes
- Every permission has defined scope and boundary
- No implicit or global permissions
- Scope documented in every permission assignment

#### 4. Strong Identity
- Strong identity verification for all protected actions (Division 04)
- Operator identity verification
- Human worker identity verification
- Agent identity verification
- Client identity verification

#### 5. Separation of Duties
- Critical actions require multiple independent approvals
- No single identity can both initiate and complete sensitive actions
- Critical action separation documented and enforced

#### 6. Defence in Depth
- Multiple layers of security controls at each boundary
- No single point of failure relies on a single control
- Depth documented per boundary type

#### 7. Encrypted Sensitive Data
- All sensitive data encrypted at rest and in transit
- Encryption algorithms per industry standards (AES-256, TLS 1.3+)
- Key management per Division 09
- Key rotation on defined schedule or on compromise

#### 8. Immutable Audit Evidence
- Audit records must be tamper-evident and immutable after creation
- No component may alter or erase audit evidence (per specification §5)
- Immutable timestamps on all audit records
- Cryptographic integrity verification where applicable

#### 9. Incident Response
- Documented incident response procedures with defined roles
- Escalation procedures with clear escalation paths
- Post-incident review and learning documented
- Incident response tested per schedule

#### 10. Recovery Verification
- Recovery procedures verified after implementation
- No recovery claimed without verification
- Recovery time objectives (RTO) and recovery point objectives (RPO) documented per Division 20

## Security Standards by Domain

### Authentication Standards
- **Operator authentication:** Division 01 operator credentials with MFA
- **Human worker authentication:** Division 04 credentials with MFA where applicable
- **Agent authentication:** Division 10 agent credentials with scope enforcement
- **Client authentication:** Division 17 client credentials with scope enforcement
- **Multi-factor authentication:** Where applicable and documented

### Authorisation Standards
- **Policy-based access:** All actions authorised via policy engine (Division 02)
- **Policy dimensions:** 11 dimensions per specification §5 (identity, role, permission, resource, project, environment, action, risk, budget, approval requirement, time restriction)
- **Policy enforcement:** Server-side enforcement only — frontend visibility never sufficient
- **Policy decisions:** Documented with rationale and conditions

### Network Security Standards
- **Network segmentation:** Documented per Division 05
- **Firewall rules:** Documented per Division 06 (Cloudflare) and Division 07 (Vercel)
- **API protection:** Documented per Division 08
- **Rate limiting:** Documented per Division 05 and Division 08
- **Egress restrictions:** Documented per Division 05

### Data Security Standards
- **Encryption in transit:** TLS 1.3+ for all external connections
- **Encryption at rest:** AES-256 or equivalent where practical
- **Key management:** Division 09 key management
- **Data classification:** Per Division 3 classification schema
- **Access controls:** Per division responsibilities

### Audit Standards
- **Audit event logging:** All protected actions logged with identity, action, timestamp, outcome
- **Audit retention:** Minimum 7 years or per regulatory requirement
- **Audit accessibility:** Accessible for internal and external audits
- **Audit integrity:** Tamper-evident audit records

## Security Standards by Division

### Division 05: Security Architecture Standards
- Threat model covering all 27 threat categories
- Security principle enforcement (least privilege, deny by default, explicit scopes)
- Incident response framework with documented procedures
- Recovery verification procedures per Division 20
- Frontend security requirements (treated as first-class even though deferred)
- All 10 security principles per this standard

### Division 09: Secrets and Credentials Standards
- Secrets vaulting and rotation management per Division 09
- Credential management and rotation schedules per Division 09
- Configuration management with version control per Division 09
- Encryption at rest and in transit enforcement per Division 09
- Secrets access logging and auditing per Division 09
- Credential expiry and rotation enforcement per Division 09
- Secret scanning across repositories per Division 09
- Emergency credential recovery procedures per Division 09

### Division 05: Security Principles Enforcement
- **Least privilege:** No entity granted more permission than required
- **Deny by default:** All actions denied unless explicitly permitted
- **Explicit scopes:** Every permission has defined scope and boundary
- **Strong identity:** Strong identity verification for all protected actions
- **Separation of duties:** Critical actions require multiple independent approvals
- **Defence in depth:** Multiple layers of security controls at each boundary
- **Encrypted sensitive data:** All sensitive data encrypted at rest and in transit
- **Immutable audit evidence:** All changes logged with tamper-evident, immutable timestamps
- **Incident response:** Documented incident response procedures with defined roles and escalation
- **Recovery verification:** Recovery procedures verified after implementation

### Division 06: Cloudflare Security Standards
- **DNS security:** DNSSEC where practical, DNS response rate limiting
- **WAF rules:** Documented rule set with regular review
- **DDoS protection:** Documented protection levels and thresholds
- **Worker security:** Secure by default, sandboxed execution
- **Queue security:** Message authentication, dead-letter queues
- **Workflow security:** Documented approval workflows, error handling

### Division 07: Vercel Security Standards
- **Application hosting security:** Documented per application
- **Build security:** Documented build security practices
- **Preview security:** Preview environments isolated from production
- **Deployment security:** Verified deployments only, rollback procedures
- **Hosting configuration:** Documented per application with security implications

## Security Verification Standards

### Security Scanning
- **Static application security testing (SASS):** Regular scanning schedule
- **Dynamic application security testing (DASS):** Regular scanning schedule
- **Dependency scanning:** Regular scanning of third-party components
- **Secret scanning:** Regular scanning of code and configuration

### Penetration Testing
- **Penetration testing schedule:** Documented schedule
- **Penetration testing scope:** Defined per engagement
- **Penetration testing findings:** Documented with remediation priorities
- **Penetration testing report:** Documented with findings and recommendations

### Security Verification Checklist
- [ ] All protected actions authorised server-side
- [ ] No frontend visibility-based authorisation
- [ ] All 11 policy dimensions checked per action
- [ ] No unbounded permissions
- [ ] No implicit global permissions
- [ ] All identities verified
- [ ] All secrets managed per Division 09
- [ ] All audit records tamper-evident
- [ ] All recovery procedures tested
- [ ] All security principles enforced

## Security Violations

### Violation Detection
- **System-detected:** Technical controls flag boundary violations in real-time
- **Monitoring-detected:** Alerts from monitoring system
- **Audit-detected:** Post-incident audit discovers violations
- **Human-reported:** Humans report observed or suspected violations

### Violation Consequences
- **Warning:** First-time minor violation; documented; corrective action
- **Restriction:** Temporary or permanent restriction of operations based on violation severity
- **Suspension:** Agent/session suspension with investigation and required re-authorisation
- **Termination:** Permanent revocation of privileges (for severe or repeated violations)
- **Policy revision:** Violation insights incorporated into policy updates

### Violation Reporting
- **Any identity may report violations** via defined reporting mechanism
- **Reporter protection:** Good-faith reporters protected from retaliation
- **Investigation:** All reports investigated within defined timeframes
- **Outcome documentation:** Investigation outcomes documented and communicated

---
*Security Architecture Standards established for Phase 001*