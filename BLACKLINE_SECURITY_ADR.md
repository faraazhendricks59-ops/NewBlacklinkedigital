# BLACKLINE SECURITY ARCHITECTURE DECISION RECORDS

## 1. Purpose

This document records security architecture decisions for Blackline Digital.

ADR definition only; no decisions are claimed as final without owner input.

## 2. ADR format

| Field | Description |
|-------|-------------|
| Decision ID | Unique identifier (SEC-ADR-NNN) |
| Title | Short decision title |
| Date | Decision date |
| Status | Proposed/Accepted/Superseded/Rejected |
| Context | The problem or situation |
| Decision | The decision made |
| Alternatives considered | Other options evaluated |
| Reasoning | Why this decision was made |
| Consequences | Positive and negative consequences |
| Dependencies | Other decisions or requirements |
| Owner | Decision owner |
| Phase | Planned implementation phase |

## 3. Security ADRs

### SEC-ADR-001: Central security policy model

| Field | Value |
|-------|-------|
| Decision ID | SEC-ADR-001 |
| Title | Central Security Policy Model |
| Date | Phase 005 |
| Status | Proposed |
| Context | Blackline needs a central security policy model that serves all divisions |
| Decision | A central security policy model serves all divisions; no competing security systems |
| Alternatives considered | Division-specific security models; no central model |
| Reasoning | Central model prevents conflicting security rules and ensures consistent enforcement |
| Consequences | + Consistent security; - Single point of complexity |
| Dependencies | Phase 004 identity architecture |
| Owner | Division 05 |
| Phase | 005 |

### SEC-ADR-002: Default deny authorisation

| Field | Value |
|-------|-------|
| Decision ID | SEC-ADR-002 |
| Title | Default Deny Authorisation |
| Date | Phase 005 |
| Status | Proposed |
| Context | Blackline needs a consistent authorisation default |
| Decision | Default deny: no access unless explicitly granted |
| Alternatives considered | Default allow; implicit trust |
| Reasoning | Default deny prevents accidental exposure and is the security best practice |
| Consequences | + Secure default; - More explicit permission grants needed |
| Dependencies | Phase 004 RBAC |
| Owner | Division 05 |
| Phase | 005 |

### SEC-ADR-003: No custom cryptography

| Field | Value |
|-------|-------|
| Decision ID | SEC-ADR-003 |
| Title | No Custom Cryptographic Algorithms |
| Date | Phase 005 |
| Status | Proposed |
| Context | Blackline needs secure cryptography |
| Decision | Use established, maintained cryptographic libraries; custom algorithms prohibited |
| Alternatives considered | Custom algorithms; unmaintained libraries |
| Reasoning | Custom algorithms are likely to have vulnerabilities; maintained libraries are vetted |
| Consequences | + Secure cryptography; - Dependency on library maintenance |
| Dependencies | Division 09 secrets management |
| Owner | Division 05 |
| Phase | 005 |

## 4. What is NOT done in this phase

- No ADRs are marked as final without owner input
- No security decisions are implemented in production

---
*Security Architecture Decision Records established for Phase 005*