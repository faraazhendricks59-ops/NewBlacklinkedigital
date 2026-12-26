# BLACKLINE CLOUDFLARE RESOURCE INVENTORY

## 1. Purpose

This document establishes a structured Cloudflare resource inventory for Blackline Digital.

Inventory definition only; no provider resources are created, provisioned or modified. Every resource has a logical identifier; no paid resources are created simply to populate the inventory.

## 2. Resource inventory fields

| Field | Description |
|-------|-------------|
| Resource ID | Unique logical identifier |
| Resource type | Type of Cloudflare resource |
| Purpose | Purpose of the resource |
| Owning division | Division responsible (01-22) |
| Environment | Environment scope |
| Dependencies | Resource dependencies |
| Security classification | Data/security classification |
| Configuration source | Source of configuration |
| Deployment status | Designed / Configured / Enabled / Restricted / Unavailable / Requires paid plan / Requires owner approval |
| Recovery requirements | Recovery requirements |
| Cost implications | Cost implications |
| Lifecycle status | Current lifecycle status |

## 3. Resource inventory

| Resource ID | Resource type | Purpose | Owning division | Environment | Security classification | Deployment status | Recovery requirements |
|-------------|--------------|---------|-----------------|-------------|------------------------|-------------------|----------------------|
| CF-DNS-001 | DNS zone | blacklinedigitalgroup.us.com primary domain | Division 06 | Production | Internal | Designed | DNS failover procedure |
| CF-DNS-002 | DNS record | Application subdomain | Division 06 | Production | Internal | Designed | DNS failover procedure |
| CF-DNS-003 | DNS record | API subdomain | Division 06 | Production | Internal | Designed | DNS failover procedure |
| CF-DNS-004 | DNS record | Administrative service hostname | Division 06 | Production | Restricted | Designed | DNS failover procedure |
| CF-DNS-005 | DNS record | Preview hostname | Division 06 | Staging | Internal | Designed | DNS failover procedure |
| CF-WAF-001 | WAF policy | Edge request filtering | Division 05 / 06 | Production | Internal | Designed | WAF rule restoration |
| CF-WAF-002 | WAF rule | Bot and abuse controls | Division 05 / 06 | Production | Internal | Designed | WAF rule restoration |
| CF-WORKER-001 | Cloudflare Worker | Edge request validation | Division 06 | Production | Internal | Designed | Worker redeployment |
| CF-WORKER-002 | Cloudflare Worker | Internal API adapter | Division 06 | Production | Internal | Designed | Worker redeployment |
| CF-WORKER-003 | Cloudflare Worker | Webhook ingestion | Division 06 | Production | Internal | Designed | Worker redeployment |
| CF-QUEUE-001 | Cloudflare Queue | Webhook processing | Division 06 | Production | Internal | Designed | Queue message replay |
| CF-QUEUE-002 | Cloudflare Queue | Notification dispatch | Division 06 | Production | Internal | Designed | Queue message replay |
| CF-WORKFLOW-001 | Cloudflare Workflow | Approved integration workflow | Division 06 | Production | Internal | Designed | Workflow recovery |
| CF-R2-001 | R2 bucket | Documents and attachments | Division 06 | Production | Internal | Designed | Object storage recovery |
| CF-R2-002 | R2 bucket | Generated artefacts | Division 06 | Production | Internal | Designed | Object storage recovery |
| CF-DO-001 | Durable Object | Distributed locks | Division 06 | Production | Internal | Designed | State recreation |
| CF-ACCESS-001 | Access policy | Administrative endpoint protection | Division 05 / 06 | Production | Restricted | Designed | Policy restoration |
| CF-RATELIMIT-001 | Rate-limit config | Edge rate limiting | Division 05 / 06 | Production | Internal | Designed | Configuration restoration |
| CF-OBSERV-001 | Observability resource | Infrastructure telemetry | Division 06 / 20 | Production | Internal | Desired | Configuration restoration |

## 4. Resource naming convention

Format: `CF-{RESOURCE_TYPE}-{NNN}`

- `CF` — Cloudflare prefix
- `{RESOURCE_TYPE}` — uppercase resource type code (DNS, WAF, WORKER, QUEUE, WORKFLOW, R2, DO, ACCESS, RATELIMIT, OBSERV)
- `{NNN}` — three-digit sequential number, zero-padded

Examples: `CF-DNS-001`, `CF-WAF-001`, `CF-WORKER-001`, `CF-QUEUE-001`, `CF-WORKFLOW-001`, `CF-R2-001`, `CF-DO-001`, `CF-ACCESS-001`, `CF-RATELIMIT-001`, `CF-OBSERV-001`

## 5. Deployment status values

| Status | Description |
|--------|-------------|
| Designed | Resource is designed but not implemented |
| Configured | Resource is configured in a non-production environment |
| Enabled | Resource is enabled in production |
| Restricted | Resource is restricted (limited functionality) |
| Unavailable | Resource is unavailable in the current plan/region |
| Requires paid plan | Resource requires a paid Cloudflare plan |
| Requires owner approval | Resource requires explicit owner authorisation |

## 6. What is NOT done in this phase

- No provider resources are created or provisioned.
- No paid Cloudflare resources are activated.
- No live DNS, WAF, firewall or routing changes are made.
- No provider resources are claimed as live without verification.

---
*Cloudflare Resource Inventory established for Phase 006*