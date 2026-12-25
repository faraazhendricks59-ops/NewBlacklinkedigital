# Observability Standards

## Log Standards

### Log Structure
- **Structured logs:** JSON format with consistent schema across all services
- **Log levels:** Debug, Info, Warning, Error, Fatal with consistent meaning
- **Log correlation IDs:** Unique identifiers per request tracing through all services
- **Log retention:** Minimum 12 months; 3 years for trend analysis per Division 20

### Log Categories
- **Application logs:** Application-level events and errors
- **System logs:** Infrastructure-level events and errors
- **Security logs:** Authentication, authorisation, and security events
- **Audit logs:** Tamper-evident audit events per Audit and Evidence Policy
- **Agent logs:** Agent execution events and outcomes
- **Infrastructure logs:** Cloudflare, Vercel, and infrastructure events

### Log Shipping
- **Centralised aggregation:** All logs shipped to central log store
- **Shippint frequency:** Configurable per service, default every 30 seconds
- **Log compression:** Gzip or equivalent compression enabled
- **Log shipping reliability:** At-least-once delivery guarantee
- **Log shipping failures:** Documented failure procedures and retry logic

### Log Search and Filtering
- **Full-text search:** Across all log fields
- **Field-level filtering:** Filter by log level, source, correlation ID, etc.
- **Time-range filtering:** Filter by timestamp range
- **Log grouping:** Group by service, division, or custom labels

## Metrics Standards

### Metric Naming Convention
- **Namespace:** `bl_<division>_<metric>` convention
- **Metric types:** Counter, Gauge, Histogram, Summary
- **Label set:** Consistent label set per metric definition
- **Metric retention:** Minimum 12 months; 3 years for trend analysis per Division 20

### Metric Categories
- **Application metrics:** Request rate, error rate, response time
- **Infrastructure metrics:** CPU, memory, storage, network usage
- **Business metrics:** Transaction count, revenue, user count
- **Agent metrics:** Execution count, success rate, error rate, budget usage
- **Infrastructure metrics:** CPU utilisation, memory utilisation, disk I/O, network I/O

### Metric Retention
- **Minimum retention:** 12 months per policy
- **Extended retention:** 3 years for trend analysis per Division 20
- **Tiered retention:** Hot data (first 30 days), Warm data (next 6 months), Cold data (remaining period)

### Metric Aggregation
- **Per-division metrics:** Per division metrics per Division responsibilities
- **Overall metrics:** Overall system metrics
- **Environment metrics:** Per environment (development, staging, production)
- **Time aggregation:** Per minute, hour, day, month as configured

## Tracing Standards

### Trace Structure
- **Trace ID:** Unique identifier per request
- **Span ID:** Per operation within request
- **Parent ID:** Per child span within request
- **Start time:** Request start timestamp
- **End time:** Request end timestamp
- **Annotations:** Key-value annotations per span
- **Links:** Cross-request links for correlated analysis

### Tracing Standards
- **Trace propagation:** Through all services and divisions
- **Span duration:** Nanosecond precision where practical
- **Annotation keys:** Standardised annotation keys per domain
- **Link propagation:** Cross-request links for correlated analysis
- **Trace retention:** Per policy (minimum 12 months; 3 years for trend analysis per Division 20)

### Trace Visualisation
- **Compatible with:** Jaeger, Tempo, or similar tracing systems
- **Trace visualisation:** Per division and overall system
- **Trace retention:** Per policy (minimum 12 months; 3 years for trend analysis per Division 20)
- **Trace sharing:** Per access control policies per Division 04

### Metric and Trace Standards by Division

#### Division 01: System Requirements Standards
- **Metrics:** Requirement coverage, priority distribution, status distribution
- **Traces:** Requirement flow through system, dependency flow

#### Division 02: Core Platform Standards
- **Metrics:** Service health, dependency health, feature flag status
- **Traces:** Service call chains, dependency chains

#### Division 03: Data Architecture Standards
- **Metrics:** Query performance, data integrity checks, backup status
- **Traces:** Data flow queries, migration executions

#### Division 05: Security Standards
- **Metrics:** Security events, threat detection rates, incident counts
- **Traces:** Security event flow, incident response flow

#### Division 06: Cloudflare Standards
- **Metrics:** DNS resolution time, WAF events, Worker invocations, Queue throughput
- **Traces:** Edge request flow, Worker invocation flow, Queue message flow

#### Division 07: Vercel Standards
- **Metrics:** Build time, deployment success rate, deployment frequency, error rate
- **Traces:** Deployment flow, preview environment flow

#### Division 10: Agent OS Standards
- **Metrics:** Agent execution count, success rate, error rate, budget usage
- **Traces:** Agent execution flow, task delegation flow

#### Division 13: Dev Spaces Standards
- **Metrics:** Workspace creation count, workspace duration, resource usage, snapshot count
- **Traces:** Workspace creation flow, snapshot flow, recovery flow

#### Division 20: Observability Standards
- **Metrics:** System-wide metrics, reliability metrics, SLO metrics
- **Traces:** System-wide trace, incident flow, recovery flow

## Tracing Standards by Division

### Division 01: System Requirements Standards
- **Trace propagation:** Requirement flow through system, dependency flow
- **Trace retention:** Per policy (minimum 12 months)

#### Division 02: Core Platform Standards
- **Trace propagation:** Service call chains, dependency chains
- **Trace retention:** Per policy (minimum 12 months)

#### Division 05: Security Standards
- **Trace propagation:** Security event flow, incident response flow
- **Trace retention:** Minimum 7 years or per regulatory requirement

#### Division 10: Agent OS Standards
- **Trace propagation:** Agent execution flow, task delegation flow
- **Trace retention:** Minimum 7 years or per regulatory requirement

#### Division 20: Observability Standards
- **Trace propagation:** System-wide trace, incident flow, recovery flow
- **Trace retention:** Minimum 12 months; 3 years for trend analysis per Division 20

## Alerting Standards

### Alert Rules
- **Alert rules:** Documented per metric/threshold per Division 20
- **Alert severity:** Info, Warning, Critical, Emergency per Division 20
- **Alert routing:** Per division and on-call rotation per Division 20
- **Alert acknowledgement:** Must be acknowledged within defined timeframes per Division 20
- **Alert deduplication:** Suppress repeated alerts within window per Division 20

### Alert Management
- **Alert routing:** Per division and on-call rotation per Division 20
- **Alert acknowledgement:** Must be acknowledged within defined timeframes per Division 20
- **Alert deduplication:** Suppress repeated alerts within window per Division 20
- **Alert fatigue prevention:** Documented per Division 20

### Incident Management Standards

#### Incident Structure
- **Incident ID:** Unique identifier per incident
- **Incident description:** Structured description of incident
- **Incident timeline:** Timeline of events during incident
- **Incident resolution:** Resolution description and outcomes
- **Incident post-mortem:** Post-mortem documentation per Division 21

#### Incident Management Workflow
- **Incident detection:** Documented detection procedures per Division 20
- **Incident triage:** Documented triage procedures per Division 20
- **Incident response:** Documented response procedures per Division 20
- **Incident resolution:** Documented resolution procedures per Division 20
- **Incident post-mortem:** Documented post-mortem per Division 21

#### Incident Classification
- **Critical:** Service-wide outage, security breach
- **High:** Significant functionality impaired
- **Medium:** Limited functionality impaired
- **Low:** Minor inconvenience, no impact on core functionality

#### Incident Post-Mortem
- **Post-mortem documentation:** Required for Critical and High incidents per Division 21
- **Post-mortem timeline:** Within 7 days of incident resolution per Division 21
- **Post-mortem components:** Root cause analysis, actions taken, prevention measures
- **Post-mortem review:** Review by Division 21 governance board

## Observability Standards by Division

### Division 01: System Requirements Standards
- **Metrics:** Requirement coverage, priority distribution, status distribution
- **Logs:** Requirement change events, status change events
- **Traces:** Requirement flow through system, dependency flow

#### Division 02: Core Platform Standards
- **Metrics:** Service health, dependency health, feature flag status
- **Logs:** Service health events, dependency health events
- **Traces:** Service call chains, dependency chains

#### Division 05: Security Standards
- **Metrics:** Security events, threat detection rates, incident counts
- **Logs:** Security events, authorisation events, failed authentication events
- **Traces:** Security event flow, incident response flow

#### Division 10: Agent OS Standards
- **Metrics:** Agent execution count, success rate, error rate, budget usage
- **Logs:** Agent execution events, task delegation events
- **Traces:** Agent execution flow, task delegation flow

#### Division 13: Dev Spaces Standards
- **Metrics:** Workspace creation count, workspace duration, resource usage, snapshot count
- **Logs:** Workspace creation events, snapshot events
- **Traces:** Workspace creation flow, snapshot flow, recovery flow

#### Division 20: Observability Standards
- **Metrics:** System-wide metrics, reliability metrics, SLO metrics
- **Logs:** System-wide logs, incident events, audit events
- **Traces:** System-wide trace, incident flow, recovery flow

## Observability Standards by Phase

### Phase 001 — Foundation
- **Logs:** Basic structured logging enabled
- **Metrics:** Basic metric collection enabled
- **Traces:** Basic trace enabled for critical paths
- **Alerts:** Basic alert rules enabled for critical services

### Phase 010 — Foundation Complete
- **Logs:** Full structured logging enabled
- **Metrics:** Full metric collection enabled
- **Traces:** Full trace enabled for all services
- **Alerts:** Full alert rules enabled for all services

### Phase 020 — Foundation Complete
- **Logs:** Full observability logging enabled
- **Metrics:** Full observability metric collection enabled
- **Traces:** Full observability trace enabled
- **Alerts:** Full alert rules enabled for all services and divisions

### Phase 050 — Foundation Complete
- **Logs:** Full observability logging enabled across all divisions
- **Metrics:** Full observability metric collection enabled across all divisions
- **Traces:** Full observability trace enabled across all divisions
- **Alerts:** Full alert rules enabled for all services and divisions

## Observability Standards by Division (Detailed)

### Division 01: System Requirements Standards
- **Metrics:** Requirement coverage, priority distribution, status distribution
- **Logs:** Requirement change events, status change events
- **Traces:** Requirement flow through system, dependency flow

### Division 02: Core Platform Standards
- **Metrics:** Service health, dependency health, feature flag status
- **Logs:** Service health events, dependency health events
- **Traces:** Service call chains, dependency chains

#### Division 05: Security Standards
- **Metrics:** Security events, threat detection rates, incident counts
- **Logs:** Security events, authorisation events, failed authentication events
- **Traces:** Security event flow, incident response flow

#### Division 10: Agent OS Standards
- **Metrics:** Agent execution count, success rate, error rate, budget usage
- **Logs:** Agent execution events, task delegation events
- **Traces:** Agent execution flow, task delegation flow

#### Division 13: Dev Spaces Standards
- **Metrics:** Workspace creation count, workspace duration, resource usage, snapshot count
- **Logs:** Workspace creation events, snapshot events
- **Traces:** Workspace creation flow, snapshot flow, recovery flow

#### Division 20: Observability Standards
- **Metrics:** System-wide metrics, reliability metrics, SLO metrics
- **Logs:** System-wide logs, incident events, audit events
- **Traces:** System-wide trace, incident flow, recovery flow

## Observability Standards by Division (Detailed continued)

### Division 03: Data Architecture Standards
- **Metrics:** Query performance, data integrity checks, backup status
- **Logs:** Query events, integrity check events, backup events
- **Traces:** Data flow queries, migration executions

#### Division 03: Data Architecture Standards (continued)
- **Metrics:** Data transfer rates, storage utilisation, backup status
- **Logs:** Data transfer events, integrity check events, backup events
- **Traces:** Data flow queries, migration executions

#### Division 03: Data Architecture Standards (continued)
- **Metrics:** Data transfer rates, storage utilisation, backup status
- **Logs:** Data transfer events, integrity check events, backup events
- **Traces:** Data flow queries, migration executions

#### Division 06: Cloudflare Standards
- **Metrics:** DNS resolution time, WAF events, Worker invocations, Queue throughput
- **Logs:** DNS events, WAF events, Worker invocations, Queue events
- **Traces:** Edge request flow, Worker invocation flow, Queue message flow

#### Division 07: Vercel Standards
- **Metrics:** Build time, deployment success rate, deployment frequency, error rate
- **Logs:** Build events, deployment events
- **Traces:** Deployment flow, preview environment flow

#### Division 19: Knowledge, Research and AI Intelligence Standards
- **Metrics:** Search queries, knowledge base hits, AI model usage, AI model performance
- **Logs:** Search events, knowledge base events, AI model events
- **Traces:** Search flow, knowledge base flow, AI model flow

#### Division 18: Commercial and Financial Systems Standards
- **Metrics:** Transaction count, revenue, expense count, payment success rate
- **Logs:** Transaction events, payment events
- **Traces:** Transaction flow, payment flow

#### Division 19: Knowledge, Research and AI Intelligence Standards
- **Metrics:** Search queries, knowledge base hits, AI model usage, AI model performance
- **Logs:** Search events, knowledge base events, AI model events
- **Traces:** Search flow, knowledge base flow, AI model flow

#### Division 20: Observability Standards
- **Metrics:** System-wide metrics, reliability metrics, SLO metrics
- **Logs:** System-wide logs, incident events, audit events
- **Traces:** System-wide trace, incident flow, recovery flow

## Observability Standards Summary

### Core Principles
- **Structured logs:** JSON format with consistent schema
- **Metrics:** Standardised naming and retention
- **Traces:** Distributed tracing with correlation IDs
- **Alerts:** Documented per threshold per Division 20
- **Incidents:** Documented per Division 21
- **Backups:** Per Division 3 retention policy
- **Observability:** Full-stack observability from application to infrastructure

### Implementation Standards
- **Instrumentation:** All services must instrument per standards
- **Compatibility:** Compatible with Jaeger/Tempo for tracing
- **Log forwarder:** Filebeat/Vector/equivalent for log shipping
- **Metric exporter:** Prometheus client libraries where practical
- **Trace exporter:** OpenTelemetry where practical

### Observability Standards Enforcement
- **Enforcement:** Documented per Division 21 governance
- **Compliance:** Documented per Division 21 governance
- **Non-compliance:** Documented per Division 21 governance
- **Quarterly review:** Documented per Division 21 governance

---
*Observability Standards established for Phase 001*