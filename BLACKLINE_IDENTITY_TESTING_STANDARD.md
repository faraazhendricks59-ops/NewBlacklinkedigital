# BLACKLINE IDENTITY TESTING STANDARD

## 1. Purpose

This document defines automated tests for Blackline Digital's identity and access management.

Testing standard definition only; no tests are claimed as executed.

## 2. Authentication tests

| Test | Description |
|------|-------------|
| Valid authentication | Correct credentials succeed |
| Invalid credentials | Incorrect credentials rejected |
| Expired credentials | Expired credentials rejected |
| Account lockout | Repeated failures trigger lockout |
| Rate limiting | Authentication attempts are rate limited |
| Password recovery | Recovery workflow works |
| Verification workflows | Email/identity verification works |

## 3. Session tests

| Test | Description |
|------|-------------|
| Session creation | Session created after authentication |
| Session expiration | Sessions expire after lifetime |
| Session revocation | Sessions can be revoked |
| Session refresh | Sessions can be refreshed |
| Concurrent session policy | Concurrent sessions limited |
| Revoked identity access | Revoked identity cannot use sessions |

## 4. Authorisation tests

| Test | Description |
|------|-------------|
| Valid permissions | Authorised actions succeed |
| Missing permissions | Unauthorised actions rejected |
| Scope restrictions | Scope limits enforced |
| Resource ownership | Owners can access own resources |
| Deny-by-default | No permission unless granted |
| Privilege escalation attempts | Escalation rejected |

## 5. Workforce tests

| Test | Description |
|------|-------------|
| Invitation lifecycle | Invitation created, accepted, expired |
| Onboarding | Onboarding workflow completes |
| Role assignment | Roles assigned correctly |
| Suspension | Suspended workers lose access |
| Offboarding | Offboarding completes, sessions revoked |
| Historical preservation | Historical records preserved after offboarding |

## 6. Agent and service tests

| Test | Description |
|------|-------------|
| Agent identity separation | Agents distinct from humans |
| Service identity validation | Service identities validated |
| Integration scope enforcement | Integration scopes enforced |
| Credential revocation | Revoked credentials rejected |
| Delegation limits | Delegation cannot exceed issuer authority |

## 7. Security tests

| Test | Description |
|------|-------------|
| Cross-client access attempts | Cross-client access rejected |
| Token leakage | Tokens not exposed in logs/URLs |
| Account enumeration | Generic error messages |
| Session fixation | Session regenerated on auth |
| Replay attempts | Replayed tokens rejected |
| Recovery abuse | Recovery codes single-use |
| Unauthorised administrative actions | Non-admin cannot perform admin actions |

## 8. Rules

- Test negative cases extensively
- A service must not access another service's protected operations without authority
- A disabled capability must remain disabled when called directly
- Do not mark unimplemented functionality as tested

## 9. What is NOT done in this phase

- No tests are executed against a runtime
- No authentication service is tested in production

---
*Identity Testing Standard established for Phase 004*