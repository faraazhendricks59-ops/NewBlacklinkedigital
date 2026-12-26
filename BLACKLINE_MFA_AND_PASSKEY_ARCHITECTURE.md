# BLACKLINE MFA AND PASSKEY ARCHITECTURE

## 1. Purpose

This document defines multi-factor authentication (MFA) and passkey architecture for Blackline Digital — an additional authentication assurance layer.

MFA architecture definition only; no MFA service is claimed as implemented.

## 2. MFA principles

- MFA is an additional authentication assurance layer, not a replacement for primary authentication
- Recovery mechanisms must not become weaker than the primary authentication mechanism
- MFA secrets are protected at rest
- Recovery codes are securely generated, stored as hashes and usable only according to a controlled one-time policy
- Stronger authentication is required for sensitive administrative operations where appropriate
- MFA or passkeys are not falsely reported as active when their provider or implementation is incomplete

## 3. Supported MFA methods (planned)

| Method | Description | Status |
|--------|-------------|--------|
| TOTP | Authenticator applications using time-based one-time passwords | Planned |
| WebAuthn / passkeys | Public-key based authentication | Planned |
| Recovery codes | Securely generated one-time recovery codes | Planned |
| Future approved methods | Extensible architecture for additional methods | Planned |

## 4. MFA workflows

| Workflow | Description |
|----------|-------------|
| Enrolment | Principal enrols an MFA method |
| Verification | MFA challenge is presented and verified during authentication |
| Recovery | Principal recovers access using recovery codes |
| Removal | MFA method is removed (with appropriate authentication) |
| Revocation | MFA method is revoked (security incident) |

## 5. Security rules

- MFA enrolment requires primary authentication
- Recovery codes are stored as hashes (not plaintext)
- Recovery codes are single-use
- MFA secrets are encrypted at rest
- MFA removal requires strong authentication
- MFA status is tracked per identity and per session

## 6. Passkey / WebAuthn

- Passkeys are supported as an authentication method
- WebAuthn attestation and assertion are verified server-side
- Passkey credentials are bound to the principal identity
- Passkey management (add, remove, list) requires authentication

## 7. What is NOT done in this phase

- No MFA service is deployed
- No passkey/WebAuthn implementation is activated
- No MFA or passkeys are reported as active when incomplete

---
*MFA and Passkey Architecture established for Phase 004*