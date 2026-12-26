# BLACKLINE SECRET REGISTRY SCHEMA

## 1. Purpose

This document defines the secret registry schema for Blackline Digital's Universal Integration Platform.

Schema definition only; no secret registry is claimed as implemented unless separately verified.

## 2. Secret registry record

Each secret registration record contains:

| Field | Type | Description | Required |
|-------|------|-------------|----------|
| secret_id | UUID | Unique secret identifier | Yes |
| secret_name | String | Human-readable secret name | Yes |
| secret_category | String | Secret category (API key, database credential, etc.) | Yes |
| classification | String | Security classification (Restricted, Confidential, Critical) | Yes |
| provider_or_system | String | Provider or system association | Yes |
| environment | String | Environment (development, staging, production) | Yes |
| owning_division | String | Division responsible (01-22) | Yes |
| owner_identity | String | Owner identity (principal ID) | Yes |
| storage_provider_reference | String | Reference to secure storage location | Yes |
| version_id | UUID | Version identifier | Yes |
| creation_date | Timestamp | Creation date | Yes |
| last_rotation_date | Timestamp | Last rotation date | No |
| expiration_date | Timestamp | Expiration date | No |
| last_successful_retrieval | Timestamp | Last successful retrieval | No |
| last_failed_retrieval | Timestamp | Last failed retrieval | No |
| access_policy_reference | String | Reference to access policy | Yes |
| lifecycle_status | String | Lifecycle status | Yes |
| recovery_metadata | String | Recovery metadata | No |
| audit_metadata | String | Audit metadata reference | Yes |

## 3. Registry rules

| Rule | Description |
|------|-------------|
| No secret values | Secret values are never stored in the registry |
| Reference only | Registry records reference secure storage locations |
| Unique identifier | Each secret has a unique identifier |
| Classification required | Every secret must have a classification |
| Owner required | Every secret must have an owning division and owner identity |
| Environment scoped | Every secret is environment-scoped |
| Lifecycle tracked | Every secret has a lifecycle status |

## 4. What is NOT done in this phase

- No secret registry is deployed
- No secrets are registered
- No secret values are stored

---
*Secret Registry Schema established for Phase 008*