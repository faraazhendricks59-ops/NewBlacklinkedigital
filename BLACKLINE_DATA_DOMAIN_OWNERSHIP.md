# BLACKLINE DATA DOMAIN OWNERSHIP

## 1. Purpose

This document defines the canonical data domains required by the complete Blackline operating system and assigns authoritative ownership to a division for each data domain. It prevents multiple divisions from owning the same authoritative data and establishes explicit access boundaries.

Data ownership definition only; no database is provisioned.

## 2. Data domain catalogue

| Domain | Description | Owning division | Classification | Authoritative data |
|--------|-------------|-----------------|----------------|-------------------|
| Organisation and company structure | Organisation, company profile, departments, teams, policies | Division 01 / 16 | Internal | Company structure, departments, policies |
| Human workforce | Worker records, profiles, status, assignments | Division 04 | Confidential | Worker identity, roles, employment status |
| AI workforce | Agent identities, profiles, capabilities, budgets | Division 10 | Confidential | Agent registration, execution references |
| Clients and relationships | Client organisations, contacts, enquiries, agreements | Division 17 | Confidential | Client records, relationships |
| Projects and service delivery | Projects, milestones, tasks, deliverables, approvals | Division 17 | Internal | Project records, deliverables |
| Commercial and financial | Catalogue, quotes, invoices, payments, budgets | Division 18 | Restricted / Highly restricted | Financial records, invoices |
| Platform and infrastructure | Service registry, configuration, capabilities, workflows | Division 02 | Internal | Platform coordination data |
| Security and governance | Audit events, incidents, risk, approvals, policies | Division 05 / 21 | Confidential / Restricted | Security and governance records |
| Knowledge and intelligence | Documents, entities, relationships, research | Division 19 | Internal / Confidential | Knowledge documents |

## 3. Domain details

### A. Organisation and company structure
- Organisation, company profile, departments, teams, organisational relationships, operating modes, company-wide policies.
- Blackline is one private company-owned organisation. The platform is not designed as unrestricted multi-tenant SaaS.
- Owning division: Division 01 (governance) with Division 16 (operations).

### B. Human workforce
- Worker records, profiles, employment status, department assignments, role assignments, responsibilities, availability, work assignments, supervisor relationships, onboarding, offboarding.
- Identity and permission ownership belongs to Division 04. This domain defines references and data contracts; it does not duplicate Division 04's authoritative identity records.

### C. AI workforce
- Agent identities, profiles, versions, specialisations, assignments, capabilities, lifecycle, execution references, usage records, budgets, approval references, health observations.
- The Agent OS (Division 10) owns its operational logic. This domain defines data contracts required by the data architecture.
- Agent secrets and sensitive execution credentials are never stored as ordinary database fields (see Division 09 secrets boundary).

### D. Clients and relationships
- Client organisations, client contacts, external identity references, client relationships, enquiries, opportunities, agreements, client workspace references, communication records, client service history.
- Clients remain external principals with restricted access.
- One client cannot query another client's records through shared identifiers or predictable record references.

### E. Projects and service delivery
- Projects, project types, project status, milestones, tasks, assignments, deliverables, approvals, comments, activity records, support requests, project relationships, client references.

### F. Commercial and financial data
- Service catalogue entries, products and packages, pricing versions, quotes, orders, agreements, invoices, payment records, refund records, expenses, revenue records, budgets, financial reporting references.
- Financial records preserve transaction history and support reconciliation.
- Historical financial values are not overwritten when pricing or account information changes.
- Payment activation remains disabled until explicitly authorised (ADR-007).

### G. Platform and infrastructure data
- Service references, service configurations, environment references, capability definitions, workflow references, event references, platform operation records, infrastructure resource references.
- Coordinates with Division 02. Does not duplicate the authoritative platform registry.

### H. Security and governance data
- Audit event references, security incidents, risk records, approval records, policy references, access-review records, data classification records, retention policies, governance decisions.
- Coordinates authoritative security and policy data ownership with Divisions 04, 05, and 21.

### I. Knowledge and intelligence data
- Knowledge documents, knowledge entities, relationships, source references, research records, data lineage, intelligence outputs, predictions, recommendation records, evidence references, search indexing metadata.
- Knowledge and intelligence records retain source provenance and distinguish verified information from generated conclusions.

## 4. Ownership rules

1. Exactly one division owns each authoritative data domain.
2. Other divisions reference owned data by logical identifier through defined contracts.
3. No division creates a competing authoritative copy of another division's data.
4. Cross-division access follows documented approval procedures (Division 01/21 governance).

## 5. What is NOT done in this phase

- No database tables are created.
- No data is migrated or loaded.
- No provider is selected (UDR-001 unresolved).

---
*Data Domain Ownership established for Phase 003*