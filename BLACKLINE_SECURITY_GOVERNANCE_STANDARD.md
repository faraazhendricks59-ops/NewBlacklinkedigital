# BLACKLINE SECURITY GOVERNANCE STANDARD

## 1. Purpose

This standard defines the security rules and controls that apply across every Blackline Digital division. Security is a core architectural requirement, not an afterthought. No agent, worker, integration, or service may bypass the central authority model.

## 2. Security Principles

- **Security by design**: controls are core requirements, not afterthoughts.
- **Defense in depth**: multiple layers of security controls.
- **Default deny**: no access unless explicitly granted.
- **Least privilege**: principals receive only the permissions needed for their role.
- **Server-side enforcement**: all authorisation decisions enforced on the server.
- **Auditability**: all security-relevant events logged and retained.

## 3. Principal Types

| Type | Description |
|------|-------------|
| Owner | Company operator; holds ultimate authority |
| Authorised human worker | Explicitly invited and authorised by the operator |
| External client | External principal with narrowly scoped access to own client-facing resources |
| AI agent | Registered identity operating under defined policies, scopes, permissions, budgets |
| Service identity | Backend service identity for service-to-service communication |
| Integration identity | Third-party integration identity with scoped access |

## 4. Authentication

- Multi-factor authentication supported for human workers.
- Session-based authentication with device trust scoring.
- Service-to-service authentication via service tokens.
- No shared credentials.
- Passwords hashed with bcrypt/argon2.
- Offline workers remain authorised; authorisation is not session-dependent.

## 5. Authorisation

- Role-based access control (RBAC) for human workers.
- Resource-based permissions (ABAC) for fine-grained access.
- Permission checked at every service boundary.
- Policy model considers: principal identity, type, role, permission, resource, resource ownership, project, environment, action, risk level, session/device trust, time restrictions, budget, required approvals, delegated authority.
- Deny-by-default authorisation.

## 6. Secrets Management

- Secrets stored in dedicated secrets service (Division 09).
- Secrets injected at runtime, never in source code, logs, or commits.
- Secret rotation automated where possible.
- Secret access audit logged with principal and timestamp.
- Multi-environment secret isolation.
- No secrets committed to source control.

## 7. Encryption

- TLS 1.2+ for all data in transit.
- Encryption at rest for sensitive data (Confidential/Restricted).
- Keys managed through secrets service.
- Key rotation on defined schedule.

## 8. Rate Limiting and Abuse Prevention

- Rate limiting at edge (Division 06) and API (Division 08) layers.
- Per-client and per-endpoint rate limits.
- Abuse detection and automatic blocking.
- Rate limit headers in responses.

## 9. Audit Trails

- Comprehensive audit logging for all security-relevant events.
- Audit logs append-only and tamper-evident.
- Sensitive data redacted from logs.
- Audit log access restricted.
- Audit logs retained per compliance requirements.

## 10. Input Validation

- Parameterised queries only; no string concatenation.
- All inputs validated against schema.
- Request size limits enforced.
- Output encoding to prevent injection.

## 11. Dependency Security

- Regular dependency vulnerability scanning.
- Unused dependencies removed.
- Supply chain verification for build artifacts.
- License compliance checked for all dependencies.

## 12. Incident Response

- Incident detection, classification, and coordinated response.
- Escalation matrix for severity levels.
- Post-incident reviews retained.
- Emergency controls (kill switches, circuit breakers) for rapid containment.

## 13. Authority Model Enforcement

- No agent, worker, integration, or service may bypass the central authority model.
- Agent reasoning and execution authority are separate concepts.
- Agents operate only within assigned responsibilities, permissions, budgets, and approval requirements.
- Emergency controls require operator or designated approver authorisation.

## 14. Governance

- Division 05 owns security architecture and policy.
- Division 09 owns secrets and credentials.
- Division 04 owns identity and access management.
- Security changes require Division 05 approval and an ADR for significant changes.

---
*Security Governance Standard established for Phase 001*