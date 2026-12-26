-- Blackline Digital Canonical Data Model (Division 03)
-- Logical schema definition only. Coordinate with Division 02 before
-- implementing database-specific schemas or migrations.
-- UDR-001 (database provider selection) is unresolved; no provider is selected
-- or provisioned in Phase 003. No database is created or migrated here.
--
-- Dialect notes: PostgreSQL-compatible UUID/JSONB/TIMESTAMPTZ syntax is used
-- as a logical notation only. Actual DDL must be adapted to the selected
-- provider once UDR-001 is resolved.

-- ---------------------------------------------------------------------------
-- Core platform entities (owned by Division 02; Division 03 coordinates)
-- ---------------------------------------------------------------------------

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
    supported_interfaces JSONB NOT NULL DEFAULT '[]'::jsonb,
    registered_capabilities JSONB NOT NULL DEFAULT '[]'::jsonb,
    dependencies JSONB NOT NULL DEFAULT '[]'::jsonb,
    health_check_reference VARCHAR(500),
    operational_status VARCHAR(20) NOT NULL DEFAULT 'operational',
    registration_timestamp TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    last_heartbeat TIMESTAMPTZ,
    metadata_version INTEGER NOT NULL DEFAULT 1,
    lifecycle_state VARCHAR(30) NOT NULL DEFAULT 'Registered',
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    deleted_at TIMESTAMPTZ NULL
);

CREATE TABLE IF NOT EXISTS service_capabilities (
    capability_id UUID PRIMARY KEY,
    service_id UUID NOT NULL REFERENCES platform_services(service_id) ON DELETE RESTRICT,
    capability_name VARCHAR(100) NOT NULL,
    activation_state VARCHAR(20) NOT NULL DEFAULT 'inactive',
    environment VARCHAR(20) NOT NULL,
    activation_history JSONB NOT NULL DEFAULT '[]'::jsonb,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS service_dependencies (
    dependency_id UUID PRIMARY KEY,
    service_id UUID NOT NULL REFERENCES platform_services(service_id) ON DELETE RESTRICT,
    depends_on_service_id UUID NOT NULL REFERENCES platform_services(service_id) ON DELETE RESTRICT
);

-- ---------------------------------------------------------------------------
-- Organisation entities (owned by Division 01 / 16)
-- ---------------------------------------------------------------------------

CREATE TABLE IF NOT EXISTS organisations (
    organisation_id UUID PRIMARY KEY,
    name VARCHAR(200) NOT NULL,
    legal_name VARCHAR(200),
    country VARCHAR(2),
    established DATE,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    deleted_at TIMESTAMPTZ NULL
);

CREATE TABLE IF NOT EXISTS departments (
    department_id UUID PRIMARY KEY,
    organisation_id UUID NOT NULL REFERENCES organisations(organisation_id) ON DELETE RESTRICT,
    parent_department_id UUID NULL REFERENCES departments(department_id) ON DELETE RESTRICT,
    name VARCHAR(200) NOT NULL,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    deleted_at TIMESTAMPTZ NULL
);

CREATE TABLE IF NOT EXISTS teams (
    team_id UUID PRIMARY KEY,
    department_id UUID NOT NULL REFERENCES departments(department_id) ON DELETE RESTRICT,
    name VARCHAR(200) NOT NULL,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    deleted_at TIMESTAMPTZ NULL
);

-- ---------------------------------------------------------------------------
-- Workforce entities (owned by Division 04; data contracts referenced here)
-- ---------------------------------------------------------------------------

CREATE TABLE IF NOT EXISTS workers (
    worker_id UUID PRIMARY KEY,
    organisation_id UUID NOT NULL REFERENCES organisations(organisation_id) ON DELETE RESTRICT,
    email VARCHAR(255) NOT NULL,
    status VARCHAR(30) NOT NULL DEFAULT 'active', -- active, suspended, departed, unavailable
    department_id UUID NULL REFERENCES departments(department_id) ON DELETE RESTRICT,
    role_id UUID NULL,
    supervisor_id UUID NULL REFERENCES workers(worker_id) ON DELETE RESTRICT,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    deleted_at TIMESTAMPTZ NULL
);

-- ---------------------------------------------------------------------------
-- Client entities (owned by Division 17)
-- ---------------------------------------------------------------------------

CREATE TABLE IF NOT EXISTS clients (
    client_id UUID PRIMARY KEY,
    organisation_id UUID NOT NULL REFERENCES organisations(organisation_id) ON DELETE RESTRICT,
    name VARCHAR(200) NOT NULL,
    external_identity_reference VARCHAR(200) NOT NULL, -- Division 04 external principal
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    deleted_at TIMESTAMPTZ NULL
);

-- ---------------------------------------------------------------------------
-- Project entities (owned by Division 17)
-- ---------------------------------------------------------------------------

CREATE TABLE IF NOT EXISTS projects (
    project_id UUID PRIMARY KEY,
    client_id UUID NOT NULL REFERENCES clients(client_id) ON DELETE RESTRICT,
    name VARCHAR(200) NOT NULL,
    status VARCHAR(30) NOT NULL DEFAULT 'draft',
    type_id UUID NULL,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    deleted_at TIMESTAMPTZ NULL
);

-- ---------------------------------------------------------------------------
-- Commercial and financial entities (owned by Division 18)
-- Payments disabled until explicitly authorised (ADR-007).
-- ---------------------------------------------------------------------------

CREATE TABLE IF NOT EXISTS service_catalogue (
    catalogue_id UUID PRIMARY KEY,
    name VARCHAR(200) NOT NULL,
    description TEXT,
    classification VARCHAR(20) NOT NULL DEFAULT 'Internal'
);

CREATE TABLE IF NOT EXISTS invoices (
    invoice_id UUID PRIMARY KEY,
    order_id UUID NULL,
    amount_cents BIGINT NOT NULL,
    status VARCHAR(30) NOT NULL DEFAULT 'draft',
    due_date DATE NULL,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Financial history is append-only: historical values are never overwritten.
CREATE TABLE IF NOT EXISTS payment_records (
    payment_id UUID PRIMARY KEY,
    invoice_id UUID NOT NULL REFERENCES invoices(invoice_id) ON DELETE RESTRICT,
    amount_cents BIGINT NOT NULL,
    status VARCHAR(30) NOT NULL DEFAULT 'pending', -- payment provider inactive until authorised
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- ---------------------------------------------------------------------------
-- Outbox table (Division 03 owns data model; coordinated with Division 02 event API)
-- ---------------------------------------------------------------------------

CREATE TABLE IF NOT EXISTS outbox_events (
    outbox_id UUID PRIMARY KEY,
    aggregate_type VARCHAR(100) NOT NULL,
    aggregate_id UUID NOT NULL,
    event_type VARCHAR(200) NOT NULL,
    event_payload JSONB NOT NULL,
    occurred_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    published_at TIMESTAMPTZ NULL,
    publication_state VARCHAR(30) NOT NULL DEFAULT 'PENDING', -- PENDING, PUBLISHED, FAILED
    retry_count INTEGER NOT NULL DEFAULT 0,
    last_error TEXT NULL,
    next_retry_at TIMESTAMPTZ NULL,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_outbox_state_retry ON outbox_events(publication_state, next_retry_at);
CREATE INDEX IF NOT EXISTS idx_outbox_aggregate ON outbox_events(aggregate_type, aggregate_id);

-- ---------------------------------------------------------------------------
-- Indexes
-- ---------------------------------------------------------------------------

CREATE INDEX IF NOT EXISTS idx_platform_services_division ON platform_services(owning_division);
CREATE INDEX IF NOT EXISTS idx_platform_services_environment ON platform_services(environment);
CREATE INDEX IF NOT EXISTS idx_service_capabilities_service ON service_capabilities(service_id);
CREATE INDEX IF NOT EXISTS idx_workers_organisation ON workers(organisation_id);
CREATE INDEX IF NOT EXISTS idx_workers_status ON workers(status);
CREATE INDEX IF NOT EXISTS idx_clients_organisation ON clients(organisation_id);
CREATE INDEX IF NOT EXISTS idx_projects_client ON projects(client_id);
CREATE INDEX IF NOT EXISTS idx_invoices_order ON invoices(order_id);
CREATE INDEX IF NOT EXISTS idx_payment_records_invoice ON payment_records(invoice_id);

-- ---------------------------------------------------------------------------
-- Notes
-- ---------------------------------------------------------------------------
-- 1. This file is logical DDL notation only. It is not executed against any
--    provider in Phase 003 (no provider selected; UDR-001 unresolved).
-- 2. Soft deletion via `deleted_at` is the default for authoritative records.
-- 3. Cascading deletion is avoided for financial, security, audit, or legally
--    significant history (ON DELETE RESTRICT used throughout).
-- 4. No plaintext secrets are stored in any table (Division 09 boundary).
