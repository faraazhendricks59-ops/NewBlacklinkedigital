# BLACKLINE NAMING CONVENTIONS

## 1. Purpose

This document defines naming conventions for Blackline Digital's Cloudflare infrastructure resources.

Naming convention definition only; no resources are created.

## 2. Naming convention format

Format: `CF-{DOMAIN}-{RESOURCE_TYPE}-{ENVIRONMENT}-{NNN}`

- `CF` — Cloudflare prefix
- `{DOMAIN}` — uppercase domain code (CF, API, APP, AUTH, WORKER, QUEUE, WORKFLOW, R2, DO, OBS, SEC, NET, CLIENT)
- `{RESOURCE_TYPE}` — uppercase resource type code
- `{ENVIRONMENT}` — environment code (dev, test, staging, prod, agent)
- `{NNN}` — three-digit sequential number, zero-padded

Examples:
- `CF-API-WORKER-001-prod-001` — Production API Worker
- `CF-API-QUEUE-001-staging-001` — Staging API Queue
- `CF-APP-R2-001-prod-001` — Production application R2 bucket
- `CF-AUTH-DO-001-prod-001` — Production authentication Durable Object
- `CF-NET-WAF-001-prod-001` — Production WAF policy

## 3. Resource type codes

| Code | Resource type |
|------|--------------|
| DNS | DNS record/zone |
| WAF | WAF policy/rule |
| WORKER | Cloudflare Worker |
| QUEUE | Cloudflare Queue |
| WORKFLOW | Cloudflare Workflow |
| R2 | R2 bucket |
| DO | Durable Object |
| CONTAINER | Cloudflare Container |
| ACCESS | Access policy |
| RATELIMIT | Rate-limit configuration |
| OBSERV | Observability resource |
| CUSTOM | Custom domain |
| ROUTE | Route definition |

## 4. Environment codes

| Code | Environment |
|------|-------------|
| dev | Shared development |
| test | Testing |
| staging | Staging |
| prod | Production |
| agent | Isolated agent execution |

## 5. Division ownership codes

| Code | Division |
|------|----------|
| DIV01 | Division 01 — System Requirements, Architecture and Design Governance |
| DIV02 | Division 02 — Core Platform and Control Plane |
| DIV03 | Division 03 — Database and Data Architecture |
| DIV04 | Division 04 — Identity, Workforce and Access Management |
| DIV05 | Division 05 — Security, Privacy and Trust Architecture |
| DIV06 | Division 06 — Cloudflare Infrastructure and Edge Systems |
| DIV07 | Division 07 — Vercel Application and Deployment Infrastructure |
| DIV08 | Division 08 — Universal Integration and API Platform |
| DIV09 | Division 09 — Secrets, Credentials and Configuration Security |
| DIV10 | Division 10 — Agent OS and Workforce-Aware Orchestration |
| DIV11 | Division 11 — Custom Skills and Capability Engine |
| DIV12 | Division 12 — Coding Agent Ecosystem |
| DIV13 | Division 13 — Blackline Dev Spaces and Execution Infrastructure |
| DIV14 | Division 14 — Engineering Intelligence and Automatic Helper |
| DIV15 | Division 15 — Software Supply Chain and Delivery |
| DIV16 | Division 16 — Internal Company Operations and Workforce Intelligence |
| DIV17 | Division 17 — Client and Project Service Delivery |
| DIV18 | Division 18 — Commercial, Financial and Marketplace Systems |
| DIV19 | Division 19 — Knowledge, Research and AI Intelligence |
| DIV20 | Division 20 — Observability, Reliability and Business Continuity |
| DIV21 | Division 21 — Governance, Risk and Controlled Evolution |
| DIV22 | Division 22 — System Integration, Verification and Readiness |

## 6. Domain name convention

- Primary domain: `blacklinedigitalgroup.us.com`
- Application subdomains: `app.blacklinedigitalgroup.us.com`
- API subdomains: `api.blacklinedigitalgroup.us.com`
- Administrative service hostnames: `admin.blacklinedigitalgroup.us.com`
- Preview hostnames: `preview.blacklinedigitalgroup.us.com`
- Environment-specific hostnames: `{env}.blacklinedigitalgroup.us.com`
- Webhook endpoints: `webhooks.blacklinedigitalgroup.us.com`
- Internal-only service naming: `{service}.internal.blacklinedigitalgroup.us.com`

## 7. What is NOT done in this phase

- No live DNS records are created or modified.
- No registered domains are invented beyond `blacklinedigitalgroup.us.com`.

---
*Naming Conventions established for Phase 006*