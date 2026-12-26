# BLACKLINE SERVICE AND INTEGRATION IDENTITY STANDARD

## 1. Purpose

This document defines identity support for internal services and external integrations in Blackline Digital.

Service/integration identity definition only; no service identity service is claimed as implemented.

## 2. Service identity attributes

| Field | Description |
|-------|-------------|
| service_identity_id | UUID primary key (references identity) |
| service_name | Service name |
| owning_division | Division responsible |
| credential_references | References to credentials (not plaintext) |
| approved_scopes | Approved scopes |
| environment_restrictions | Environment restrictions |
| credential_expiration | Credential expiration |
| rotation | Credential rotation schedule |
| revocation | Revocation state |
| last_activity | Last activity timestamp |
| usage_audit | Usage audit |
| lifecycle_state | Identity lifecycle state |

## 3. Integration identity attributes

| Field | Description |
|-------|-------------|
| integration_identity_id | UUID primary key (references identity) |
| integration_name | Integration name |
| provider | External provider (if applicable) |
| credential_references | References to credentials |
| approved_scopes | Approved scopes |
| environment_restrictions | Environment restrictions |
| credential_expiration | Credential expiration |
| rotation | Credential rotation schedule |
| revocation | Revocation state |
| usage_audit | Usage audit |

## 3. Rules

- Service identities must not authenticate as human users
- Integration identities must not receive unrestricted access to the complete Blackline database
- Credentials are referenced, not stored as plaintext
- Credential rotation and revocation are supported
- Coordinate with Divisions 02, 08 and 09

## 4. What is NOT done in this phase

- No service identity service is deployed
- No integration identities are created
- No credentials are issued

---
*Service and Integration Identity Standard established for Phase 004*