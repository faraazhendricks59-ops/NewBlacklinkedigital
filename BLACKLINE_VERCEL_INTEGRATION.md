# BLACKLINE VERCEL INTEGRATION SPECIFICATION

## 1. Purpose

This document establishes the integration architecture between Cloudflare and Vercel for Blackline Digital.

Integration definition only; no infrastructure is configured or deployed.

## 2. Public traffic routing

| Requirement | Description |
|-------------|-------------|
| Traffic routing | Public traffic is routed through Cloudflare edge to Vercel |
| Traffic routing rules | Traffic routing rules are defined |
| Origin protection | Origin is protected |
| Origin authentication | Origin connections are authenticated |

## 3. Preview environment access

| Requirement | Description |
|-------------|-------------|
| Preview access | Preview environments are accessible |
| Preview routing | Preview traffic is routed through Cloudflare edge |
| Preview isolation | Preview environments are isolated |

## 4. Production routing boundaries

| Requirement | Description |
|-------------|-------------|
| Production routing | Production traffic is routed to production Vercel |
| Production protection | Production is protected |
| Production authorisation | Production changes require authorisation |

## 5. Origin protection

| Requirement | Description |
|-------------|-------------|
| Origin IP protection | Origin IP is not exposed |
| Direct access prevention | Direct origin access is prevented |
| Edge proxying | All traffic is proxied through edge |

## 6. Deployment identity

| Field | Description |
|-------|-------------|
| Deployment ID | Unique deployment identifier |
| Deployment environment | Deployment environment |
| Deployed by | Principal who deployed |
| Deployed at | Deployment timestamp |

## 7. Build and deployment metadata

| Field | Description |
|-------|-------------|
| Build ID | Unique build identifier |
| Build status | Build status |
| Build artifacts | Build artifact references |
| Deployment metadata | Deployment metadata |

## 8. Environment configuration

| Field | Description |
|-------|-------------|
| Environment variables | Environment-specific variables |
| Secret references | Secret references (not plaintext) |
| Configuration source | Configuration source |

## 9. Health and readiness communication

| Requirement | Description |
|-------------|-------------|
| Health endpoints | Health endpoints are exposed |
| Readiness endpoints | Readiness endpoints are exposed |
| Health status | Health status is reported |
| Readiness status | Readiness status is reported |

## 10. Rollback coordination

| Requirement | Description |
|-------------|-------------|
| Rollback coordination | Rollback is coordinated between Cloudflare and Vercel |
| Rollback procedures | Rollback procedures are defined |
| Rollback testing | Rollback is tested |

## 11. Cache behaviour

| Requirement | Description |
|-------------|-------------|
| Cache behaviour | Cache behaviour is defined |
| Cache keys | Cache keys are defined |
| Cache-control | Cache-control headers are set |
| TTL policies | TTL policies are defined |
| Purge behaviour | Cache purge behaviour is defined |
| Stale response behaviour | Stale response behaviour is defined |
| Cache invalidation | Cache invalidation is defined |

## 12. Security headers

| Header | Description |
|--------|-------------|
| Security headers | Security headers are configured |
| Content security policy | Content security policy is configured |
| X-Frame-Options | X-Frame-Options is configured |
| X-Content-Type-Options | X-Content-Type-Options is configured |
| Referrer-Policy | Referrer-Policy is configured |
| Strict-Transport-Security | Strict-Transport-Security is configured |

## 13. API routing

| Requirement | Description |
|-------------|-------------|
| API routing | API traffic is routed through Cloudflare edge to Vercel |
| API versioning | API versioning is supported |
| API authentication | API authentication is enforced |
| API authorisation | API authorisation is enforced |

## 14. Cloudflare does not override Vercel

| Requirement | Description |
|-------------|-------------|
| No silent override | Cloudflare does not silently override Vercel deployment decisions |
| Vercel ownership | Vercel remains responsible for application hosting and deployment lifecycle |
| Deployment lifecycle | Vercel controls its deployment lifecycle |

## 15. What is NOT done in this phase

- No live deployments are performed.
- No production routing is altered.
- No Vercel configuration is changed.

---
*Vercel Integration Specification established for Phase 006*