# BLACKLINE CREDENTIAL REGISTRY SCHEMA

## 1. Purpose

This document defines the credential registry schema for Blackline Digital's Universal Integration Platform.

Credential registry definition only; no credential registry is claimed as implemented unless separately verified.

## 2. Credential record

Each credential record contains:

| Field | Type | Description | Required |
|-------|------|-------------|----------|
| credential_id | UUID | Unique credential identifier | Yes |
| credential_type | String | Credential type | Yes |
| associated_provider | String | Associated provider | Yes |
| associated_integration | String | Associated integration | Yes |
| principal_identity | String | Principal identity | Yes |
| environment | String | Environment | Yes |
| permission_scope | String | Permission scope | Yes |
| expiration | Timestamp | Credential expiration | No |
| rotation_policy | String | Rotation policy | Yes |
| revocation_status | String | Revocation status | Yes |
| last_verification | Timestamp | Last verification | No |
| lifecycle_status | String | Lifecycle state | Yes |

## 3. Credential types

| Type | Description |
|------|-------------|
| API key | API key credential |
| OAuth access token | OAuth access token |
| OAuth refresh token | OAuth refresh token |
| Database credential | Database access credential |
| Cloud provider token | Cloud provider access credential |
| Private key | Cryptographic private key |
| Signing key | Cryptographic signing key |
| Encryption key | Data encryption key |
| TLS certificate | TLS certificate private key |
| Webhook signing secret | Webhook verification secret |
| Service credential | Service-to-service authentication credential |
| Session signing material | Session signing key |
| Recovery credential | Disaster recovery credential |
| AI provider credential | AI model provider credential |
| Payment provider credential | Payment provider API credential |
| Infrastructure deployment credential | Infrastructure deployment credential |

## 4. Principal types

| Type | Description |
|------|-------------|
| Owner | Company operator |
| Authorised human worker | Explicitly invited and authorised human worker |
| AI agent | Registered AI agent |
| Internal service | Backend service |
| External integration | External integration |
| Infrastructure service | Infrastructure service |

## 5. Lifecycle states

| State | Description |
|-------|-------------|
| Active | Credential is active |
| Suspended | Credential is temporarily suspended |
| Revoked | Credential is revoked |
| Expired | Credential is expired |
| Rotated | Credential has been rotated |

## 6. What is NOT done in this phase

- No credential registry is deployed
- No credentials are registered
- No credential values are stored

---
*Credential Registry Schema established for Phase 008*