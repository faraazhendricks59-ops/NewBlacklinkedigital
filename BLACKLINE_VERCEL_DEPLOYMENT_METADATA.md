# BLACKLINE VERCEL DEPLOYMENT METADATA SCHEMA

## 1. Purpose

This document creates a standard deployment event model for Blackline Digital's Vercel application hosting infrastructure.

Metadata schema definition only; no deployment events are emitted.

## 2. Deployment metadata schema

| Field | Description |
|-------|-------------|
| Event ID | Unique event identifier |
| Application ID | Application identifier |
| Deployment ID | Deployment identifier |
| Source revision | Source revision |
| Environment | Environment |
| Actor identity | Actor identity |
| Event timestamp | Event timestamp |
| Previous state | Previous state |
| New state | New state |
| Correlation ID | Correlation ID |
| Evidence references | Evidence references |
| Failure classification | Failure classification |

## 3. Deployment events

| Event | Description |
|-------|-------------|
| Deployment requested | Deployment is requested |
| Build started | Build is started |
| Build completed | Build is completed |
| Build failed | Build has failed |
| Preview generated | Preview is generated |
| Validation completed | Validation is completed |
| Approval granted or denied | Approval is granted or denied |
| Production promotion requested | Production promotion is requested |
| Production promotion completed | Production promotion is completed |
| Deployment failed | Deployment has failed |
| Rollback requested | Rollback is requested |
| Rollback completed | Rollback is completed |
| Deployment cancelled | Deployment is cancelled |
| Configuration changed | Configuration is changed |

## 4. Logging restrictions

| Requirement | Description |
|-------------|-------------|
| No secrets | Secrets are not logged |
| No unrestricted personal data | Unrestricted personal data is not logged |
| Sensitive data redaction | Sensitive data is redacted |

## 5. What is NOT done in this phase

- No deployment events are emitted.
- No deployment metadata system is deployed.

---
*Deployment Metadata Schema established for Phase 007*