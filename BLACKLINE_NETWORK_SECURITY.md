# BLACKLINE NETWORK SECURITY SPECIFICATION

## 1. Purpose

This document defines the Cloudflare-related network security baseline for Blackline Digital.

Security specification definition only; no network controls are deployed or activated.

## 2. TLS and HTTPS enforcement

| Requirement | Description |
|-------------|-------------|
| TLS 1.2+ | All data transmission uses TLS 1.2+ |
| HTTPS enforcement | All endpoints use HTTPS |
| Certificate management | SSL certificates are managed |
| Certificate renewal | SSL certificate renewal is automated |
| HTTPS redirect | HTTP to HTTPS redirect is enforced |
| Domain validation | Domain validation is secure |

## 3. Secure origin connections

| Requirement | Description |
|-------------|-------------|
| Origin protection | Origin is protected |
| Origin authentication | Origin connections are authenticated |
| Origin certificate | Origin certificates are managed |

## 4. Origin exposure minimisation

| Requirement | Description |
|-------------|-------------|
| Origin IP protection | Origin IP is not exposed |
| Direct access prevention | Direct origin access is prevented |
| Edge proxying | All traffic is proxied through edge |

## 5. Request validation

| Requirement | Description |
|-------------|-------------|
| Request validation | All requests are validated |
| Request size limits | Request size limits are enforced |
| Content-type validation | Content-type is validated |

## 6. WAF integration

| Requirement | Description |
|-------------|-------------|
| WAF integration | WAF is integrated at edge |
| WAF rules | WAF rules are defined |
| WAF rule testing | WAF rules are tested |

## 7. DDoS protection

| Requirement | Description |
|-------------|-------------|
| DDoS protection | DDoS protection is enabled |
| DDoS testing | DDoS protection is tested |

## 8. Rate limiting

| Requirement | Description |
|-------------|-------------|
| Rate limiting | Rate limiting is enforced |
| Per-client limits | Rate limits are per client |
| Per-endpoint limits | Rate limits are per endpoint |
| Rate limit headers | Rate limit headers are returned |

## 9. Bot and abuse controls

| Requirement | Description |
|-------------|-------------|
| Bot controls | Bot controls are enabled |
| Abuse controls | Abuse controls are enabled |
| Abuse detection | Abuse is detected |
| Automatic blocking | Abuse is automatically blocked |

## 10. IP-based controls

| Requirement | Description |
|-------------|-------------|
| IP allow/block lists | IP allow/block lists are configured |
| IP-based controls | IP-based controls are justified |

## 11. Network egress restrictions

| Requirement | Description |
|-------------|-------------|
| Egress restrictions | Network egress restrictions are enforced |
| Network segmentation | Network segmentation is implemented |

## 12. Administrative endpoint protection

| Requirement | Description |
|-------------|-------------|
| Admin endpoint protection | Administrative endpoints are protected |
| Admin authentication | Administrative access is authenticated |
| Admin authorisation | Administrative access is authorised |

## 13. Environment separation

| Requirement | Description |
|-------------|-------------|
| Environment isolation | Environments are isolated |
| Environment configuration | Environment-specific configuration |
| Credential separation | Credentials are environment-scoped |

## 14. Service authentication

| Requirement | Description |
|-------------|-------------|
| Service authentication | Service-to-service authentication |
| Service authorisation | Service-to-service authorisation |
| Service tokens | Service tokens are used |

## 15. Integration with Phase 005

| Requirement | Description |
|-------------|-------------|
| Security architecture | Integrates with Phase 005 security architecture |
| Trust architecture | Integrates with Phase 005 trust architecture |
| Authority model | Integrates with Phase 004 authority model |

## 16. Edge controls are not authorisation

| Requirement | Description |
|-------------|-------------|
| No edge authorisation | Edge-level controls are not a replacement for backend authorisation |
| Backend authorisation | Backend resource-level authorisation is required |
| Defense in depth | Multiple layers of security controls |

## 17. What is NOT done in this phase

- No network infrastructure is configured.
- No Cloudflare settings are changed.
- No production infrastructure is modified.

---
*Network Security Specification established for Phase 006*