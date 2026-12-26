# BLACKLINE COST AND CAPACITY REGISTER

## 1. Purpose

This document creates an infrastructure cost and capacity model for Blackline Digital's Cloudflare infrastructure.

Cost model definition only; no pricing is verified against actual provider documentation. Provider pricing and limits must be verified against current official documentation before being treated as fact.

## 2. Cost and capacity register

| Service | Purpose | Pricing model | Free-tier availability | Usage limits | Request constraints | Compute constraints | Storage limits | Retention limits | Potential overage exposure | Monitoring requirements | Alternatives | Upgrade triggers |
|---------|---------|---------------|----------------------|--------------|---------------------|---------------------|---------------|-----------------|-------------------------|------------------------|--------------|------------------|
| Cloudflare Workers | Edge compute | Per-request | Free tier available | Request limits | Request limits | CPU time limits | - | - | Overage exposure | Usage monitoring | Alternative edge providers | Request volume exceeds free tier |
| Cloudflare Queues | Message queuing | Per-message | Free tier available | Message limits | Message limits | - | Storage limits | Retention limits | Overage exposure | Queue monitoring | Alternative queue providers | Message volume exceeds free tier |
| Cloudflare Workflows | Durable workflows | Per-execution | Free tier available | Execution limits | Execution limits | - | - | Retention limits | Overage exposure | Workflow monitoring | Alternative workflow providers | Execution volume exceeds free tier |
| Cloudflare R2 | Object storage | Per-GB | Free tier available | Request limits | Request limits | - | Storage limits | Retention limits | Overage exposure | Storage monitoring | Alternative object storage | Storage volume exceeds free tier |
| Cloudflare Durable Objects | Durable coordination | Per-request | Free tier available | Request limits | Request limits | - | Storage limits | - | Overage exposure | Object monitoring | Alternative coordination services | Request volume exceeds free tier |
| Cloudflare WAF | Web application firewall | Per-rule | Free tier available | Rule limits | Rule limits | - | - | - | Overage exposure | WAF monitoring | Alternative WAF providers | Rule volume exceeds free tier |
| Cloudflare DDoS | DDoS protection | Included | Included | - | - | - | - | - | - | DDoS monitoring | Alternative DDoS providers | - |
| Cloudflare DNS | DNS resolution | Per-query | Free tier available | Query limits | Query limits | - | - | - | Overage exposure | DNS monitoring | Alternative DNS providers | Query volume exceeds free tier |
| Cloudflare Access | Access control | Per-user | Free tier available | User limits | User limits | - | - | - | Overage exposure | Access monitoring | Alternative access providers | User volume exceeds free tier |

## 3. Provider capability registry

| Capability | Status | Status description |
|------------|--------|-------------------|
| Cloudflare Workers | Available | Available in free tier |
| Cloudflare Queues | Available | Available in free tier |
| Cloudflare Workflows | Available | Available in free tier |
| Cloudflare R2 | Available | Available in free tier |
| Cloudflare Durable Objects | Available | Available in free tier |
| Cloudflare WAF | Available | Available in free tier |
| Cloudflare DDoS | Included | Included in free tier |
| Cloudflare DNS | Available | Available in free tier |
| Cloudflare Access | Available | Available in free tier |

Status values: Available, Configured, Enabled, Restricted, Unavailable, Requires paid plan, Requires owner approval

## 4. Pricing verification

| Requirement | Description |
|-------------|-------------|
| Pricing verification | Provider pricing is verified against current official documentation |
| Limit verification | Provider limits are verified against current official documentation |
| No unlimited free usage | No provider offers unlimited free usage |
| Paid service activation | No paid service is activated automatically |
| Owner authorisation | Paid service activation requires owner authorisation |

## 5. Budget controls

| Element | Description |
|---------|-------------|
| Budget controls | Budget controls are defined |
| Alert thresholds | Alert thresholds are defined |
| Cost alerts | Cost alerts are configured |
| Cost monitoring | Cost monitoring is enabled |

## 6. What is NOT done in this phase

- No provider pricing is verified against actual documentation.
- No paid services are activated.
- No budget controls are activated in production.

---
*Cost and Capacity Register established for Phase 006*