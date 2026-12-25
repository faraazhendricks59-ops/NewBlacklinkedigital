# Engineering Standards

## 8.1 API Standards

### API Naming
- **Consistent naming convention:** Use `BL-{RESOURCE}-{ACTION}` pattern where applicable
- **Resource naming:** Singular nouns for resources, plural for collections
- **Versioning:** API version included in URL path (e.g., `/api/v1/...`)
- **Resource suffixes:** Standard suffixes for common operations (e.g., `-create`, `-read`, `-update`, `-delete`)

### API Authentication
- **Authentication method:** OAuth 2.0 / OpenID Connect for external clients
- **Service-to-service authentication:** Mutual TLS or API keys with rotation
- **Agent authentication:** Division 10 agent credentials with scope enforcement
- **No hard-coded credentials:** All credentials must be stored in Division 9 secrets vault

### API Input Validation
- **Schema validation:** All requests must validate against JSON Schema
- **Required fields:** Clearly marked as required with descriptive error messages
- **Type validation:** Strict type checking for all input parameters
- **Format validation:** Email, URL, date, and other format validation as applicable
- **Security hardening:** Error messages must not expose internal system details

### API Error Responses
- **Standard error format:** `{ error: "error_code", message: "human_readable_message", timestamp: "ISO_timestamp" }`
- **Error codes:** Standard HTTP status codes with Blackline-specific error codes
- **Rate limiting errors:** `429 Too Many Requests` with retry-after header
- **Validation errors:** `400 Bad Request` with detailed field-level errors
- **Authentication/Authorization errors:** `401 Unauthorized` or `403 Forbidden` with specific reason

### API Rate Limits
- **Global rate limits:** Configured per provider (Cloudflare, Vercel)
- **Per-endpoint rate limits:** Different limits for different API endpoints
- **Agent rate limits:** Division 10 agent budget enforcement
- **Burst allowance:** Configured burst limit with cooldown period
- **Rate limit headers:** `X-RateLimit-Limit`, `X-RateLimit-Remaining`, `X-RateLimit-Reset`

### API Pagination
- **Cursor-based pagination:** Preferred for large result sets
- **Offset-based pagination:** Alternative for simpler implementations
- **Page size:** Configurable with reasonable defaults (e.g., 50 items per page)
- **Pagination headers:** `X-Next-Cursor`, `X-Total-Count`, `X-Page-Count`
- **Backward compatibility:** Previous page URLs must remain functional

### API Documentation
- **Automated generation:** OpenAPI/Swagger specification generation
- **Documentation coverage:** 100% of endpoints must have documentation
- **Documentation fields:** Method, path, parameters, responses, examples, security schemes
- **Documentation accessibility:** Publicly accessible for external developers, internal for team members
- **Versioned documentation:** Documentation versioned alongside API version

### API Versioning
- **Version scheme:** `v1`, `v2`, etc. alongside base path
- **Deprecation policy:** Deprecated versions supported for minimum 12 months
- **Migration guide:** Published when deprecating API version
- **Backward compatibility:** Minor version changes must be backward compatible
- **Major version changes:** May include breaking changes with migration guide

### 8.2 Database Standards

#### Schema Ownership
- **Schema ownership:** Each schema owned by specific division per Division responsibility matrix
- **Schema versioning:** Schemas versioned with change documentation
- **Schema deprecation:** Deprecated schemas supported for minimum 12 months

#### Naming Conventions
- **Table names:** `snake_case`, plural form (e.g., `users`, `orders`)
- **Column names:** `snake_case`, descriptive names
- **Index names:** `idx_<table>_<column>` format
- **Constraint names:** `fk_<table>_<referenced_table>` or `ck_<table>_<constraint_name>`

#### Identifiers
- **Primary keys:** `id` (integer, auto-increment or UUID)
- **Foreign keys:** Match referenced table's primary key type and naming
- **Natural keys:** Where applicable, documented with business justification
- **UUID format:** RFC 4128 compliant (version 4 recommended)

#### Relationships
- **Foreign key constraints:** Enforced at database level where practical
- **Referential integrity:** Cascading actions documented and justified
- **Many-to-many join tables:** Named in alphabetical order of table names
- **Composite keys:** Documented with business justification

#### Indexing
- **Primary index:** On primary key
- **Foreign key indexes:** On all foreign key columns
- **Query performance indexes:** Documented with query patterns
- **Partial indexes:** For frequently filtered subsets
- **Full-text indexes:** For searchable text columns

#### Transactions
- **Transaction boundaries:** Documented per aggregate root
- **ACID compliance:** Documented per database platform
- **Two-phase commit:** Documented where used
- **Savepoints:** Documented where used
- **Transaction naming:** Descriptive names reflecting business operation

#### Data Integrity
- **Check constraints:** Documented with business rules
- **Unique constraints:** On critical unique fields
- **Not-null constraints:** On required fields
- **Default values:** Documented with business justification
- **Data validation:** At entry point and database level

#### Indexing
- **Primary index:** On primary key
- **Secondary indexes:** On frequently queried columns
- **Composite indexes:** For combined query patterns
- **Full-text indexes:** For searchable text columns
- **Spatial indexes:** For geographic data (if applicable)
- **Index maintenance:** Documented reindexing procedures

#### Migrations
- **Migration naming:** `YYYYMMDD_description.sql` format
- **Migration testing:** Tested in staging environment before production
- **Rollback procedures:** Documented and tested rollback procedures
- **Migration dependencies:** Documented ordering requirements
- **Migration atomicity:** All-or-nothing migration procedures

#### Data Classification
- **Sensitivity levels:** Public, Internal, Confidential, Restricted, Highly Restricted
- **Classification schema:** Documented per Division 3
- **Labeling:** Data tagged with classification at collection time
- **Handling procedures:** Documented procedures for each classification level

#### Retention
- **Retention schedules:** Per data category per Division 3
- **Automated cleanup:** Documented cleanup procedures
- **Legal hold procedures:** Documented procedures for legal holds
- **Backup integration:** Backup procedures integrate with retention policy

#### Backup
- **Backup types:** Full, incremental, differential as appropriate
- **Backup frequency:** Per Division 3 retention policy
- **Backup verification:** Documented verification procedures
- **Geographic redundancy:** Where practical and cost-justified
- **Backup restoration:** Documented restoration procedures

#### Recovery
- **Recovery procedures:** Documented per data category
- **Recovery time objectives (RTO):** Per Division 3
- **Recovery point objectives (RPO):** Per Division 3
- **Recovery testing:** Documented testing schedule and results
- **Recovery validation:** Verified restoration procedures

### 8.3 Security Standards

#### Server-Side Authorisation
- **Every protected action** must be authorised server-side
- **Frontend visibility is never sufficient authorisation**
- **No agent may bypass policy enforcement** by directly invoking an API, tool, terminal, or integration
- **Policy decisions** considered for all 11 dimensions (identity, role, permission, resource, project, environment, action, risk, budget, approval requirement, time restriction)

#### Least Privilege
- **Minimum necessary access:** No entity granted more permission than required
- **Division-level access:** Each division has access only to its authorised components
- **Role-based access control (RBAC):** Documented role-permission mappings
- **Dynamic privilege escalation:** Requires explicit approval

#### Identity Verification
- **Operator authentication:** Division 01 operator credentials
- **Human worker authentication:** Division 04 credentials
- **Agent authentication:** Division 10 agent credentials with scope enforcement
- **Client authentication:** Division 17 client credentials with scope enforcement
- **Multi-factor authentication:** Where applicable and documented

#### Service-to-Service Authentication
- **Mutual TLS** for service-to-service communication where practical
- **API keys** with rotation and scope enforcement for external integrations
- **Token-based authentication** for agent-to-agent communication
- **Credential rotation:** Documented rotation schedules and procedures

#### Session Security
- **Session timeout:** Documented timeout periods
- **Concurrent session limits:** Documented limits per identity type
- **Session termination:** Documented termination procedures
- **Session integrity:** Tamper-evident session records

#### Secrets Handling
- **Secrets vaulting:** Division 9 secrets vault
- **Credential rotation:** Documented rotation schedules per Division 9
- **Secret scanning:** Regular scanning of code and configuration
- **Secret rotation on compromise:** Immediate rotation on suspected compromise
- **Secret access logging:** All secret access logged and audited

#### Network Restrictions
- **Firewall rules:** Documented per Division 06 (Cloudflare) and Division 07 (Vercel)
- **Egress restrictions:** Documented outbound connection policies
- **Ingress restrictions:** Documented inbound connection policies
- **Network segmentation:** Documented per Division 05

#### Audit Records
- **Audit event logging:** All security events logged with identity, action, timestamp, outcome
- **Audit retention:** Minimum 7 years or per regulatory requirement
- **Audit accessibility:** Accessible for internal and external audits
- **Audit integrity:** Tamper-evident audit records

#### Secure Configuration
- **Baseline configurations:** Documented per system component
- **Configuration hardening:** Documented hardening procedures
- **Configuration drift detection:** Documented detection procedures
- **Configuration management:** Documented change procedures

#### Threat Modelling
- **Threat categories:** All 27 categories from Division 05 specification
- **Risk assessment:** Documented per threat category
- **Mitigation strategies:** Documented per threat category
- **Residual risks:** Documented per threat category
- **Threat model review:** Documented review schedule

#### Security Verification
- **Security scanning:** Regular scanning for vulnerabilities
- **Penetration testing:** Documented penetration testing schedule
- **Security headers:** Documented required HTTP headers
- **HTTPS enforcement:** Enforced for all external connections
- **Dependency scanning:** Regular scanning of third-party components

### 8.4 Engineering Standards

#### Repository Organisation
- **Directory structure:** Standardised per Division 13 (Dev Spaces)
- **Code ownership:** Documented per component
- **Change isolation:** Documented per component
- **Branch strategy:** Gitflow or trunk-based development as applicable
- **Pull request requirements:** Minimum review count and type

#### Code Ownership
- **Component ownership:** Documented per component
- **Change ownership:** Documented per change
- **Accountability:** Clear accountability for all code changes

#### Change Isolation
- **Feature branches:** Short-lived branches for feature development
- **Feature flags:** Documented feature flag policy
- **Merge requirements:** Minimum review count and type
- **Merge conflicts:** Documented resolution procedures

#### Documentation
- **API documentation:** 100% coverage required
- **Architecture decisions:** Recorded in Architecture Decision Register
- **Change logs:** All changes logged with identity, timestamp, and rationale
- **Wiki/documentation:** Current and up-to-date status

#### Code Review Evidence
- **Review checklist:** Minimum checklist items (requirement coverage, security, testing, quality)
- **Reviewer identity:** Every reviewer explicitly identified
- **Review depth:** Appropriate depth based on change risk
- **Review tracking:** All reviews auditable; feedback incorporated or documented as rejected
- **Code review governance:** Division 21 (governance) defines review policies and requirements

#### Automated Validation where Available
- **Static code analysis:** Enabled for all repositories
- **Security scanning:** Regular scanning for known vulnerabilities
- **Quality gates:** Fail build on quality gate failures
- **Automated testing:** Unit, integration, and E2E test suites

#### Dependency Management
- **Dependency versions:** Pinned versions with regular review
- **Vulnerability scanning:** Regular scanning of dependencies
- **Licence compliance:** Documented licence compliance status
- **Dependency updates:** Controlled update process with testing before production

#### Build Integrity
- **Build reproducibility:** Documented build process
- **Build signing:** Documented build signing procedures
- **Artifact signing:** All build artifacts cryptographically signed
- **Build traceability:** Traceable from source to production artifact

#### Commit Discipline
- **Commit messages:** Conventional commit format
- **Commit size:** Small, focused commits
- **Commit frequency:** Regular, incremental commits
- **Commit signing:** Signed commits where applicable

#### Release Traceability
- **Release tags:** Versioned release tags
- **Release notes:** Documented release notes
- **Release artefacts:** Signed and tracked artefacts
- **Release notes:** Documented change summary, migration guide, deprecations

### 8.5 Observability Standards

#### Logs
- **Structured logs:** JSON format with consistent schema
- **Log levels:** Debug, Info, Warning, Error, Fatal
- **Log retention:** Per policy (minimum 12 months; 3 years for trend analysis)
- **Log aggregation:** Centralised log aggregation with search and filtering
- **Log correlation:** Correlation IDs for distributed tracing

#### Metrics
- **Metric naming:** `bl_<category>_<metric>` convention
- **Metric types:** Counter, Gauge, Histogram, Summary
- **Metric retention:** Per policy (minimum 12 months; 3 years for trend analysis)
- **Metric aggregation:** Per division, per environment, overall
- **Metric sharing:** Per access control policies

#### Distributed Tracing
- **Trace IDs:** Unique identifiers per request
- **Span IDs:** Per operation within request
- **Trace propagation:** Through all services and divisions
- **Trace retention:** Per policy (minimum 12 months)
- **Trace visualisation:** Compatible with Jaeger/Tempo/Similar

#### Health Checks
- **Health check endpoint:** `/health` or `/status`
- **Health check frequency:** Configurable periodic checks
- **Health check responses:** `200 OK` or `503 Service Unavailable`
- **Dependency checks:** Database, external services, caches
- **Health aggregation:** System-level health assessment

#### Alerts
- **Alert rules:** Documented per metric/threshold
- **Alert severity:** Info, Warning, Critical, Emergency
- **Alert routing:** Per division and on-call rotation
- **Alert acknowledgement:** Must be acknowledged within defined timeframes
- **Alert deduplication:** Suppress repeated alerts within window

#### Incident Records
- **Incident report structure:** Incident ID, description, timeline, resolution, post-mortem
- **Incident retention:** Minimum 7 years or per regulatory requirement
- **Incident classification:** Critical, High, Medium, Low
- **Incident escalation:** Documented escalation procedures
- **Post-mortem documentation:** Required for Critical and High incidents

#### Operational Events
- **Event structure:** Standardised event format
- **Event retention:** Per policy (minimum 12 months)
- **Event publishing:** Per division access control policies
- **Event correlation:** Correlation with other event systems

#### Service Status
- **Service status page:** Public or internal status page
- **Status indicators:** Operational, Degraded, Outage
- **Status update frequency:** Per division policy
- **Status history:** Retained per policy

### 8.5 Observability (Continued)

#### Backups
- **Backup types:** Full, incremental, differential as appropriate
- **Backup frequency:** Per Division 3 retention policy
- **Backup verification:** Documented verification procedures
- **Backup storage:** Per Division 3 geographic and redundancy requirements
- **Backup restoration:** Documented restoration procedures

#### Disaster Recovery
- **Disaster recovery plan:** Documented per Division 21
- **DR drill schedule:** Documented drill schedule
- **DR test results:** Documented results and lessons learned
- **RTO and RPO:** Per Division 20 specifications

#### Capacity Management
- **Capacity planning:** Per division and overall system
- **Resource forecasting:** Per division and overall system
- **Growth projections:** Documented per division and overall system

#### Resource Optimisation
- **Cost attribution:** Per division and overall system
- **Free-tier Maximisation:** Per specification §3.4
- **Resource right-sizing:** Per actual usage patterns
- **Waste elimination:** Identify and eliminate unused resources

---
*Engineering Standards established for Phase 001*