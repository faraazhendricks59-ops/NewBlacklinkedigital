# BLACKLINE WORKER SERVICE CONTRACTS

## 1. Purpose

This document defines a consistent service structure for Cloudflare Workers in Blackline Digital.

Contract definition only; no Worker service is deployed.

## 2. Service manifest

| Field | Description |
|-------|-------------|
| Service ID | Unique service identifier |
| Service name | Human-readable service name |
| Service type | Type of service (api, worker, scheduler, etc.) |
| Owning division | Division responsible (01-22) |
| Responsible module | Module responsible for the service |
| Version | Service version |
| Environment | Deployment environment |
| Service identity | Verifiable service identity |
| Supported interfaces | Interfaces the service supports |
| Registered capabilities | Capabilities the service registers |
| Dependencies | Service IDs this service depends on |
| Health check reference | Reference to health-check endpoint |
| Operational status | Lifecycle state |
| Registration timestamp | When registered |
| Last heartbeat | Last heartbeat timestamp |
| Metadata version | Metadata schema version |
| Lifecycle state | Current lifecycle state |

## 3. Environment definitions

| Field | Description |
|-------|-------------|
| Environment ID | Unique environment identifier |
| Environment name | Human-readable environment name |
| Environment type | dev, test, staging, production, agent |
| Configuration | Environment-specific configuration |
| Resource ownership | Resource ownership |
| Database connectivity | Database connectivity |
| Network boundaries | Network boundaries |
| Allowed integrations | Allowed integrations |
| Deployment restrictions | Deployment restrictions |
| Logging and monitoring | Logging and monitoring |
| Data isolation | Data isolation |
| Credential separation | Credential separation |

## 4. Configuration schema

| Field | Description |
|-------|-------------|
| Config key | Unique configuration key |
| Value | Configuration value |
| Category | Configuration category |
| Environment | Environment |
| Classification | Data/security classification |
| Version | Configuration version |
| Change history | Change history |
| Activation timestamp | Configuration activation timestamp |

## 5. Runtime entry point

| Field | Description |
|-------|-------------|
| Entry point | Worker runtime entry point |
| Handler | Request handler function |
| Environment | Deployment environment |
| Version | Worker version |
| Bindings | Service bindings |
| Secrets | Secret references (not plaintext) |

## 6. Route definitions

| Field | Description |
|-------|-------------|
| Route ID | Unique route identifier |
| Route pattern | URL route pattern |
| Service ID | Service ID handling the route |
| Environment | Environment |
| Methods | HTTP methods |
| Authentication | Authentication requirement |
| Authorisation | Authorisation requirement |

## 7. Request validation

| Requirement | Description |
|-------------|-------------|
| Schema validation | All inputs validated against schema |
| Parameterised queries | Parameterised queries only |
| Request size limits | Request size limits enforced |
| Content-type validation | Content-type validation |
| Filename sanitisation | Filename sanitisation |
| Path traversal prevention | Path traversal prevention |

## 8. Security middleware

| Requirement | Description |
|-------------|-------------|
| Authentication enforcement | Authentication enforced on all protected endpoints |
| Authorisation enforcement | Authorisation enforced on all protected endpoints |
| Default deny | Default deny: no access unless explicitly granted |
| Least privilege | Least privilege applied |
| Secure headers | HTTP security headers configured |
| CORS | CORS not relied upon as authorisation |

## 9. Error handling

| Requirement | Description |
|-------------|-------------|
| Error catching | Errors caught at appropriate layer |
| Error logging | Errors logged with context |
| Error responses | Errors returned with appropriate status codes |
| No stack traces | No stack traces to users |
| Unhandled errors | Unhandled errors trigger alerting |
| Graceful degradation | Graceful degradation where possible |

## 10. Health endpoint

| Field | Description |
|-------|-------------|
| Endpoint | Health check endpoint |
| Liveness | Liveness check |
| Readiness | Readiness check |
| Dependency health | Dependency health check |
| Operational status | Operational status |
| Version | Worker version |
| Last health check | Last successful health check |
| Error classification | Relevant error classification |

## 11. Readiness endpoint

| Field | Description |
|-------|-------------|
| Endpoint | Readiness check endpoint |
| Readiness | Readiness to accept work |
| Dependency health | Dependencies healthy |
| Authorisation | Authorised to operate |
| Enablement | Enabled by platform policy |

## 12. Observability hooks

| Hook | Description |
|------|-------------|
| Structured logs | Structured JSON logs |
| Metrics | Service-level metrics |
| Tracing | Distributed tracing |
| Health checks | Liveness and readiness |
| Alerting | Alert rules |
| Error classification | Error classification |

## 13. Tests

| Test type | Description |
|-----------|-------------|
| Unit tests | Individual functions and classes |
| Integration tests | Service-to-service communication |
| Contract tests | API specification compliance |
| Security tests | Authentication, authorisation, penetration |
| Performance tests | Load and stress |
| Recovery tests | Backup restore, failover |

## 14. Deployment metadata

| Field | Description |
|-------|-------------|
| Deployment ID | Unique deployment identifier |
| Version | Worker version |
| Environment | Deployment environment |
| Deployed by | Principal who deployed |
| Deployed at | Deployment timestamp |
| Rollback version | Previous version for rollback |
| Status | Deployment status |
| Health check result | Health check result |

## 15. Health states

| State | Description |
|-------|-------------|
| Healthy | Service is healthy and may be used |
| Degraded | Service is operating with reduced capability |
| Unavailable | Service is temporarily unavailable |
| Unknown | Health state unknown |
| Starting | Service is starting |
| Draining | Service is draining |

Health endpoints do not reveal sensitive infrastructure details to unauthorised users.

## 16. What is NOT done in this phase

- No Worker service is deployed.
- No health endpoints are activated in production.
- No service is registered in a live control plane.

---
*Worker Service Contracts established for Phase 006*