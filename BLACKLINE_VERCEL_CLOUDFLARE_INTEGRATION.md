# BLACKLINE VERCEL CLOUDFLARE INTEGRATION SPECIFICATION

## 1. Purpose

This document defines the Cloudflare-Vercel boundary established in Phase 006.

Integration specification definition only; no integration is configured or activated.

## 2. Public domain routing

| Requirement | Description |
|-------------|-------------|
| Public domain routing | Public traffic is routed through Cloudflare edge to Vercel |
| Traffic routing rules | Traffic routing rules are defined |
| Routing decision owner | Cloudflare owns traffic routing decisions |

## 3. Origin protection

| Requirement | Description |
|-------------|-------------|
| Origin IP protection | Origin IP is not exposed |
| Direct access prevention | Direct origin access is prevented |
| Edge proxying | All traffic is proxied through edge |

## 4. Preview routing

| Requirement | Description |
|-------------|-------------|
| Preview routing | Preview traffic is routed through Cloudflare edge |
| Preview isolation | Preview environments are isolated |

## 5. Production routing

| Requirement | Description |
|-------------|-------------|
| Production routing | Production traffic is routed to production Vercel |
| Production protection | Production is protected |
| Production authorisation | Production changes require authorisation |

## 6. TLS

| Requirement | Description |
|-------------|-------------|
| TLS 1.2+ | All traffic uses TLS 1.2+ |
| Certificate management | SSL certificates are managed |
| Certificate renewal | SSL certificate renewal is automated |

## 7. Security headers

| Header | Description |
|--------|-------------|
| Content security policy | Content security policy is configured |
| X-Frame-Options | X-Frame-Options is configured |
| X-Content-Type-Options | X-Content-Type-Options is configured |
| Referrer-Policy | Referrer-Policy is configured |
| Strict-Transport-Security | Strict-Transport-Security is configured |

## 8. Cache behaviour

| Requirement | Description |
|-------------|-------------|
| Cache behaviour | Cache behaviour is defined |
| Cache keys | Cache keys are defined |
| Cache-control | Cache-control headers are set |
| TTL policies | TTL policies are defined |
| Purge behaviour | Cache purge behaviour is defined |
| Stale response behaviour | Stale response behaviour is defined |
| Cache invalidation | Cache invalidation is defined |

## 9. API routing

| Requirement | Description |
|-------------|-------------|
| API routing | API traffic is routed through Cloudflare edge to Vercel |
| API versioning | API versioning is supported |
| API authentication | API authentication is enforced |
| API authorisation | API authorisation is enforced |

## 10. Deployment hostname management

| Requirement | Description |
|-------------|-------------|
| Deployment hostname | Deployment hostname is managed |
| Hostname routing | Hostname routing is defined |
| Hostname isolation | Hostname isolation is enforced |

## 11. Health checking

| Requirement | Description |
|-------------|-------------|
| Health checks | Health checks are performed |
| Health check frequency | Health check frequency is defined |
| Health check alerting | Health check alerting is configured |

## 12. Rollback coordination

| Requirement | Description |
|-------------|-------------|
| Rollback coordination | Rollback is coordinated between Cloudflare and Vercel |
| Rollback procedures | Rollback procedures are defined |
| Rollback testing | Rollback is tested |

## 13. Routing decision ownership

| Decision | Owner |
|----------|-------|
| Traffic routing | Cloudflare |
| Origin protection | Cloudflare |
| Preview routing | Cloudflare |
| Production routing | Cloudflare |
| Deployment routing | Vercel |
| API routing | Cloudflare |

## 14. No edge bypass

| Requirement | Description |
|-------------|-------------|
| No accidental origin exposure | Accidental origin exposure is prevented |
| No routing around security controls | Routing around security controls is prevented |
| Edge controls as defence in depth | Edge controls complement backend authorisation |

## 15. What is NOT done in this phase

- No live DNS, Cloudflare routes or Vercel production domains are modified.
- No live deployments are performed.

---
*Cloudflare Integration Specification established for Phase 007*