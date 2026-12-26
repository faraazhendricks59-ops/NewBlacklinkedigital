# BLACKLINE VERCEL ARCHITECTURE DECISION RECORDS

## 1. Purpose

This document records architecture decisions for Blackline Digital's Vercel application hosting infrastructure.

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

## 3. Architecture decisions

### ADR-007-001: Vercel as application hosting provider

| Field | Value |
|-------|-------|
| Decision ID | ADR-007-001 |
| Title | Vercel as Application Hosting Provider |
| Date | Phase 007 |
| Status | Proposed |
| Context | Blackline needs application hosting infrastructure |
| Decision | Vercel is used as application hosting provider |
| Alternatives considered | Other hosting providers, self-hosted |
| Reasoning | Vercel provides application hosting, builds, previews and deployments |
| Consequences | + Managed hosting; - Vendor dependency |
| Dependencies | Phase 006 Cloudflare infrastructure |
| Owner | Division 07 |
| Phase | 007 |

### ADR-007-002: Default deny deployment

| Field | Value |
|-------|-------|
| Decision ID | ADR-007-002 |
| Title | Default Deny Deployment |
| Date | Phase 007 |
| Status | Proposed |
| Context | Blackline needs a consistent deployment default |
| Decision | Default deny: no deployment without explicit approval |
| Alternatives considered | Default allow, implicit trust |
| Reasoning | Default deny prevents accidental exposure |
| Consequences | + Secure default; - More explicit approvals needed |
| Dependencies | Phase 004 identity and access management |
| Owner | Division 07 |
| Phase | 007 |

### ADR-007-003: No custom runtime

| Field | Value |
|-------|-------|
| Decision ID | ADR-007-003 |
| Title | No Custom Runtime |
| Date | Phase 007 |
| Status | Proposed |
| Context | Blackline needs application runtime |
| Decision | Use Vercel's managed runtime |
| Alternatives considered | Custom runtime, self-hosted runtime |
| Reasoning | Managed runtime reduces operational complexity |
| Consequences | + Reduced complexity; - Vendor dependency |
| Dependencies | Division 06 Cloudflare infrastructure |
| Owner | Division 07 |
| Phase | 007 |

## 3. What is NOT done in this phase

- No ADRs are marked as final without owner input.
- No architecture decisions are implemented in production.

---
*Architecture Decision Records established for Phase 007*