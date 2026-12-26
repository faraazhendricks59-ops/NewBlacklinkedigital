# BLACKLINE IDENTITY THREAT MODEL

## 1. Purpose

This document creates a detailed identity and access threat model for Blackline Digital.

Threat model documentation only; no security certification or compliance is claimed.

## 2. Threats

| Threat | Attack surface | Impact | Preventive controls | Detection controls | Recovery controls | Residual risk |
|--------|---------------|--------|---------------------|-------------------|-------------------|---------------|
| Credential theft | Authentication | Data exposure | Password hashing, MFA, credential rotation | Failed auth monitoring | Credential revocation | Medium |
| Password spraying | Authentication | Account compromise | Rate limiting, account lockout | Auth failure patterns | Lockout, MFA reset | Medium |
| Brute-force authentication | Authentication | Account compromise | Rate limiting, CAPTCHA, lockout | Auth failure rates | Lockout | Medium |
| Account enumeration | Authentication | Information exposure | Generic error messages | Enumeration detection | N/A | Low |
| Session hijacking | Sessions | Unauthorised access | Secure tokens, short lifetimes, device binding | Anomalous session detection | Session revocation | Medium |
| Session fixation | Sessions | Unauthorised access | Session regeneration on auth | Fixation detection | Session invalidation | Low |
| Token replay | Sessions/tokens | Unauthorised access | One-time tokens, short expiry | Replay detection | Token revocation | Medium |
| MFA bypass | MFA | Unauthorised access | Server-side MFA enforcement, recovery code hashes | MFA failure monitoring | MFA reset | Medium |
| Recovery abuse | Recovery | Account compromise | One-time recovery codes, secure storage | Recovery attempt monitoring | Recovery code revocation | Medium |
| Privilege escalation | Authorisation | Unauthorised actions | Server-side authorisation, least privilege, role separation | Privilege use monitoring | Role revocation | High |
| Insecure role inheritance | Roles | Over-privileged access | Role scope limits, inheritance rules | Role assignment review | Role adjustment | Medium |
| Cross-client data access | Client data | Data exposure | Server-side isolation, explicit ownership | Cross-client access detection | Access revocation | High |
| Agent impersonation | Agents | Unauthorised actions | Distinct agent identities, no impersonation | Agent behaviour monitoring | Agent revocation | High |
| Service impersonation | Services | Unauthorised access | Service identity validation, mutual auth | Service behaviour monitoring | Service revocation | High |
| Integration credential leakage | Integrations | Data exposure | Credential references (not plaintext), rotation | Credential usage monitoring | Credential rotation | High |
| Stale access after offboarding | Workforce | Unauthorised access | Central revocation, session invalidation | Offboarding completion monitoring | Access revocation | High |
| Excessive delegation | Delegations | Privilege accumulation | Delegation limits, no circular delegation | Delegation review | Delegation revocation | Medium |
| Race conditions in permission changes | Authorisation | Inconsistent state | Atomic permission changes, locking | Permission change monitoring | State reconciliation | Medium |
| Unauthorised owner impersonation | Owner | Full system compromise | Strong owner authentication, MFA, audit | Owner action monitoring | Credential revocation | Critical |
| Authentication provider compromise | External providers | Unauthorised access | Provider adapters, provider rotation, fallback | Provider anomaly detection | Provider switching | High |

## 3. Validation tests

Each threat has associated validation tests documented in BLACKLINE_IDENTITY_TESTING_STANDARD.md.

## 4. What is NOT claimed

- No security certification
- No regulatory compliance claim

---
*Identity Threat Model established for Phase 004*