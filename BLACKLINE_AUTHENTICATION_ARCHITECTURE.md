# BLACKLINE AUTHENTICATION ARCHITECTURE

## 1. Purpose

This document defines the authentication framework for Blackline Digital — how principals prove their identity.

Authentication architecture definition only; no authentication service is claimed as implemented.

## 2. Authentication principles

- Use established, maintained authentication and cryptographic standards
- Do not invent cryptographic algorithms or create custom password hashing
- Passwords are hashed using an appropriate modern password-hashing algorithm with secure parameters
- Never store plaintext passwords or reusable plaintext authentication secrets
- Authentication tokens are securely generated, validated, expired and revoked
- Authentication is separate from authorisation (proving identity ≠ granting access)
- Default deny: unauthenticated requests are rejected

## 3. Supported authentication methods (planned)

| Method | Status | Notes |
|--------|--------|-------|
| Email and password | Planned | Passwords hashed with modern algorithm |
| Email verification | Planned | Verification before full activation |
| Password recovery | Planned | Secure, time-limited, one-time |
| Google authentication | Planned | Provider adapter; not activated |
| Microsoft authentication | Planned | Provider adapter; not activated |
| Phone-based verification | Planned | Where appropriate |
| Passkeys and WebAuthn | Planned | Future MFA method |
| Multi-factor authentication | Planned | Additional assurance layer |
| Enterprise identity providers | Planned | Future SAML/OIDC integration |

## 4. Provider adapters

- Authentication providers are accessed through replaceable provider adapters
- No platform coupling to a single vendor
- Provider selection and activation require explicit owner authorisation
- Do not activate external authentication providers using invented credentials
- Trusted callback and redirect rules are documented per provider

## 5. Authentication flow

1. Principal presents credentials (password, token, passkey, provider assertion)
2. Authentication service validates credentials against stored identity
3. On success, creates authenticated session and issues session token
4. On failure, records failed attempt and applies rate limiting / lockout policy
5. Session is bound to device, client metadata and authentication strength

## 6. Security rules

- Passwords are never stored in plaintext
- Authentication tokens are not stored in plaintext where avoidable
- Failed authentication attempts are rate limited
- Account enumeration is prevented (generic error messages)
- Authentication events are audited (without recording credentials)

## 7. What is NOT done in this phase

- No authentication service is deployed
- No external provider is activated
- No credentials are created or stored
- No MFA or passkeys are reported as active when incomplete

---
*Authentication Architecture established for Phase 004*