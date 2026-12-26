# BLACKLINE VERCEL ENVIRONMENT ARCHITECTURE

## 1. Purpose

This document defines strict environment separation for Blackline Digital's Vercel application hosting infrastructure.

Environment architecture definition only; no environments are provisioned or configured.

## 2. Environments

| Environment | Purpose | Configuration Source | Deployment Permissions | Data Access | Credential References |
|-------------|---------|---------------------|----------------------|-------------|----------------------|
| Local development | Developer work and local testing | Local configuration | Developer | Sanitised/synthetic data | Dev secrets only |
| Shared development | Collaborative development | Development configuration | Developer | Sanitised/synthetic data | Dev secrets only |
| Preview | Per-pull-request review | Preview configuration | Developer | Sanitised/synthetic data | Preview secrets only |
| Staging | Pre-production validation | Staging configuration | Authorised deployer | Sanitised/production-like data | Staging secrets only |
| Production | Live operations | Production configuration | Authorised operator | Real production data | Production secrets only |
| Isolated testing | Isolated testing | Testing configuration | Authorised tester | Sanitised/synthetic data | Test secrets only |
| Agent development | Agent development workloads | Agent configuration | Agent developer | Sanitised/synthetic data | Agent secrets only |

## 3. Environment restrictions

| Environment | Data Classification | Domain Restrictions | Release Restrictions |
|-------------|--------------------|--------------------|---------------------|
| Local development | Internal | Localhost only | No deployment to production |
| Shared development | Internal | dev.blacklinedigitalgroup.us.com | No deployment to production |
| Preview | Internal | preview.blacklinedigitalgroup.us.com | No deployment to production |
| Staging | Internal/Confidential | staging.blacklinedigitalgroup.us.com | Authorised promotion to production |
| Production | Internal/Confidential/Restricted | blacklinedigitalgroup.us.com | Authorised promotion only |
| Isolated testing | Internal | test.blacklinedigitalgroup.us.com | No deployment to production |
| Agent development | Internal | agent-dev.blacklinedigitalgroup.us.com | No deployment to production |

## 4. Environment rules

- Preview and development deployments must not accidentally use production credentials or access unrestricted production data.
- Production must require explicit release authority.
- Agent execution environments must remain isolated from infrastructure administration unless a specific approved capability grants access.
- Environment identity is explicit and checked at deployment boundaries.
- Service registration scope is environment-specific.
- Data isolation is enforced between environments.
- Secret isolation is enforced between environments.
- Provider configuration is environment-specific.
- Environment-specific permissions are enforced.
- Environment transition rules are documented.

## 5. Environment promotion model

Changes promote: Local development → Shared development → Testing → Preview → Staging → Production.
- Each promotion requires validation in the source environment.
- Production promotion requires explicit authorisation.
- Promotion records are auditable.
- Rollback is supported at each stage.

## 6. What is NOT done in this phase

- No environments are provisioned.
- No credentials are created or stored.
- No production infrastructure is changed.

---
*Environment Architecture established for Phase 007*