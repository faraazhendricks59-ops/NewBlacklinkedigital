# BLACKLINE ENVIRONMENT ARCHITECTURE

## 1. Purpose

This document defines distinct infrastructure environments for Blackline Digital's Cloudflare infrastructure.

Environment architecture definition only; no environments are provisioned or configured.

## 2. Environments

| Environment | Purpose | Data | Secrets | Production access |
|-------------|---------|------|---------|-------------------|
| Local development | Developer work and local testing | Sanitised/synthetic | Dev secrets only | None |
| Shared development | Collaborative development | Sanitised/synthetic | Dev secrets only | None |
| Testing | Automated and manual testing | Sanitised/synthetic | Test secrets only | None |
| Preview | Per-pull-request review | Sanitised/synthetic | Preview secrets only | None |
| Staging | Pre-production validation | Sanitised/production-like | Staging secrets | None |
| Production | Live operations | Real production data | Production secrets | Controlled |
| Isolated agent execution | Coding agents, terminals, builds | Sanitised/synthetic | Isolated credentials | None |

## 3. Environment identifiers

| Environment | Identifier | DNS suffix |
|-------------|------------|------------|
| Local development | dev-local | localhost |
| Shared development | dev | dev.blacklinedigitalgroup.us.com |
| Testing | test | test.blacklinedigitalgroup.us.com |
| Preview | preview | preview.blacklinedigitalgroup.us.com |
| Staging | staging | staging.blacklinedigitalgroup.us.com |
| Production | prod | blacklinedigitalgroup.us.com |
| Isolated agent execution | agent-isolated | agent-isolated.blacklinedigitalgroup.us.com |

## 4. Environment rules

- Production resources must never be treated as ordinary development resources.
- Development and preview environments must not receive production credentials by default.
- Agent execution environments must remain isolated from infrastructure administration unless a specific approved capability grants access.
- Environment identity is explicit and checked at service boundaries.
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

## 6. Resource ownership per environment

| Resource | Development | Testing | Staging | Production |
|----------|-------------|---------|---------|------------|
| Cloudflare Workers | Dev worker | Test worker | Staging worker | Production worker |
| Cloudflare Queues | Dev queue | Test queue | Staging queue | Production queue |
| Cloudflare Workflows | Dev workflow | Test workflow | Staging workflow | Production workflow |
| R2 buckets | Dev bucket | Test bucket | Staging bucket | Production bucket |
| Durable Objects | Dev DO | Test DO | Staging DO | Production DO |
| WAF policies | Dev WAF | Test WAF | Staging WAF | Production WAF |
| Rate-limit configs | Dev config | Test config | Staging config | Production config |
| Access policies | Dev policy | Test policy | Staging policy | Production policy |
| Observability resources | Dev obs | Test obs | Staging obs | Production obs |

## 7. Network boundaries

- Development environments must not automatically access production data or secrets.
- Testing environments must not generate real financial transactions or trigger uncontrolled external actions.
- Production must not be modified simply because a development workflow succeeds.
- Agent execution environments must remain isolated from infrastructure administration unless a specific approved capability grants access.

## 8. Logging and monitoring

- Each environment emits observability data to Division 20.
- Environment-specific logs are segregated.
- Production logs are classified per data classification standard.
- Development/test logs may contain sanitised data only.

## 9. Credential separation

- Credentials are environment-scoped.
- Production credentials are never stored in development/staging environments.
- Credential rotation follows Division 09 secrets management.
- Credential references are used, never plaintext values.

## 10. What is NOT done in this phase

- No environments are provisioned.
- No credentials are created or stored.
- No production infrastructure is changed.

---
*Environment Architecture established for Phase 006*