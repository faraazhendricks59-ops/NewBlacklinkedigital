# BLACKLINE WORKERS ARCHITECTURE

## 1. Purpose

This document establishes a reusable Workers architecture for suitable backend workloads in Blackline Digital's Cloudflare infrastructure.

Architecture definition only; no Workers are deployed or activated.

## 2. Worker service boundaries

Workers are used for suitable backend workloads such as:

- Edge request validation
- Internal API adapters
- Lightweight backend endpoints
- Webhook ingestion
- Request routing
- Authentication support
- Security enforcement adapters
- Event dispatch
- Lightweight scheduled processing

Workers are NOT used as an assumed replacement for:

- Persistent long-running compute
- Coding-agent terminals
- Unrestricted builds
- Heavy background execution

For workloads that exceed appropriate Worker limits, an explicit handoff to the suitable execution platform (isolated execution infrastructure, Division 13) is defined.

## 3. Worker service naming

Format: `CF-{DOMAIN}-WORKER-{ENVIRONMENT}-{NNN}`

Examples:
- `CF-API-WORKER-001-prod-001`
- `CF-AUTH-WORKER-001-dev-001`
- `CF-WEBHOOK-WORKER-001-staging-001`

## 4. Request and response contracts

| Element | Requirement |
|---------|-------------|
| Request format | JSON request body |
| Response format | JSON response body |
| Timestamps | ISO 8601 |
| Identifiers | UUID resource identifiers |
| Status codes | Standard HTTP status codes |
| Error format | Consistent error response format |
| Correlation IDs | Propagated through all calls |

## 5. Environment bindings

- Workers are environment-scoped.
- Production Workers do not receive development credentials.
- Binding names are environment-specific.
- Secret bindings reference Division 09 secrets management (credential references, not plaintext).

## 6. Service-to-service communication

- Workers authenticate to services via service tokens.
- Authorisation is enforced server-side.
- Least privilege is applied.
- Default deny: no access unless explicitly granted.

## 7. Authentication and authorisation

- Worker authentication uses service identity.
- Authorisation checks are performed on the server.
- Role-based and resource-based permissions apply.
- Agent identities are distinct from human identities.

## 8. Input validation

- All inputs validated against schema.
- Parameterised queries only (no string concatenation).
- Request size limits enforced.
- Filename sanitisation.
- Path traversal prevention.

## 9. Error handling

- Errors caught at appropriate layer.
- Errors logged with context (not stack traces to users).
- Errors returned to caller with appropriate status codes.
- Unhandled errors trigger alerting.
- Graceful degradation where possible.

## 10. Logging and observability

- Structured JSON logs.
- Log levels: debug, info, warn, error, fatal.
- Correlation IDs for distributed tracing.
- Sensitive data redacted from logs.
- Log retention per classification.

## 11. Retry behaviour

- Retry with exponential backoff and jitter.
- Bounded number of retry attempts.
- Failed events moved to dead-letter queue for manual review.
- Failed events are not silently discarded.

## 12. Idempotency

- State-changing operations support idempotency keys.
- Duplicate requests with the same idempotency key return the original result.
- Unique constraints enforce idempotency at the data layer where applicable.

## 13. Versioning

- Worker versions are versioned.
- Breaking changes require a new version.
- Backward-compatible changes are additive within a version.
- Deprecation notice period defined.

## 14. Deployment boundaries

- Workers are deployed per environment.
- Production Workers require explicit authorisation.
- Rollback to previous version is supported.
- Deployment records are auditable.

## 15. Resource limitations

- Workers operate within Cloudflare's execution limits.
- Resource quotas are enforced per Worker.
- CPU time, memory and execution time limits are defined.
- Workers that exceed limits are handed off to isolated execution infrastructure.

## 16. What is NOT done in this phase

- No Workers are deployed.
- No Worker code is executed in production.
- No Worker limits are tested against live infrastructure.

---
*Workers Architecture established for Phase 006*