# BLACKLINE VERCEL CONTROL PLANE INTEGRATION CONTRACT

## 1. Purpose

This document defines how Blackline's central control plane (Division 02) governs Vercel operations.

Integration contract definition only; no integration is deployed or activated.

## 2. Control plane integration

| Element | Description |
|---------|-------------|
| Project registry | Project registry is supported |
| Deployment registry | Deployment registry is supported |
| Build status | Build status is supported |
| Environment status | Environment status is supported |
| Release approvals | Release approvals are supported |
| Deployment policy | Deployment policy is enforced |
| Deployment permissions | Deployment permissions are enforced |
| Provider capability status | Provider capability status is supported |
| Usage information | Usage information is supported |
| Health status | Health status is supported |
| Rollback requests | Rollback requests are supported |
| Emergency deployment suspension | Emergency deployment suspension is supported |

## 3. Vercel as execution provider

| Requirement | Description |
|-------------|-------------|
| Vercel as execution provider | Vercel operates as an execution provider |
| No independent authorisation | Vercel does not independently decide that a Blackline release is authorised |
| Central policy enforcement | All sensitive deployment actions pass through central policy enforcement |

## 4. What is NOT done in this phase

- No control plane integration is deployed.
- No Vercel-control plane integration is activated.

---
*Control Plane Integration Contract established for Phase 007*