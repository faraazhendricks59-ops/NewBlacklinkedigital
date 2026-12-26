# BLACKLINE PROVIDER REGISTRY SPECIFICATION

## 1. Purpose

This document defines the provider registry for Blackline Digital's Universal Integration Platform.

Registry specification definition only; no provider registry is claimed as implemented unless separately verified.

## 2. Provider registry

Every provider must be registered before it can be used by any integration.

## 3. Provider record fields

| Field | Description |
|-------|-------------|
| Provider ID | Unique provider identifier |
| Provider name | Human-readable provider name |
| Provider category | Provider category |
| Provider description | Provider description |
| Provider status | Provider lifecycle status |
| Integration type | Integration type |
| API base configuration reference | API base configuration reference |
| Documentation reference | Documentation reference |
| Authentication methods | Supported authentication methods |
| Supported capabilities | Supported capabilities |
| Required permissions | Required permissions |
| Rate-limit characteristics | Rate-limit characteristics |
| Cost model | Cost model |
| Data classification | Data classification |
| Webhook support | Webhook support |
| Version information | Version information |
| Health-check support | Health-check support |
| Owner division | Owner division |
| Approval requirements | Approval requirements |
| Lifecycle timestamps | Lifecycle timestamps |

## 4. Provider states

| State | Description |
|-------|-------------|
| Discovered | Provider has been discovered |
| Under evaluation | Provider is under evaluation |
| Approved | Provider has been approved |
| Configured | Provider has been configured |
| Connected | Provider is connected |
| Active | Provider is active |
| Restricted | Provider is restricted |
| Suspended | Provider is suspended |
| Degraded | Provider is degraded |
| Disconnected | Provider is disconnected |
| Deprecated | Provider is deprecated |
| Retired | Provider is retired |

## 5. Provider state transitions

| From State | To State | Authorised Actor | Required Permissions | Required Approvals |
|------------|----------|-----------------|---------------------|-------------------|
| Discovered | Under evaluation | Owner | None | None |
| Under evaluation | Approved | Owner | Security review approval | Security review |
| Approved | Configured | Owner | Configuration authorisation | Configuration authorisation |
| Configured | Connected | Owner | Connection authorisation | Connection authorisation |
| Connected | Active | Owner | Activation authorisation | Activation authorisation |
| Active | Restricted | Owner | Restriction authorisation | Restriction authorisation |
| Active | Suspended | Owner | Suspension authorisation | Suspension authorisation |
| Active | Deprecated | Owner | Deprecation authorisation | Deprecation authorisation |
| Suspended | Active | Owner | Reactivation authorisation | Reactivation authorisation |
| Suspended | Deprecated | Owner | Deprecation authorisation | Deprecation authorisation |
| Deprecated | Retired | Owner | Retirement authorisation | Retirement authorisation |
| Connected | Deprecated | Owner | Deprecation authorisation | Deprecation authorisation |
| Connected | Disconnected | Owner | Disconnection authorisation | Disconnection authorisation |

## 6. What is NOT done in this phase

- No provider registry is deployed
- No providers are registered
- No provider connections are created

---
*Provider Registry Specification established for Phase 008*