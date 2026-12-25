# BLACKLINE REQUIREMENTS TAXONOMY

## 1. Purpose

This document defines the classification taxonomy for all Blackline Digital requirements. Every requirement in the system is assigned exactly one category from this taxonomy. The taxonomy enables consistent filtering, reporting, traceability, and governance across the 200-phase backend programme.

## 2. Requirement Classification Taxonomy

| Code | Category | Description |
|------|----------|-------------|
| BL-REQ-BIZ | Business Requirement | A capability or outcome the business requires, independent of technical implementation. |
| BL-REQ-FUN | Functional Requirement | A specific behaviour, function, or capability the system must provide. |
| BL-REQ-NFN | Non-Functional Requirement | A quality attribute or constraint on how the system behaves (performance, reliability, usability). |
| BL-REQ-SEC | Security Requirement | A requirement that protects confidentiality, integrity, or availability of the system or its data. |
| BL-REQ-PRI | Privacy Requirement | A requirement governing the collection, use, retention, disclosure, and deletion of personal data. |
| BL-REQ-DAT | Data Requirement | A requirement concerning data structure, ownership, quality, retention, or classification. |
| BL-REQ-INF | Infrastructure Requirement | A requirement concerning compute, storage, network, edge, or execution infrastructure. |
| BL-REQ-INT | Integration Requirement | A requirement concerning interfaces, APIs, protocols, or external system connectivity. |
| BL-REQ-REL | Reliability Requirement | A requirement concerning fault tolerance, recovery, backup, or business continuity. |
| BL-REQ-OPS | Operational Requirement | A requirement concerning day-to-day operation, administration, monitoring, or support. |
| BL-REQ-GOV | Governance Requirement | A requirement concerning approval, change control, compliance, audit, or architectural governance. |
| BL-REQ-INTL | Intelligence Requirement | A requirement concerning knowledge, reasoning, prediction, or AI-driven insight. |
| BL-REQ-CMP | Compliance Requirement | A requirement arising from legal, regulatory, contractual, or policy obligations. |
| BL-REQ-PRF | Performance and Scalability Requirement | A requirement concerning response time, throughput, capacity, or scaling behaviour. |

## 3. Identifier Scheme

Every requirement uses the permanent, unique identifier format:

`BL-REQ-{DOMAIN}-{NNNN}`

- `BL` — Blackline prefix
- `REQ` — requirement marker (distinguishes from architecture decisions ADR and other artefacts)
- `{DOMAIN}` — uppercase domain code from the 22-division architecture (e.g., CORE, DATA, IAM, SEC, AGENT, CLIENT, FIN, INFRA)
- `{NNNN}` — four-digit sequential number, zero-padded (0001–9999)

Examples:
- `BL-REQ-CORE-0001` — first Core Platform requirement
- `BL-REQ-SEC-0001` — first Security requirement
- `BL-REQ-DATA-0001` — first Data requirement
- `BL-REQ-AGENT-0001` — first AI Agent requirement
- `BL-REQ-CLIENT-0001` — first Client requirement
- `BL-REQ-FIN-0001` — first Commercial/Financial requirement
- `BL-REQ-INFRA-0001` — first Infrastructure requirement

Domain codes map to the 22 divisions as defined in `BLACKLINE_22_DIVISION_OWNERSHIP_MODEL.md`. No two requirements may share the same identifier. Requirement identifiers are permanent and must never be reused, even if the requirement is rejected or deprecated.

## 4. Requirement Record Schema

Every requirement record must include the following fields:

| Field | Purpose | Mandatory |
|-------|---------|-----------|
| Requirement ID | Permanent unique identifier (`BL-REQ-{DOMAIN}-NNNN`) | Yes |
| Title | Concise requirement name | Yes |
| Description | Exact expected behaviour or capability | Yes |
| Business justification | Why the requirement matters | Yes |
| Category | One code from Section 2 taxonomy | Yes |
| Priority | Importance and urgency (P0, P1, P2) | Yes |
| Criticality | Consequence of failure (Critical, High, Medium, Low) | Yes |
| Responsible domain | Architectural owner (division number and name) | Yes |
| Dependencies | Requirement IDs that must exist or be implemented first | Yes (may be empty) |
| Planned phase | Implementation phase number (001–200) | Yes |
| Security classification | Required protection level (Public, Internal, Confidential, Restricted) | Yes |
| Data classification | Information sensitivity (Public, Internal, Confidential, Restricted) | Yes |
| Acceptance criteria | Conditions for completion | Yes |
| Verification method | How the requirement is tested | Yes |
| Evidence reference | Proof of implementation (link to test, commit, or artefact) | No (populated when Implemented/Verified) |
| Lifecycle status | Current state (see Section 5) | Yes |
| Version | Requirement revision number | Yes |
| Change history | Previous changes and reasons | Yes (appended, never rewritten) |

## 5. Requirement Domain Codes

| Domain Code | Division | Domain Name |
|-------------|----------|-------------|
| BL-REQ-CORE | 02 | Core Platform and Control Plane |
| BL-REQ-DATA | 03 | Database and Data Architecture |
| BL-REQ-IAM | 04 | Identity, Workforce and Access Management |
| BL-REQ-SEC | 05 | Security, Privacy and Trust Architecture |
| BL-REQ-INF | 06/07 | Infrastructure (Cloudflare/Vercel) |
| BL-REQ-INT | 08 | Universal Integration and API Platform |
| BL-REQ-SECR | 09 | Secrets, Credentials and Configuration Security |
| BL-REQ-AGENT | 10 | Agent OS and Workforce-Aware Orchestration |
| BL-REQ-SKILL | 11 | Custom Skills and Capability Engine |
| BL-REQ-CODER | 12 | Coding Agent Ecosystem |
| BL-REQ-DEV | 13 | Blackline Dev Spaces and Execution Infrastructure |
| BL-REQ-INTEL | 14 | Engineering Intelligence and Automatic Helper |
| BL-REQ-DELIV | 15 | Software Supply Chain and Delivery |
| BL-REQ-OPS | 16 | Internal Company Operations and Workforce Intelligence |
| BL-REQ-CLIENT | 17 | Client and Project Service Delivery |
| BL-REQ-FIN | 18 | Commercial, Financial and Marketplace Systems |
| BL-REQ-KNOW | 19 | Knowledge, Research and AI Intelligence |
| BL-REQ-OBS | 20 | Observability, Reliability and Business Continuity |
| BL-REQ-GOV | 21 | Governance, Risk and Controlled Evolution |
| BL-REQ-INTEGRATE | 22 | System Integration, Verification and Readiness |
| BL-REQ-PRG | 01 | System Requirements, Architecture and Design Governance (programme-level) |

## 6. Priority and Criticality

### Priority
- `P0` — Must have. Blocking for phase completion.
- `P1` — Should have. Required for operational readiness.
- `P2` — Could have. Desirable but not blocking.

### Criticality
- `Critical` — Failure causes system-wide outage, data loss, or security breach.
- `High` — Failure causes significant operational impact for a division or capability.
- `Medium` — Failure causes localized degradation with workaround available.
- `Low` — Failure causes minor inconvenience or cosmetic impact.

## 7. Consistency Rules

- Each requirement carries exactly one category code.
- Each requirement maps to exactly one responsible domain.
- Each requirement maps to exactly one planned phase (001–200).
- Dependencies must reference valid, existing requirement identifiers.
- No requirement may depend on itself (directly or transitively).
- No circular dependency chains are permitted.
- Requirement identifiers are unique across the entire register.

---
*Requirements Taxonomy established for Phase 001*