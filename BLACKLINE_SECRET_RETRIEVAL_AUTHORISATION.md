# BLACKLINE SECRET RETRIEVAL AUTHORISATION CONTRACT

## 1. Purpose

This document defines the secret retrieval authorisation contract for Blackline Digital's Secret Management Platform.

Contract definition only; no retrieval authorisation service is claimed as implemented unless separately verified.

## 2. Authorisation evaluation fields

| Field | Description |
|-------|-------------|
| Requesting principal | Principal requesting the secret |
| Principal type | Principal type (owner, worker, agent, service, integration, infrastructure) |
| Credential identity | Identity of the credential |
| Requested secret | Secret being requested |
| Secret classification | Classification of the secret |
| Environment | Environment |
| Associated service | Service making the request |
| Purpose | Purpose of the request |
| Permission scope | Permission scope |
| Execution context | Execution context |
| Approval requirements | Approval requirements |
| Session trust | Session trust level |
| Expiration | Expiration |
| Risk score | Risk score |

## 3. Authorisation outcomes

| Outcome | Description |
|---------|-------------|
| Approved | Retrieval is authorised |
| Denied | Retrieval is denied |
| Requires approval | Approval is required before retrieval |
| Requires step-up authentication | Stronger authentication is required |

## 4. Retrieval rules

| Rule | Description |
|------|-------------|
| Explicit authorisation | Explicit authorisation is required for each retrieval |
| Short-lived access | Short-lived access is used where supported |
| No raw exposure | Secret values are not exposed to components that only need to perform a provider operation |
| Provider-side identity | Provider-side identity is used where possible |
| Credential references | Credential references are used rather than distributing raw credentials |

## 5. What is NOT done in this phase

- No retrieval authorisation service is deployed
- No secret retrievals are performed

---
*Secret Retrieval Authorisation Contract established for Phase 008*