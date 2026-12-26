-- Blackline Digital Security Data Model (Division 05)
-- Logical schema definition only. Coordinate with Division 03 before
-- implementing database-specific schemas or migrations.
-- UDR-001 (database provider selection) is unresolved; no provider is selected
-- or provisioned in Phase 005. No database is created or migrated here.
--
-- Dialect notes: PostgreSQL-compatible UUID/JSONB/TIMESTAMPTZ syntax is used
-- as a logical notation only. Actual DDL must be adapted to the selected
-- provider once UDR-001 is resolved.

-- ---------------------------------------------------------------------------
-- Security policy decisions
-- ---------------------------------------------------------------------------

CREATE TABLE IF NOT EXISTS security_policy_decisions (
    decision_id UUID PRIMARY KEY,
    timestamp TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    principal_identity TEXT NOT NULL,
    principal_type VARCHAR(30) NOT NULL CHECK (principal_type IN ('owner','worker','client','agent','service','integration','infrastructure')),
    role VARCHAR(100),
    permission VARCHAR(200),
    requested_action TEXT NOT NULL,
    resource_identifier TEXT NOT NULL,
    resource_classification VARCHAR(30) NOT NULL CHECK (resource_classification IN ('Public','Internal','Confidential','Restricted','Highly restricted')),
    project VARCHAR(200),
    environment VARCHAR(20) NOT NULL CHECK (environment IN ('development','testing','staging','production')),
    ownership TEXT,
    session_trust VARCHAR(100),
    device_trust VARCHAR(100),
    request_origin TEXT,
    risk_level VARCHAR(20) NOT NULL CHECK (risk_level IN ('Low','Medium','High','Critical')),
    time_restrictions JSONB NOT NULL DEFAULT '{}'::jsonb,
    approval_requirements JSONB NOT NULL DEFAULT '[]'::jsonb,
    delegation_context JSONB NOT NULL DEFAULT '{}'::jsonb,
    agent_execution_scope TEXT,
    budget_constraints JSONB NOT NULL DEFAULT '{}'::jsonb,
    outcome VARCHAR(50) NOT NULL CHECK (outcome IN ('Allow','Deny','Require additional verification','Require human approval','Restrict scope','Require step-up authentication','Escalate for security review')),
    reason TEXT NOT NULL,
    correlation_id UUID,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- ---------------------------------------------------------------------------
-- Threat register
-- ---------------------------------------------------------------------------

CREATE TABLE IF NOT EXISTS threat_register (
    threat_id UUID PRIMARY KEY,
    threat_code VARCHAR(20) NOT NULL UNIQUE, -- e.g., SEC-THREAT-0001
    affected_asset TEXT NOT NULL,
    threat_category VARCHAR(50) NOT NULL CHECK (threat_category IN ('Spoofing','Tampering','Repudiation','Information disclosure','Denial of service','Elevation of privilege')),
    attack_preconditions TEXT NOT NULL,
    potential_impact TEXT NOT NULL,
    likelihood VARCHAR(20) NOT NULL CHECK (likelihood IN ('Low','Medium','High','Critical')),
    severity VARCHAR(20) NOT NULL CHECK (severity IN ('Low','Medium','High','Critical')),
    existing_controls TEXT,
    required_mitigations TEXT NOT NULL,
    verification_method TEXT NOT NULL,
    owner_division VARCHAR(2) NOT NULL CHECK (owner_division ~ '^(0[1-9]|1[0-9]|2[0-2])$'),
    status VARCHAR(30) NOT NULL DEFAULT 'Proposed', -- Proposed, Approved, Implemented, Verified, Deferred, Rejected
    residual_risk VARCHAR(20) NOT NULL CHECK (residual_risk IN ('Low','Medium','High','Critical')),
    review_date DATE NOT NULL,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- ---------------------------------------------------------------------------
-- Security audit events
-- ---------------------------------------------------------------------------

CREATE TABLE IF NOT EXISTS security_audit_events (
    event_id UUID PRIMARY KEY,
    timestamp TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    event_type VARCHAR(100) NOT NULL,
    initiating_principal TEXT NOT NULL,
    affected_identity TEXT,
    action TEXT NOT NULL,
    outcome TEXT NOT NULL,
    correlation_identifiers JSONB NOT NULL DEFAULT '[]'::jsonb,
    risk_level VARCHAR(20) NOT NULL CHECK (risk_level IN ('Low','Medium','High','Critical')),
    environment VARCHAR(20) NOT NULL CHECK (environment IN ('development','testing','staging','production')),
    resource_identifier TEXT,
    details JSONB NOT NULL DEFAULT '{}'::jsonb,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- ---------------------------------------------------------------------------
-- Security exceptions
-- ---------------------------------------------------------------------------

CREATE TABLE IF NOT EXISTS security_exceptions (
    exception_id UUID PRIMARY KEY,
    policy_id TEXT NOT NULL,
    principal_identity TEXT NOT NULL,
    resource_identifier TEXT NOT NULL,
    reason TEXT NOT NULL,
    granted_by TEXT NOT NULL,
    expires_at TIMESTAMPTZ NOT NULL,
    status VARCHAR(30) NOT NULL DEFAULT 'active', -- active, expired, revoked
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- ---------------------------------------------------------------------------
-- Indexes
-- ---------------------------------------------------------------------------

CREATE INDEX IF NOT EXISTS idx_security_policy_decisions_principal ON security_policy_decisions(principal_identity);
CREATE INDEX IF NOT EXISTS idx_security_policy_decisions_timestamp ON security_policy_decisions(timestamp);
CREATE INDEX IF NOT EXISTS idx_security_policy_decisions_outcome ON security_policy_decisions(outcome);
CREATE INDEX IF NOT EXISTS idx_threat_register_owner_division ON threat_register(owner_division);
CREATE INDEX IF NOT EXISTS idx_threat_register_status ON threat_register(status);
CREATE INDEX IF NOT EXISTS idx_threat_register_severity ON threat_register(severity);
CREATE INDEX IF NOT EXISTS idx_security_audit_events_timestamp ON security_audit_events(timestamp);
CREATE INDEX IF NOT EXISTS idx_security_audit_events_event_type ON security_audit_events(event_type);
CREATE INDEX IF NOT EXISTS idx_security_audit_events_initiating_principal ON security_audit_events(initiating_principal);
CREATE INDEX IF NOT EXISTS idx_security_audit_events_risk_level ON security_audit_events(risk_level);
CREATE INDEX IF NOT EXISTS idx_security_exceptions_expires_at ON security_exceptions(expires_at);
CREATE INDEX IF NOT EXISTS idx_security_exceptions_status ON security_exceptions(status);

-- ---------------------------------------------------------------------------
-- Notes
-- ---------------------------------------------------------------------------
-- 1. This file is logical DDL notation only. It is not executed against any
--    provider in Phase 005 (no provider selected; UDR-001 unresolved).
-- 2. No plaintext secrets are stored in any table (Division 09 boundary).
-- 3. Audit events are append-only and tamper-evident.
