# BLACKLINE ENGINEERING STANDARDS

## 1. Purpose

This document establishes engineering standards for Blackline Digital. These standards govern code organisation, architecture, database engineering, API design, authentication and authorisation, security, secrets management, logging and observability, error handling, testing and validation, documentation, version control, migrations, backward compatibility, dependency management, recovery, and rollback. These are standards documentation only; no implementation is claimed unless separately verified.

## 2. Code Organisation

### 2.1 Repository Structure

```
blackline-backend/
├── control-plane/          # Control plane services
├── data/                   # Data service and schemas
├── identity/               # Identity and access management
├── security/               # Security service
├── infrastructure/         # Infrastructure as code
├── hosting/                # Hosting and deployment
├── api-gateway/            # API gateway
├── secrets/                # Secrets management
├── agent-orchestration/    # AI agent orchestration
├── skills/                 # Custom skills
├── coding-agent/           # Coding agent ecosystem
├── execution/              # Isolated execution
├── intelligence/           # Engineering intelligence
├── delivery/               # Software delivery
├── operations/             # Internal company operations
├── client/                 # Client and project delivery
├── commercial/             # Commercial and financial
├── knowledge/              # Knowledge and research
├── observability/          # Observability and reliability
├── governance/             # Governance and evolution
├── testing/                # Testing and verification
├── integration/            # Cross-system integration
├── shared/                 # Shared libraries and types
├── docs/                   # Documentation
└── config/                 # Configuration definitions
```

### 2.2 Module Standards

- Each domain is a separate module with clear boundaries
- Modules communicate through defined interfaces only
- No direct database access across module boundaries
- Shared code in `shared/` is limited to types, constants, and utilities
- No circular dependencies between modules

### 2.3 Naming Conventions

- Services: kebab-case (e.g., `agent-orchestration`)
- Databases and tables: snake_case (e.g., `agent_executions`)
- API endpoints: kebab-case (e.g., `/v1/agent-registrations`)
- Variables and functions: camelCase
- Types and classes: PascalCase
- Constants: UPPER_SNAKE_CASE
- Files: kebab-case

## 3. Architecture and Modularity

### 3.1 Modularity Principles

- High cohesion within modules
- Low coupling between modules
- Each module has a single, well-defined responsibility
- Modules expose interfaces; implementation is hidden
- Dependencies flow toward abstractions, not concretions

### 3.2 Layered Architecture

| Layer | Responsibility | Modules |
|-------|---------------|---------|
| Control Plane | Coordination, policy, configuration | control-plane |
| Domain Services | Business logic per domain | All domain modules |
| Data Access | Data persistence and retrieval | data |
| Infrastructure | Edge, hosting, execution | infrastructure, hosting, execution |
| Integration | APIs, webhooks, providers | api-gateway, integration |
| Cross-Cutting | Security, observability, governance | security, observability, governance |

### 3.3 Dependency Rules

- Dependencies flow inward toward domain logic
- No module depends on implementation details of another module
- Shared dependencies in `shared/` only
- External provider adapters behind abstractions

## 4. Database Engineering

### 4.1 Database Standards

- Authoritative transactional database as system of record
- Versioned migrations with up/down support
- Migrations are idempotent where possible
- Migrations tested on staging before production
- No schema changes without migration
- No direct schema modifications outside migration framework

### 4.2 Schema Standards

- All tables have `created_at` and `updated_at` timestamps
- All tables use UUID primary keys
- Foreign keys declared explicitly
- Indexes on frequently queried columns
- Soft deletes where data retention requires
- Data classification column on sensitive tables

### 4.3 Query Standards

- Parameterised queries only (no string concatenation)
- Query execution plans reviewed for performance
- Connection pooling with configurable limits
- Read replicas for read-heavy workloads
- Transaction boundaries kept minimal

### 4.4 Data Integrity

- ACID transactions for financial and security data
- Constraints enforced at database level
- Data validation at application layer
- Referential integrity maintained

### 4.5 Backup and Recovery

- Automated daily backups
- Point-in-time recovery capability
- Backup restore tested quarterly
- Backups encrypted at rest
- Backup retention per data classification

## 5. API Design

### 5.1 REST Standards

- Resource-oriented URLs
- HTTP methods used semantically (GET, POST, PUT, PATCH, DELETE)
- Versioned API paths (`/v1/`, `/v2/`)
- JSON request and response bodies
- ISO 8601 timestamps
- UUID resource identifiers

### 5.2 OpenAPI

- Every API has an OpenAPI 3.0 specification
- Specifications stored in version control
- Specifications validated before implementation
- API changes require specification update

### 5.3 Error Handling

- Standard error response format:
  ```json
  {
    "error": {
      "code": "ERROR_CODE",
      "message": "Human readable message",
      "details": {}
    }
  }
  ```
- Appropriate HTTP status codes (400, 401, 403, 404, 409, 422, 429, 500)
- Error codes are stable and documented
- No stack traces in production error responses

### 5.4 Versioning

- API versions in URL path
- Backward-compatible changes within a version
- Breaking changes require new version
- Deprecation notice period of at least one version cycle

## 6. Authentication and Authorisation

### 6.1 Authentication

- Multi-factor authentication supported for human workers
- Session-based authentication with device trust
- Service-to-service authentication via service tokens
- No shared credentials
- Passwords hashed with bcrypt/argon2

### 6.2 Authorisation

- Role-based access control (RBAC) for human workers
- Resource-based permissions for fine-grained access
- Permission checked at every service boundary
- Least privilege principle applied
- Default deny: no access unless explicitly granted

### 6.3 Identity Separation

- Operator, worker, agent, and client identities are separate
- Clients are external principals, never internal workforce
- Authorised worker is not the same as active session
- Offline workers remain authorised unless explicitly changed

## 7. Security

### 7.1 Security Principles

- Security by design: controls are core requirements, not afterthoughts
- No agent, worker, integration, or service may bypass the central authority model
- Defense in depth: multiple layers of security controls
- Default deny for all access
- Audit logging for all security-relevant events

### 7.2 Encryption

- TLS 1.2+ for all data in transit
- Encryption at rest for sensitive data
- Keys managed through secrets service
- Key rotation on defined schedule

### 7.3 Rate Limiting and Abuse Prevention

- Rate limiting at edge and API layers
- Per-client and per-endpoint rate limits
- Abuse detection and automatic blocking
- CAPTCHA or equivalent for sensitive operations

### 7.4 Audit Logging

- All authentication and authorisation events logged
- All data access to classified data logged
- All administrative actions logged
- Audit logs are append-only and tamper-evident
- Audit logs retained per compliance requirements

## 8. Secrets Management

### 8.1 Standards

- Secrets stored in dedicated secrets service
- Secrets injected at runtime, never in source code
- No secrets committed to version control
- No secrets in logs
- Secret rotation automated where possible
- Secret access audit logged
- Multi-environment secret isolation

### 8.2 Prohibited

- Hard-coded API keys, passwords, or tokens
- Secrets in environment variables committed to repo
- Secrets in Docker images or build artifacts
- Secrets in documentation or comments

## 9. Logging and Observability

### 9.1 Logging Standards

- Structured JSON logs
- Log levels: debug, info, warn, error, fatal
- Correlation IDs for distributed tracing
- Sensitive data redacted from logs
- Log retention per classification

### 9.2 Metrics

- Service-level metrics (latency, error rate, throughput)
- Business metrics (task completion, agent performance)
- Infrastructure metrics (CPU, memory, disk, network)
- Custom metrics for domain-specific concerns

### 9.3 Tracing

- Distributed tracing across service boundaries
- Trace context propagated through all service calls
- Trace IDs in logs for correlation

### 9.4 Health Checks

- Liveness and readiness endpoints per service
- Dependency health checks
- Health check endpoints unauthenticated (for infrastructure)

## 10. Error Handling

### 10.1 Standards

- Errors caught at appropriate layer
- Errors logged with context (not stack traces to users)
- Errors returned to caller with appropriate status codes
- Unhandled errors trigger alerting
- Graceful degradation where possible

### 10.2 Error Categories

- Validation errors (400)
- Authentication errors (401)
- Authorisation errors (403)
- Not found errors (404)
- Conflict errors (409)
- Unprocessable entity (422)
- Rate limited (429)
- Internal server errors (500)

## 11. Testing and Validation

### 11.1 Test Types

- Unit tests: individual functions and classes
- Integration tests: service-to-service communication
- Contract tests: API specification compliance
- End-to-end tests: complete workflows
- Security tests: authentication, authorisation, penetration
- Performance tests: load and stress
- Recovery tests: backup restore, failover

### 11.2 Test Standards

- Test coverage minimum 80% for critical paths
- Tests run in isolated environments
- No production data in test environments
- Tests deterministic and repeatable
- Test results recorded and retained

### 11.3 Validation

- Every requirement has a verification method
- Verification requires test evidence
- No requirement marked Verified without test results
- No requirement marked Accepted without owner sign-off

## 12. Documentation

### 12.1 Standards

- Every service has API documentation (OpenAPI)
- Every domain has architecture documentation
- Design decisions recorded in Architecture Decision Register
- Runbooks for operational procedures
- Documentation versioned with code

### 12.2 Documentation Truth

- Documentation describes design, not implementation status
- No capability claimed as implemented unless verified
- Documentation cross-referenced for consistency

## 13. Version Control

### 13.1 Standards

- Git for version control
- Branching strategy: feature branches from main
- Pull requests required for all changes
- Commit messages follow conventional commits format
- Tags for releases

### 13.2 Commit Standards

- `feat:` for new features
- `fix:` for bug fixes
- `docs:` for documentation changes
- `refactor:` for refactoring
- `test:` for test changes
- `chore:` for maintenance
- No secrets in commit messages

### 13.3 Branch Protection

- Main branch protected
- Direct pushes to main prohibited
- Pull request review required
- Status checks must pass before merge

## 14. Migrations

### 14.1 Standards

- Migration files versioned with timestamps
- Up and down migrations for every change
- Migrations tested before production application
- Migration locking to prevent concurrent runs
- Migration history tracked in database

### 14.2 Data Migrations

- Data migrations separate from schema migrations
- Data migrations idempotent
- Data migrations tested with production-like data
- Rollback plan for every data migration

## 15. Backward Compatibility

### 15.1 API Compatibility

- New fields additive only
- No removal of fields without version bump
- Deprecated fields marked for at least one version cycle
- Clients notified of deprecation

### 15.2 Database Compatibility

- Schema changes backward-compatible where possible
- No column removal without migration and deprecation
- Data migrations preserve existing data

### 15.3 Client Compatibility

- Client-facing APIs maintain backward compatibility
- Breaking changes require owner approval
- Migration path provided for breaking changes

## 16. Dependency Management

### 16.1 Standards

- Dependencies declared in manifest files
- Dependencies version-pinned
- Regular dependency vulnerability scanning
- Unused dependencies removed
- No unnecessary dependencies

### 16.2 Approval

- New dependencies require review
- Security vulnerabilities must be resolved before merge
- License compliance checked for all dependencies

## 17. Recovery and Rollback

### 17.1 Recovery Standards

- Documented recovery procedures per service
- Recovery procedures tested regularly
- Backup restore procedures documented
- Failover procedures documented
- Recovery time objectives (RTO) and recovery point objectives (RPO) defined per service

### 17.2 Rollback Standards

- Deployment rollback to previous version
- Database migration rollback (down migration)
- Feature flag rollback for unsafe features
- Rollback tested before production deployment

### 17.3 Emergency Controls

- Kill switches for services and agents
- Circuit breakers for workflows
- Emergency shutdown procedures
- Emergency control authorisation required

---
*Engineering Standards established for Phase 000*