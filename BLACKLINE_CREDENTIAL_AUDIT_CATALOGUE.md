# BLACKLINE CREDENTIAL AUDIT EVENT CATALOGUE

## 1. Purpose

This document creates structured audit events for Blackline Digital's Secret Management Platform.

Catalogue definition only; no audit events are claimed as implemented unless separately verified.

## 2. Audit events

| Event | Description |
|-------|-------------|
| Secret registration | Secret registration is audited |
| Credential registration | Credential registration is audited |
| Access request | Secret access request is audited |
| Access granted | Secret access grant is audited |
| Access denied | Secret access denial is audited |
| Secret retrieval | Secret retrieval is audited |
| Rotation request | Secret rotation request is audited |
| Rotation success | Secret rotation success is audited |
| Rotation failure | Secret rotation failure is audited |
| Expiration | Credential expiration is audited |
| Revocation | Credential revocation is audited |
| Provider failure | Provider failure is audited |
| Configuration change | Configuration change is audited |
| Emergency access | Emergency access is audited |
| Secret exposure detection | Secret exposure detection is audited |

## 3. Event fields

| Field | Description |
|-------|-------------|
| Event ID | Unique event identifier |
| Principal | Principal performing the action |
| Secret or credential reference | Reference to the secret or credential |
| Environment | Environment |
| Operation | Operation performed |
| Policy decision | Policy decision |
| Timestamp | Event timestamp |
| Correlation ID | Correlation identifier |
| Result | Result of the operation |
| Reason category | Reason category |

## 4. Rules

| Rule | Description |
|------|-------------|
| No secret values | Secret values are not stored in audit events |
| Audit protection | Audit history is protected against unauthorised modification |

## 5. What is NOT done in this phase

- No audit system is deployed
- No audit events are recorded

---
*Credential Audit Event Catalogue established for Phase 008*