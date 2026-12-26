-- Blackline Digital Core Platform Data Model (Division 02)
-- Logical schema definition only. Coordinate with Division 03 before
-- implementing database-specific schemas or migrations.
-- No database is provisioned or migrated as part of Phase 002.

CREATE TABLE IF NOT EXISTS platform_services (
    service_id UUID PRIMARY KEY,
    service_name VARCHAR(100) NOT NULL,
    service_type VARCHAR(50) NOT NULL,
    description VARCHAR(500),
    owning_division VARCHAR(2) NOT NULL CHECK (owning_division ~ '^(0[1-9]|1[0-9]|2[0-2])$'),
    responsible_module VARCHAR(100) NOT NULL,
    version VARCHAR(50) NOT NULL,
    environment VARCHAR(20) NOT NULL CHECK (environment IN ('development','testing','staging','production')),
    service_identity TEXT NOT NULL,
    operational_status VARCHAR(20) NOT NULL DEFAULT 'operational',
    registration_timestamp TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    last_heartbeat TIMESTAMPTZ,
    metadata_version INTEGER NOT NULL DEFAULT 1,
    lifecycle_state VARCHAR(30) NOT NULL DEFAULT 'Registered'
);

CREATE TABLE IF NOT EXISTS service_capabilities (
    capability_id UUID PRIMARY KEY,
    service_id UUID NOT NULL REFERENCES platform_services(service_id),
    capability_name VARCHAR(100) NOT NULL,
    activation_state VARCHAR(20) NOT NULL DEFAULT 'inactive',
    environment VARCHAR(20) NOT NULL,
    activation_history JSONB NOT NULL DEFAULT '[]'::jsonb
);

CREATE TABLE IF NOT EXISTS service_dependencies (
    dependency_id UUID PRIMARY KEY,
    service_id UUID NOT NULL REFERENCES platform_services(service_id),
    depends_on_service_id UUID NOT NULL REFERENCES platform_services(service_id)
);

CREATE TABLE IF NOT EXISTS platform_configurations (
    config_key VARCHAR(200) PRIMARY KEY,
    value TEXT NOT NULL,
    category VARCHAR(50) NOT NULL,
    environment VARCHAR(20) NOT NULL,
    classification VARCHAR(20) NOT NULL DEFAULT 'Internal',
    version VARCHAR(50) NOT NULL DEFAULT '1.0',
    activation_timestamp TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS feature_definitions (
    feature_id UUID PRIMARY KEY,
    feature_name VARCHAR(100) NOT NULL,
    description TEXT,
    version VARCHAR(50) NOT NULL DEFAULT '1.0'
);

CREATE TABLE IF NOT EXISTS capability_states (
    state_id UUID PRIMARY KEY,
    feature_id UUID NOT NULL REFERENCES feature_definitions(feature_id),
    environment VARCHAR(20) NOT NULL,
    scope VARCHAR(100),
    active BOOLEAN NOT NULL DEFAULT FALSE,
    activation_history JSONB NOT NULL DEFAULT '[]'::jsonb
);

CREATE TABLE IF NOT EXISTS platform_events (
    event_id UUID PRIMARY KEY,
    event_name VARCHAR(200) NOT NULL,
    schema_version VARCHAR(50) NOT NULL,
    producer_identity TEXT NOT NULL,
    timestamp TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    correlation_id VARCHAR(200),
    causation_id VARCHAR(200),
    environment VARCHAR(20) NOT NULL,
    payload_classification VARCHAR(20) NOT NULL DEFAULT 'Internal',
    payload JSONB NOT NULL
);

CREATE TABLE IF NOT EXISTS event_subscriptions (
    subscription_id UUID PRIMARY KEY,
    event_name VARCHAR(200) NOT NULL,
    consumer_identity TEXT NOT NULL,
    environment VARCHAR(20) NOT NULL
);

CREATE TABLE IF NOT EXISTS workflow_definitions (
    workflow_id UUID PRIMARY KEY,
    workflow_name VARCHAR(100) NOT NULL,
    version VARCHAR(50) NOT NULL DEFAULT '1.0',
    environment VARCHAR(20) NOT NULL
);

CREATE TABLE IF NOT EXISTS workflow_executions (
    execution_id UUID PRIMARY KEY,
    workflow_id UUID NOT NULL REFERENCES workflow_definitions(workflow_id),
    state VARCHAR(30) NOT NULL DEFAULT 'Draft',
    started_at TIMESTAMPTZ,
    completed_at TIMESTAMPTZ
);

CREATE TABLE IF NOT EXISTS emergency_control_records (
    control_id UUID PRIMARY KEY,
    initiating_identity TEXT NOT NULL,
    target TEXT NOT NULL,
    reason TEXT NOT NULL,
    scope VARCHAR(100) NOT NULL,
    timestamp TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    result VARCHAR(100) NOT NULL,
    recovery_requirements TEXT
);

CREATE INDEX IF NOT EXISTS idx_service_owning_division ON platform_services(owning_division);
CREATE INDEX IF NOT EXISTS idx_service_environment ON platform_services(environment);
CREATE INDEX IF NOT EXISTS idx_service_identity ON platform_services(service_identity);
CREATE INDEX IF NOT EXISTS idx_capability_service ON service_capabilities(service_id);
CREATE INDEX IF NOT EXISTS idx_config_environment ON platform_configurations(environment);
CREATE INDEX IF NOT EXISTS idx_event_producer ON platform_events(producer_identity);
CREATE INDEX IF NOT EXISTS idx_event_timestamp ON platform_events(timestamp);
CREATE INDEX IF NOT EXISTS idx_workflow_execution_workflow ON workflow_executions(workflow_id);
