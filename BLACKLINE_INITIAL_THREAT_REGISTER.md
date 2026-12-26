# BLACKLINE INITIAL THREAT REGISTER

## 1. Purpose

This document creates the initial threat register for Blackline Digital's security architecture.

Threat register definition only; no threat management tool is claimed as implemented.

## 2. Threat register fields

| Field | Description |
|-------|-------------|
| Threat ID | Unique identifier (SEC-THREAT-NNNN) |
| Affected asset | Asset from Section 5 of methodology |
| Threat category | STRIDE category |
| Attack preconditions | Conditions required for attack |
| Potential impact | Impact if threat materialises |
| Likelihood | Low/Medium/High/Critical |
| Severity | Low/Medium/High/Critical |
| Existing controls | Controls already in place |
| Required mitigations | Additional mitigations needed |
| Verification method | How mitigation is verified |
| Owner division | Division responsible |
| Status | Proposed/Approved/Implemented/Verified/Deferred/Rejected |
| Residual risk | Risk after mitigations |
| Review date | Next review date |

## 3. Initial threats

| ID | Asset | Category | Preconditions | Impact | Likelihood | Severity | Existing controls | Required mitigations | Verification | Owner | Status | Residual risk | Review date |
|----|-------|----------|---------------|--------|------------|----------|-------------------|---------------------|--------------|-------|--------|---------------|-------------|
| SEC-THREAT-0001 | Company owner identity | Spoofing | Attacker obtains owner credentials | Full system compromise | Medium | Critical | Strong owner auth, MFA | Owner action monitoring, credential rotation | Owner action monitoring log review | Division 05 | Proposed | High | Quarterly |
| SEC-THREAT-0002 | Authorised workforce accounts | Spoofing | Weak or reused passwords | Account compromise | High | High | Password hashing, MFA | Rate limiting, lockout, auth failure monitoring | Auth failure pattern analysis | Division 04/05 | Proposed | Medium | Quarterly |
| SEC-THREAT-0003 | External client accounts | Spoofing | Stolen client credentials | Client data exposure | Medium | High | Client identity separation | Cross-client access detection | Cross-client access monitoring | Division 05 | Proposed | Medium | Quarterly |
| SEC-THREAT-0004 | AI agent identities | Elevation of privilege | Agent granted excessive scope | Unauthorised agent actions | Medium | High | Agent scope limits | Agent behaviour monitoring, tool permission checks | Agent behaviour log review | Division 05/10 | Proposed | High | Quarterly |
| SEC-THREAT-0005 | Internal service identities | Spoofing | Stolen service credentials | Service impersonation | Medium | High | Service identity validation | Service behaviour monitoring | Service behaviour log review | Division 05/02 | Proposed | Medium | Quarterly |
| SEC-THREAT-0006 | Integration identities | Information disclosure | Integration credentials leaked | External system exposure | Medium | High | Credential references, rotation | Credential usage monitoring | Credential usage audit | Division 05/09 | Proposed | Medium | Quarterly |
| SEC-THREAT-0007 | Database and persistent records | Information disclosure | Misconfigured access controls | Data exposure | Medium | High | Encryption at rest, access controls | Data access monitoring | Access pattern analysis | Division 03/05 | Proposed | Medium | Quarterly |
| SEC-THREAT-0008 | Files and object storage | Tampering | Malicious file uploaded | Malware execution | Medium | Medium | File type limits, malware scanning | Malware scan monitoring | Scan result review | Division 05 | Proposed | Medium | Quarterly |
| SEC-THREAT-0009 | API endpoints | Denial of service | High-volume automated requests | Service unavailable | High | High | Rate limiting | Abuse detection, emergency throttling | Rate-limit violation monitoring | Division 05/08 | Proposed | High | Quarterly |
| SEC-THREAT-0010 | Internal control plane | Elevation of privilege | Compromised service identity | Control plane takeover | Low | Critical | Service-to-service auth, narrowly scoped authority | Control plane access monitoring | Control plane audit review | Division 02/05 | Proposed | Critical | Quarterly |
| SEC-THREAT-0011 | Workload execution environments | Tampering | Compromised agent | Malicious code execution | Medium | High | Isolated execution, sandboxing | Execution anomaly monitoring | Execution log review | Division 05/13 | Proposed | High | Quarterly |
| SEC-THREAT-0012 | Development spaces | Information disclosure | Dev environment misconfigured | Source code exposure | Medium | Medium | Environment isolation | Dev environment monitoring | Dev access audit | Division 05/13 | Proposed | Medium | Quarterly |
| SEC-THREAT-0013 | Financial and commercial records | Tampering | Compromised finance role | Fraudulent transactions | Low | Critical | Approval workflows, audit logging | Financial transaction monitoring | Financial audit review | Division 05/18 | Proposed | Critical | Quarterly |
| SEC-THREAT-0014 | Knowledge and documentation | Information disclosure | Overly broad access | Sensitive knowledge exposed | Medium | Medium | Knowledge access controls | Knowledge access monitoring | Knowledge access audit | Division 05/19 | Proposed | Medium | Quarterly |
| SEC-THREAT-0015 | Audit records | Tampering | Compromised audit admin | Audit integrity loss | Low | Critical | Tamper-evident logging, append-only | Audit integrity monitoring | Audit integrity check | Division 05/04 | Proposed | Critical | Quarterly |
| SEC-THREAT-0016 | Provider credentials | Information disclosure | Credentials stored insecurely | Provider system compromise | Medium | Critical | Credential references, not plaintext | Credential rotation monitoring | Credential access audit | Division 05/09 | Proposed | High | Quarterly |
| SEC-THREAT-0017 | Backups and recovery infrastructure | Information disclosure | Backup access misconfigured | Backup data exposure | Medium | High | Encrypted backups, access controls | Backup access monitoring | Backup access audit | Division 05/20 | Proposed | Medium | Quarterly |
| SEC-THREAT-0018 | Client-facing services | Denial of service | High-volume client requests | Client service unavailable | High | Medium | Rate limiting, WAF | Client rate-limit monitoring | Client access pattern review | Division 05/06 | Proposed | Medium | Quarterly |
| SEC-THREAT-0019 | AI agent execution | Misuse | Agent given untrusted content as instructions | Agent executes malicious instructions | Medium | High | Tool invocation policy, no auto-execution | Agent execution monitoring | Agent execution audit | Division 05/10 | Proposed | High | Quarterly |
| SEC-THREAT-0020 | Supply chain | Tampering | Compromised dependency | Malicious code in build | Medium | High | Dependency scanning, SBOM | Dependency scan results | Scan result review | Division 05/15 | Proposed | High | Quarterly |

## 4. Risk summary

| Severity | Count |
|----------|-------|
| Critical | 4 |
| High | 9 |
| Medium | 7 |
| Low | 0 |

## 5. What is NOT done in this phase

- No threat management tool is deployed
- No live system is threat-modelled against production

---
*Initial Threat Register established for Phase 005*