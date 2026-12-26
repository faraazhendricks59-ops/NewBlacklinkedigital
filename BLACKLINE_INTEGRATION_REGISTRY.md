# BLACKLINE INTEGRATION REGISTRY

## 1. Purpose

This document defines the integration registry for Blackline Digital's Universal Integration Platform.

Registry specification definition only; no integration registry is claimed as implemented unless separately verified.

## 2. Integration registry

An integration instance represents a configured connection between Blackline and a provider.

## 3. Integration instance fields

| Field | Description |
|-------|-------------|
| Integration ID | Unique integration identifier |
| Provider ID | Provider identifier |
| Environment | Environment |
| Connection identity | Connection identity |
| Configuration reference | Configuration reference |
| Granted capability set | Granted capability set |
| Granted permission scope | Granted permission scope |
| Approval reference | Approval reference |
| Connection status | Connection status |
| Health status | Health status |
| Last successful operation | Last successful operation |
| Last failed operation | Last failed operation |
| Usage metadata | Usage metadata |
| Audit metadata | Audit metadata |
| Creation timestamp | Creation timestamp |
| Update timestamp | Update timestamp |

## 4. Connection statuses

| Status | Description |
|--------|-------------|
| Discovered | Integration instance discovered |
| Pending | Integration instance pending configuration |
| Configured | Integration instance configured |
| Connected | Integration instance connected |
| Active | Integration instance active |
| Restricted | Integration instance restricted |
| Suspended | Integration instance suspended |
| Degraded | Integration instance degraded |
| Disconnected | Integration instance disconnected |
| Deprecated | Integration instance deprecated |
| Retired | Integration instance retired |

## 5. Rules

- Provider definitions are separate from connection configurations
- Multiple instances of the same provider are supported
- Cross-environment access is prevented by default
- Each integration instance has its own permission scope

## 6. What is NOT done in this phase

- No integration registry is deployed
- No integration instances are created
- No provider connections are established

---
*Integration Registry established for Phase 008*