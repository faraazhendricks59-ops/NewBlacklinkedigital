# CORE PLATFORM IMPLEMENTATION STANDARD

## 1. Purpose

This document defines the implementation standard for Blackline Digital's Core Platform (Division 02).

Implementation standard only; no running service is claimed as implemented.

## 2. Code organisation

- Each Core Platform component is a separate module with clear boundaries.
- Modules communicate through defined interfaces only.
- No direct database access across module boundaries.
- Shared code is limited to types, constants, and utilities.
- No circular dependencies between modules.

## 3. Naming conventions

- Services: kebab-case (e.g., `control-plane-service`)
- Databases and tables: snake_case (e.g., `service_registrations`)
- API endpoints: kebab-case (e.g., `/v1/service-registrations`)
- Variables and functions: camelCase
- Types and classes: PascalCase
- Constants: UPPER_SNAKE_CASE
- Files: kebab-case

## 4. API standards

- Follow `BLACKLINE_API_GOVERNANCE_STANDARD.md` (Phase 001).
- Versioned REST/OpenAPI contracts.
- JSON request and response bodies.
- ISO 8601 timestamps.
- UUID identifiers.

## 5. Database standards

- Follow `BLACKLINE_DATABASE_GOVERNANCE_STANDARD.md` (Phase 001).
- Versioned migrations with up/down support.
- UUID primary keys.
- `created_at` and `updated_at` timestamps.
- Foreign keys declared explicitly.
- Parameterised queries only.

## 6. Security standards

- Follow `BLACKLINE_SECURITY_GOVERNANCE_STANDARD.md` (Phase 001).
- Default deny for all access.
- Server-side authorisation.
- Encryption at rest and in transit.
- No secrets in source code or logs.

## 7. Testing standards

- Follow `BLACKLINE_TESTING_AND_VERIFICATION_STANDARD.md` (Phase 001).
- Unit tests for Core Platform components.
- Integration tests for cross-component communication.
- Contract tests for API specifications.
- Security tests for authentication and authorisation.

## 8. Documentation standards

- Follow `BLACKLINE_ENGINEERING_STANDARDS.md` (Phase 001) documentation section.
- Every component has API documentation (OpenAPI).
- Architecture decisions recorded in the ADR register.

## 9. Version control

- Git for version control.
- Feature branches from main.
- Pull requests required for all changes.
- Conventional commits format.
- Branch protection on main.

## 10. What is NOT implemented in this phase

- No runnable service code (no codebase/runtime exists in the repository).
- No production deployment.
- No paid infrastructure provisioning.
- No provider selection or activation.

The schemas, contracts, and validation scripts in this phase provide the foundation for implementation in subsequent phases.

---
*Core Platform Implementation Standard established for Phase 002*