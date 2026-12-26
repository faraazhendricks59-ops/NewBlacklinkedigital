# BLACKLINE AGENT CREDENTIAL ISOLATION

## 1. Purpose

This document defines the agent credential isolation model for Blackline Digital's Secret Management Platform.

Isolation definition only; no isolation enforcement is claimed as implemented unless separately verified.

## 2. Agent credential fields

| Field | Description |
|-------|-------------|
| Agent identity | Unique agent identity |
| Explicit provider permissions | Approved provider permissions |
| Approved capability scope | Approved capability scope |
| Environment restrictions | Environment restrictions |
| Credential references | Credential references |
| Budget constraints | Budget constraints |
| Expiration rules | Expiration rules |
| Audit records | Audit records |

## 3. Agent credential rules

| Rule | Description |
|------|-------------|
| Unique identity | Each agent has a unique identity |
| Explicit provider permissions | Agent permissions are explicitly defined per provider |
| Approved capability scope | Agent capabilities are scoped to approved capabilities |
| Environment restrictions | Agent credentials are environment-restricted |
| Credential references | Agent credentials are references, not plaintext values |
| Budget constraints | Agent credentials are bound by budget constraints |
| Expiration rules | Agent credentials expire |
| Audit records | Agent credential access is audited |

## 4. Agent prohibitions

| Rule | Description |
|------|-------------|
| No unrestricted access | Agents do not receive unrestricted access to the entire secrets registry |
| No listing | Agents cannot list all secrets |
| No exporting | Agents cannot export secret registries |
| No reading unrelated credentials | Agents cannot read unrelated credentials |
| No copying owner credentials | Agents cannot copy owner credentials |
| No persistence in memory | Agents cannot persist secrets in memory or workspace files |
| No writing to source code | Agents cannot write credentials into source code |
| No printing credentials | Agents cannot print credentials in terminal output |
| No sharing without authorisation | Agents cannot share credentials between agents without authorisation |
| Task-scoped access | Credential access is scoped to the specific approved task |

## 5. What is NOT done in this phase

- No agent credential isolation service is deployed
- No agent credentials are created

---
*Agent Credential Isolation established for Phase 008*