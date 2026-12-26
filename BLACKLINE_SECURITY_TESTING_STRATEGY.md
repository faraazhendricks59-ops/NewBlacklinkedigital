# BLACKLINE SECURITY TESTING STRATEGY

## 1. Purpose

This document defines the security testing strategy for Blackline Digital.

Testing strategy definition only; no security tests are claimed as executed.

## 2. Test categories

| Category | Description |
|----------|-------------|
| Deny-by-default | Verify deny-by-default behaviour |
| Unauthenticated access rejection | Verify unauthenticated access rejected |
| Unauthorised resource access rejection | Verify unauthorised resource access rejected |
| Cross-client data isolation | Verify cross-client isolation |
| Internal versus external principal separation | Verify principal separation |
| Agent permission restrictions | Verify agent permission restrictions |
| Approval-required operation handling | Verify approval handling |
| Malformed policy input rejection | Verify malformed inputs rejected |
| Sensitive data redaction | Verify sensitive data redacted |
| Secure error handling | Verify secure error handling |
| Input validation | Verify input validation |
| Request-size restrictions | Verify request size limits |
| Rate-limit policy behaviour | Verify rate-limit behaviour |
| File validation contracts | Verify file validation |
| Security event generation | Verify security events generated |
| Audit integrity expectations | Verify audit integrity |
| Cryptographic configuration validation | Verify cryptographic configuration |
| Security configuration failure handling | Verify failure handling |

## 3. Test rules

- Include negative tests and adversarial cases
- Use isolated test data
- Never run destructive tests against production resources
- Do not claim a security property is verified unless an actual test or reliable inspection demonstrates it

## 4. What is NOT done in this phase

- No security tests are executed against a runtime
- No production resources are tested

---
*Security Testing Strategy established for Phase 005*