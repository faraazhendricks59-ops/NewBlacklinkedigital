# BLACKLINE VERCEL DEPLOYMENT THREAT MODEL

## 1. Purpose

This document creates a deployment threat model for Blackline Digital's Vercel application hosting infrastructure.

Threat model documentation only; no security certification or compliance is claimed.

## 2. Threats

| Threat | Attack surface | Impact | Preventive controls | Detection controls | Recovery controls | Residual risk |
|--------|---------------|--------|---------------------|-------------------|-------------------|---------------|
| Malicious source changes | Source code repository | Unauthorised code execution | Branch protection, code review | Change monitoring | Rollback | High |
| Compromised dependencies | Dependencies | Unauthorised code execution | Dependency scanning | Vulnerability monitoring | Rollback | High |
| Build script abuse | Build scripts | Unauthorised execution | Build script review | Build monitoring | Rollback | High |
| Secret exfiltration | Build environment | Credential exposure | Secret references, no plaintext | Secret access monitoring | Credential rotation | Critical |
| Untrusted preview access | Preview deployments | Information exposure | Preview access controls | Preview access monitoring | Preview revocation | Medium |
| Webhook spoofing | Webhook endpoints | Unauthorised deployment | Webhook signature verification | Webhook anomaly detection | Webhook revocation | Medium |
| Deployment impersonation | Deployment process | Unauthorised deployment | Identity verification | Deployment monitoring | Rollback | High |
| Environment misconfiguration | Environment configuration | Information exposure | Configuration validation | Configuration drift detection | Rollback | Medium |
| Production promotion abuse | Production deployment | Unauthorised production changes | Approval gates, authorisation | Deployment monitoring | Rollback | Critical |
| Supply-chain compromise | Supply chain | Malicious code execution | Dependency scanning, SBOM | Supply-chain monitoring | Rollback | High |
| Origin bypass | Origin access | Information exposure | Origin protection, edge proxying | Origin access monitoring | Origin isolation | High |
| Insecure rollback | Rollback process | Service disruption | Rollback authorisation, rollback testing | Rollback monitoring | Recovery | Medium |

## 3. Mitigations

| Mitigation | Description |
|------------|-------------|
| Branch protection | Branch protection is enabled |
| Code review | Code review is required |
| Dependency scanning | Dependencies are scanned |
| Secret references | Secrets are referenced, not stored as plaintext |
| Webhook signature verification | Webhook signatures are verified |
| Approval gates | Approval gates are enforced |
| Rollback testing | Rollback is tested |
| Origin protection | Origin is protected |

## 4. Verification requirements

| Verification | Description |
|--------------|-------------|
| Build verification | Builds are verified |
| Deployment verification | Deployments are verified |
| Security check verification | Security checks are verified |
| Approval verification | Approvals are verified |
| Rollback verification | Rollbacks are verified |

## 5. Integration with Phase 005

| Requirement | Description |
|-------------|-------------|
| Security controls | Integrate with Phase 005 security controls |
| Division 15 | Integrate with Division 15's software supply-chain architecture |

## 6. What is NOT done in this phase

- No threat modeling tool is deployed.
- No security controls are activated.

---
*Deployment Threat Model established for Phase 007*