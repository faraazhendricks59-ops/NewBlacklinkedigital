-- Blackline Digital Identity Data Model (Division 04)
-- Logical schema definition only. Coordinate with Division 03 before
-- implementing database-specific schemas or migrations.
-- UDR-001 (database provider selection) is unresolved; no provider is selected
-- or provisioned in Phase 004. No database is created or migrated here.
--
-- Dialect notes: PostgreSQL-compatible UUID/JSONB/TIMESTAMPTZ syntax is used
-- as a logical notation only. Actual DDL must be adapted to the selected
-- provider once UDR-001 is resolved.

-- ---------------------------------------------------------------------------
-- Principals / identities (owned by Division 04)
-- ---------------------------------------------------------------------------

CREATE TABLE IF NOT EXISTS identities (
    identity_id UUID PRIMARY KEY,
    principal_type VARCHAR(30) NOT NULL CHECK (principal_type IN ('owner','worker','client','agent','service','integration','infrastructure')),
    identity_name VARCHAR(200) NOT NULL,
    status VARCHAR(30) NOT NULL DEFAULT 'Pending', -- Pending, Invited, Active, Suspended, Locked, Revoked, Departed, Archived
    owning_division VARCHAR(2) NOT NULL CHECK (owning_division ~ '^(0[1-9]|1[0-9]|2[0-2])$'),
    environment VARCHAR(20) NOT NULL CHECK (environment IN ('development','testing','staging','production')),
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    deleted_at TIMESTAMPTZ NULL,
    version INTEGER NOT NULL DEFAULT 1,
    created_by UUID NULL,
    last_verified_at TIMESTAMPTZ NULL
);

-- ---------------------------------------------------------------------------
-- Authentication methods
-- ---------------------------------------------------------------------------

CREATE TABLE IF NOT EXISTS authentication_methods (
    auth_method_id UUID PRIMARY KEY,
    identity_id UUID NOT NULL REFERENCES identities(identity_id) ON DELETE RESTRICT,
    method_type VARCHAR(30) NOT NULL, -- password, totp, webauthn, oauth, phone
    credential_reference VARCHAR(500) NOT NULL, -- Reference to secret in Division 09, never plaintext
    is_primary BOOLEAN NOT NULL DEFAULT FALSE,
    verified_at TIMESTAMPTZ NULL,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    deleted_at TIMESTAMPTZ NULL
);

-- ---------------------------------------------------------------------------
-- Sessions
-- ---------------------------------------------------------------------------

CREATE TABLE IF NOT EXISTS sessions (
    session_id UUID PRIMARY KEY,
    identity_id UUID NOT NULL REFERENCES identities(identity_id) ON DELETE RESTRICT,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    last_activity TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    expiration TIMESTAMPTZ NOT NULL,
    absolute_lifetime TIMESTAMPTZ NOT NULL,
    device_metadata JSONB NOT NULL DEFAULT '{}'::jsonb,
    authentication_strength VARCHAR(30) NOT NULL,
    mfa_status VARCHAR(30) NOT NULL DEFAULT 'none', -- none, mfa_completed
    session_risk_indicators JSONB NOT NULL DEFAULT '[]'::jsonb,
    revocation_status VARCHAR(30) NOT NULL DEFAULT 'active', -- active, revoked
    authentication_event_id UUID NULL,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    deleted_at TIMESTAMPTZ NULL
);

-- ---------------------------------------------------------------------------
-- Roles and permissions
-- ---------------------------------------------------------------------------

CREATE TABLE IF NOT EXISTS roles (
    role_id UUID PRIMARY KEY,
    role_name VARCHAR(100) NOT NULL,
    description TEXT,
    status VARCHAR(30) NOT NULL DEFAULT 'Active', -- Draft, Active, Deprecated, Revoked
    owning_division VARCHAR(2) NOT NULL,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    deleted_at TIMESTAMPTZ NULL
);

CREATE TABLE IF NOT EXISTS permissions (
    permission_id UUID PRIMARY KEY,
    permission_name VARCHAR(200) NOT NULL UNIQUE, -- e.g., identity.user.read
    description TEXT,
    status VARCHAR(30) NOT NULL DEFAULT 'Active',
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS role_permissions (
    role_permission_id UUID PRIMARY KEY,
    role_id UUID NOT NULL REFERENCES roles(role_id) ON DELETE RESTRICT,
    permission_id UUID NOT NULL REFERENCES permissions(permission_id) ON DELETE RESTRICT,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS role_assignments (
    role_assignment_id UUID PRIMARY KEY,
    identity_id UUID NOT NULL REFERENCES identities(identity_id) ON DELETE RESTRICT,
    role_id UUID NOT NULL REFERENCES roles(role_id) ON DELETE RESTRICT,
    scope_id UUID NULL,
    environment VARCHAR(20) NULL,
    expiration TIMESTAMPTZ NULL,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    deleted_at TIMESTAMPTZ NULL
);

-- ---------------------------------------------------------------------------
-- Invitations
-- ---------------------------------------------------------------------------

CREATE TABLE IF NOT EXISTS invitations (
    invitation_id UUID PRIMARY KEY,
    email VARCHAR(255) NOT NULL,
    inviting_identity_id UUID NOT NULL REFERENCES identities(identity_id) ON DELETE RESTRICT,
    token_hash VARCHAR(500) NOT NULL, -- Hash of invitation token, never plaintext
    expires_at TIMESTAMPTZ NOT NULL,
    accepted_at TIMESTAMPTZ NULL,
    status VARCHAR(30) NOT NULL DEFAULT 'pending', -- pending, accepted, expired, revoked
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- ---------------------------------------------------------------------------
-- MFA enrolments
-- ---------------------------------------------------------------------------

CREATE TABLE IF NOT EXISTS mfa_enrolments (
    mfa_enrolment_id UUID PRIMARY KEY,
    identity_id UUID NOT NULL REFERENCES identities(identity_id) ON DELETE RESTRICT,
    method_type VARCHAR(30) NOT NULL, -- totp, webauthn
    credential_reference VARCHAR(500) NOT NULL, -- Reference to secret in Division 09
    is_primary BOOLEAN NOT NULL DEFAULT FALSE,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    deleted_at TIMESTAMPTZ NULL
);

-- ---------------------------------------------------------------------------
-- Recovery codes (hashed, single-use)
-- ---------------------------------------------------------------------------

CREATE TABLE IF NOT EXISTS recovery_codes (
    recovery_code_id UUID PRIMARY KEY,
    identity_id UUID NOT NULL REFERENCES identities(identity_id) ON DELETE RESTRICT,
    code_hash VARCHAR(500) NOT NULL, -- Hash of recovery code, never plaintext
    used_at TIMESTAMPTZ NULL,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    expires_at TIMESTAMPTZ NOT NULL
);

-- ---------------------------------------------------------------------------
-- Delegations
-- ---------------------------------------------------------------------------

CREATE TABLE IF NOT EXISTS delegations (
    delegation_id UUID PRIMARY KEY,
    delegation_issuer_id UUID NOT NULL REFERENCES identities(identity_id) ON DELETE RESTRICT,
    delegation_recipient_id UUID NOT NULL REFERENCES identities(identity_id) ON DELETE RESTRICT,
    delegated_permissions JSONB NOT NULL DEFAULT '[]'::jsonb,
    resource_scope TEXT NULL,
    environment_scope VARCHAR(20) NULL,
    start_time TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    expiration TIMESTAMPTZ NOT NULL,
    usage_limits JSONB NOT NULL DEFAULT '{}'::jsonb,
    revocation_status VARCHAR(30) NOT NULL DEFAULT 'active', -- active, revoked
    approval_reference UUID NULL,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    deleted_at TIMESTAMPTZ NULL
);

-- ---------------------------------------------------------------------------
-- Indexes
-- ---------------------------------------------------------------------------

CREATE INDEX IF NOT EXISTS idx_identities_principal_type ON identities(principal_type);
CREATE INDEX IF NOT EXISTS idx_identities_status ON identities(status);
CREATE INDEX IF NOT EXISTS idx_identities_owning_division ON identities(owning_division);
CREATE INDEX IF NOT EXISTS idx_auth_methods_identity ON authentication_methods(identity_id);
CREATE INDEX IF NOT EXISTS idx_sessions_identity ON sessions(identity_id);
CREATE INDEX IF NOT EXISTS idx_sessions_expiration ON sessions(expiration);
CREATE INDEX IF NOT EXISTS idx_role_assignments_identity ON role_assignments(identity_id);
CREATE INDEX IF NOT EXISTS idx_invitations_email ON invitations(email);
CREATE INDEX IF NOT EXISTS idx_delegations_issuer ON delegations(delegation_issuer_id);
CREATE INDEX IF NOT EXISTS idx_delegations_recipient ON delegations(delegation_recipient_id);

-- ---------------------------------------------------------------------------
-- Notes
-- ---------------------------------------------------------------------------
-- 1. This file is logical DDL notation only. It is not executed against any
--    provider in Phase 004 (no provider selected; UDR-001 unresolved).
-- 2. Soft deletion via deleted_at is the default for authoritative records.
-- 3. No plaintext secrets are stored in any table (Division 09 boundary).
-- 4. Credential references point to secrets managed by Division 09.
