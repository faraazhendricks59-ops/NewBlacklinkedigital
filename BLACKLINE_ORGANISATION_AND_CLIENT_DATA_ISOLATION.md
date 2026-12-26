# BLACKLINE ORGANISATION AND CLIENT DATA ISOLATION

## 1. Purpose

This document defines strict data boundaries for Blackline Digital. Blackline is one private company-owned organisation. Its internal records are not available to external clients, and client records are separated by explicit ownership and access scope.

Data isolation definition only; no server-side enforcement is claimed as implemented.

## 2. Data classification by ownership

| Category | Description | Examples | Classification |
|----------|-------------|----------|----------------|
| Internal company data | Company-owned operational records | Organisation, departments, policies, workforce | Internal |
| Workforce data | Worker records, assignments, performance | Worker records, roles, availability | Confidential |
| Agent data | Agent identities, capabilities, execution records | Agent profiles, budgets | Confidential |
| Client-owned data | Data belonging to a specific client | Client records, projects, deliverables | Confidential |
| Shared project data | Project data involving client + company | Project records, milestones, tasks | Internal / Confidential |
| Publicly approved data | Information approved for public release | Public service catalogue | Public |
| Restricted operational data | Sensitive operational information | Audit logs, security incidents | Restricted |
| Confidential financial data | Invoices, payments, revenue, budgets | Financial records | Restricted / Highly restricted |
| Security-sensitive data | Credentials, keys, identity secrets | Secrets (Division 09 boundary) | Highly restricted |

## 3. Isolation rules

### Rule 1: One organisation
Blackline is a single private company-owned organisation. The platform is not designed as unrestricted multi-tenant SaaS. Internal company records are not available to external clients.

### Rule 2: Client isolation
Client records must be separated by explicit ownership and access scope. One client must not be able to query another client's records through shared identifiers or predictable record references.

### Rule 3: No implicit tenant_id isolation
Do not make the system multi-tenant merely by adding an unrestricted `tenant_id` to every table. Use explicit ownership and relationship modelling.

### Rule 4: Server-side enforcement
Database queries must not depend on frontend filtering to provide isolation. Isolation is enforced server-side through the central identity and policy architecture (Divisions 04 and 05).

### Rule 5: Explicit access scopes
- Internal company data: accessible to operator and authorised workers only.
- Client-owned data: accessible to the owning client and authorised company workers only.
- Cross-client access: prohibited.
- Agent data: accessible to the Agent OS and authorised workers only.
- Financial data: accessible to authorised finance roles only.

## 4. Access model

| Principal | Can access | Cannot access |
|-----------|-----------|---------------|
| Company operator | All internal data | — |
| Authorised worker | Internal data per role; client data for assigned projects | Other workers' confidential records; unrelated client data |
| AI agent | Data within its assigned scope and budget | Unrestricted internal data; other clients' data |
| External client | Own client-owned data only | Internal company records; other clients' data; agent conversations; secrets; source code; infrastructure controls |

## 5. Implementation mechanisms

Where appropriate:
- Database constraints (row-level security policies where supported).
- Scoped repository methods (every query filtered by authorised scope).
- Explicit ownership columns with validated foreign key references.
- Policy engine evaluation at the service layer (Divisions 04 and 05).

## 6. Testing

Test:
- Cross-client access attempts are rejected.
- Internal-versus-external access boundaries are enforced.
- Unauthorised services cannot access protected data.
- Restricted financial data remains protected.

## 7. What is NOT done in this phase

- No server-side enforcement code is deployed.
- No row-level security is activated on a provider.
- No client data is loaded.

---
*Organisation and Client Data Isolation established for Phase 003*