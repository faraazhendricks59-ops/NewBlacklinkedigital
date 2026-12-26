# BLACKLINE SECURITY AUDIT EVENT CATALOGUE

## 1. Purpose

This document defines security events and structured audit requirements for Blackline Digital.

Audit event catalogue definition only; no audit service is claimed as implemented.

## 2. Security events

| Event | Description |
|-------|-------------|
| Authentication anomalies | Unusual authentication patterns |
| Failed authorisation | Authorisation denied |
| Privilege changes | Privilege granted or revoked |
| Permission changes | Permission granted or revoked |
| Session revocation | Session revoked |
| Suspicious agent behaviour | Agent behaviour anomalies |
| Unusual data access | Unusual data access patterns |
| Export operations | Data export operations |
| File security events | File security events |
| Integration failures | Integration failures |
| Configuration changes | Security configuration changes |
| Policy changes | Security policy changes |
| Approval bypass attempts | Attempts to bypass approvals |
| Rate-limit violations | Rate limit exceeded |
| Potential credential exposure | Possible credential exposure |
| Security control failures | Security control failures |

## 3. Audit event requirements

Audit events must be:
- Attributable (traceable to principal)
- Timestamped
- Structured
- Protected against unauthorised alteration

## 4. Logging restrictions

Never log:
- Passwords
- Access tokens
- API keys
- Private keys
- Unrestricted sensitive payloads

## 5. Coordination

Coordinate with Division 20 for monitoring, alerting, incident handling and retention implementation.

## 6. What is NOT done in this phase

- No audit service is deployed
- No audit logging is activated in production

---
*Security Audit Event Catalogue established for Phase 005*