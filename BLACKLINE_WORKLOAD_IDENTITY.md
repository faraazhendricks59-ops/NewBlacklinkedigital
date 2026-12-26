# BLACKLINE WORKLOAD IDENTITY SPECIFICATION

## 1. Purpose

This document defines credential handling for internal services in Blackline Digital's Secret Management Platform.

Specification definition only; no workload identity service is claimed as implemented unless separately verified.

## 2. Workload identity fields

| Field | Description |
|-------|-------------|
| Service identity | Unique service identity |
| Workload identity | Workload identity |
| Short-lived credentials | Short-lived credentials are used |
| Mutual TLS | Mutual TLS is used where appropriate |
| Signed service requests | Signed service requests are used |
| Token exchange | Token exchange is supported |
| Service credential rotation | Service credential rotation is supported |

## 3. Workload rules

| Rule | Description |
|------|-------------|
| No permanent shared credentials | Permanent shared credentials are avoided wherever practical |
| Service-to-service authentication | Service-to-service authentication is supported |
| Workload identity | Each workload has a unique identity |
| Rotation | Workload credentials are rotated |

## 4. Trust between services

| Pair | Description |
|------|-------------|
| Cloudflare Workers | Cloudflare Workers identity |
| Vercel runtime services | Vercel runtime service identity |
| Database connections | Database connection identity |
| Integration adapters | Integration adapter identity |
| Isolated execution environments | Isolated execution environment identity |
| Internal orchestration services | Internal orchestration service identity |

## 5. Coordination

| Requirement | Description |
|-------------|-------------|
| Phase 002 service registry | Integrate with Phase 002 service registry |
| Phase 004 identity architecture | Integrate with Phase 004 identity architecture |

## 6. What is NOT done in this phase

- No workload identity service is deployed
- No workload credentials are created

---
*Workload Identity established for Phase 008*