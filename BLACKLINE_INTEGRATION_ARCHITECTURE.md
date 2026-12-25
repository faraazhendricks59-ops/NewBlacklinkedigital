# BLACKLINE INTEGRATION ARCHITECTURE

## 1. Purpose

This document defines the integration architecture for Blackline Digital — the API platform, provider abstractions, webhook infrastructure, third-party integrations, and cross-service communication patterns. This is architecture documentation only; no integration capability is claimed as implemented unless separately verified.

## 2. Integration Principles

- All cross-domain communication occurs through documented interfaces.
- Each domain owns its data; other domains access it only through the owning domain's interface.
- Provider abstractions prevent vendor lock-in for Cloudflare, Vercel, database, and AI providers.
- APIs follow versioned REST/OpenAPI standards.
- Webhooks support event-driven integration with signature verification.
- Idempotency keys are required for state-changing operations.
- Circuit breakers and retries handle provider failure.
- No integration is activated without explicit authorisation.

## 3. API Gateway (Domain 7)

### 3.1 Purpose

The API gateway is the central entry point for all internal service-to-service communication in Blackline Digital.

### 3.2 Responsibilities

- Route requests to the appropriate backend service
- Enforce authentication and authorisation per endpoint
- Apply rate limiting per client and per endpoint
- Enforce idempotency for state-changing operations
- Validate request and response schemas
- Apply circuit breakers for downstream service protection
- Handle retries with exponential backoff
- Log all API traffic for audit and observability

### 3.3 API Design Standards

- All APIs follow REST conventions with versioned endpoints (e.g., `/v1/`, `/v2/`)
- OpenAPI 3.0 specifications define every API contract
- JSON is the standard data interchange format
- ISO 8601 for all timestamps
- UUIDs for all resource identifiers
- Standard HTTP status codes for responses
- Consistent error response format with error codes and messages

### 3.4 Security

- Per-endpoint authentication and authorisation
- Rate limiting to prevent abuse
- Request size limits
- Request validation to prevent injection
- Response validation to prevent data leakage

## 4. Provider Abstractions

### 4.1 Purpose

Provider abstractions allow Blackline to swap underlying providers without changing application code. This prevents vendor lock-in and enables cost-optimised provider selection.

### 4.2 Abstraction Layers

| Abstraction | Providers Considered | Reason for Abstraction |
|------------|---------------------|----------------------|
| Edge / DNS / WAF | Cloudflare | Edge routing, security, Workers, Queues |
| Application Hosting | Vercel | Hosting, builds, preview environments |
| Database | To be evaluated (unresolved decision) | Authoritative transactional data |
| AI Models | To be evaluated (unresolved decision) | Model selection, routing, cost controls |
| Queue / Workflow | To be evaluated (unresolved decision) | Background job processing |
| Authentication | To be evaluated (unresolved decision) | Identity and session management |
| Secrets | To be evaluated (unresolved decision) | Secret storage and rotation |
| Object Storage | To be evaluated (unresolved decision) | File and object storage |
| Email / Notifications | To be evaluated (unresolved decision) | Outbound communications |
| Payments | To be evaluated (unresolved decision) | Disabled until owner authorisation |

### 4.3 Adapter Pattern

Each provider adapter implements a common interface:
- `connect()` / `disconnect()` — connection lifecycle
- `execute(operation, params)` — perform an operation
- `healthCheck()` — report provider health
- `getUsage()` — report usage and cost metrics
- `getErrors()` — report provider errors

Adapters are configured through the configuration service, not hard-coded.

### 4.4 Provider Failure Handling

- Circuit breakers trip after repeated failures
- Failover to secondary provider where available
- Degraded mode when primary provider is unavailable
- Owner notification on provider failure
- No automatic failover to paid providers without authorisation

## 5. Webhook Infrastructure

### 5.1 Purpose

Webhooks enable event-driven integration between Blackline services and external systems.

### 5.2 Responsibilities

- Outgoing webhooks: notify external systems of Blackline events
- Incoming webhooks: receive events from external systems
- Signature verification for incoming webhook authenticity
- Webhook retry with exponential backoff
- Webhook dead-letter queue for failed deliveries
- Webhook delivery audit logging

### 5.3 Security

- HMAC signature verification for all incoming webhooks
- Webhook endpoint allow-listing
- Webhook payload size limits
- Webhook rate limiting

## 6. Third-Party Integrations

### 6.1 Integration Categories

| Category | Examples | Status |
|----------|----------|--------|
| Version control | GitHub, GitLab | Planned (coding agent ecosystem) |
| AI providers | OpenAI, Anthropic, local models | Planned (provider abstraction) |
| Communication | Email, Slack, SMS | Planned |
| Payments | Stripe, PayPal | Disabled until owner authorisation |
| Analytics | Plausible, custom | Planned |
| Monitoring | Sentry, custom | Planned |

### 6.2 Integration Lifecycle

1. **Proposed** — integration identified and evaluated
2. **Approved** — owner authorises integration design
3. **Designed** — adapter interface and contract defined
4. **Implemented** — adapter code written (not during backend programme)
5. **Verified** — integration tested end-to-end
6. **Activated** — integration enabled in production (requires owner authorisation)
7. **Deprecated** — integration scheduled for removal
8. **Removed** — integration code and configuration removed

No integration is activated during the 200-phase backend programme.

## 7. Cross-Service Communication

### 7.1 Synchronous Communication

- REST API calls through the API gateway
- Request/response pattern with timeouts
- Circuit breaker protection
- Idempotency keys for state-changing calls

### 7.2 Asynchronous Communication

- Message queues for background job processing
- Event publishing and subscription
- Dead-letter queues for failed messages
- Message ordering guarantees where required
- Message deduplication

### 7.3 Communication Patterns

| Pattern | Use Case | Implementation |
|---------|----------|----------------|
| Request/Response | Direct service-to-service calls | REST API via gateway |
| Publish/Subscribe | Event notification | Message queue topics |
| Request/Reply | Async request with response | Message queue with correlation IDs |
| Fan-out | One event, multiple consumers | Message queue broadcast |
| Pipeline | Sequential processing stages | Message queue chains |

## 8. Data Integration

### 8.1 Data Ownership

Each domain owns its data. Cross-domain data access occurs through:
- The owning domain's API
- Read-only replicas where appropriate
- Event-driven data synchronisation

No domain directly accesses another domain's database.

### 8.2 Data Synchronisation

- Event-driven synchronisation through webhooks and message queues
- Conflict resolution rules defined per data entity
- Eventual consistency acceptable for non-critical data
- Strong consistency required for financial and security data

## 9. External Client Integration

### 9.1 Client-Facing API

- Separate API surface for external clients
- Client authentication through client-facing identity provider
- Client authorisation limited to client-owned resources
- No access to internal company data

### 9.2 Client Data Isolation

- Client data logically isolated at the database level
- Cross-client data access prevented by policy enforcement
- Client data never commingled with internal company data

## 10. Integration Security

### 10.1 Authentication

- Service-to-service authentication via service tokens
- Client authentication via client identity provider
- No shared credentials between services

### 10.2 Authorisation

- Per-endpoint permission checks
- Resource-based access control
- Scope-limited tokens for third-party integrations

### 10.3 Encryption

- TLS 1.2+ for all integration traffic
- Encryption at rest for stored integration data
- Sensitive data masked in integration logs

## 11. Integration Testing

### 11.1 Test Types

- Contract tests: validate API specifications
- Integration tests: validate service-to-service communication
- End-to-end tests: validate complete workflows
- Provider adapter tests: validate provider abstraction
- Webhook tests: validate webhook delivery and signatures

### 11.2 Test Environment

- Integration tests run in isolated test environments
- Test providers used instead of production providers
- No production data in test environments

## 12. Failure and Recovery

| Failure Mode | Recovery |
|-------------|----------|
| API gateway outage | Circuit breakers; degraded mode; failover |
| Provider failure | Secondary provider failover; degraded mode |
| Webhook delivery failure | Retry with backoff; dead-letter queue |
| Message queue failure | Queue restart; message replay from durable storage |
| Integration timeout | Timeout handling; retry with backoff |

## 13. Observability

- API traffic metrics and logs
- Provider health metrics
- Webhook delivery success/failure rates
- Integration latency metrics
- Error rates by integration

---
*Integration Architecture established for Phase 000*