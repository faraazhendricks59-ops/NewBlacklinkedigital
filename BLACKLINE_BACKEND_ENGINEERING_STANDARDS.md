# BLACKLINE BACKEND ENGINEERING STANDARDS

## 1. Purpose

This standard defines enforceable engineering standards for the complete Blackline Digital backend programme. Standards are classified as Mandatory (must be followed), Recommended (should be followed; deviations require justification), or Conditional (apply only in specific contexts).

## 2. Code and Architecture

| Standard | Classification | Rule |
|----------|---------------|------|
| Consistent naming and structure | Mandatory | Use kebab-case for services/files, snake_case for databases/tables, camelCase for variables, PascalCase for types/classes. |
| Clear module ownership | Mandatory | Every module has exactly one owning division per `BLACKLINE_22_DIVISION_OWNERSHIP_MODEL.md`. |
| Explicit interfaces | Mandatory | All cross-division communication through documented, versioned interfaces; no direct database access across divisions. |
| Maintainable abstractions | Mandatory | Abstractions must serve a real requirement; avoid unnecessary frameworks, dependencies, and complexity. |
| Separation of concerns | Mandatory | Each module has a single, well-defined responsibility; control plane separate from execution. |
| Dependency management | Mandatory | Dependencies declared in manifest files, version-pinned, vulnerability-scanned; unused dependencies removed. |
| Error handling | Mandatory | Errors caught at appropriate layer, logged with context, returned with appropriate status codes; no stack traces to users. |
| Secure defaults | Mandatory | Default deny for all access; encryption at rest and in transit; no secrets in source code/logs. |
| Backward compatibility | Mandatory | API changes additive within a version; breaking changes require new version and deprecation notice. |
| Avoidance of unnecessary complexity | Mandatory | Prefer modular monolith or simpler design over microservices unless justified by requirements and operational complexity. |

## 3. API Governance

See `BLACKLINE_API_GOVERNANCE_STANDARD.md`.

## 4. Database Engineering

See `BLACKLINE_DATABASE_GOVERNANCE_STANDARD.md`.

## 5. Security

See `BLACKLINE_SECURITY_GOVERNANCE_STANDARD.md`.

## 6. Observability

See `BLACKLINE_OBSERVABILITY_GOVERNANCE_STANDARD.md`.

## 7. Testing and Verification

See `BLACKLINE_TESTING_AND_VERIFICATION_STANDARD.md`.

## 8. Mandatory vs. Recommended vs. Conditional Classification

| Classification | Meaning | Deviation Process |
|---------------|---------|-------------------|
| Mandatory | Must be followed in all cases | Requires Division 01 architecture governance approval and an ADR |
| Recommended | Should be followed; deviations need justification | Documented in phase completion evidence; reviewed by Division 01 |
| Conditional | Applies only in specific contexts | Applies when the stated condition is met; otherwise not required |

## 9. Version Control

- Git for version control; branching strategy: feature branches from main.
- Pull requests required for all changes; direct pushes to main prohibited.
- Commit messages follow conventional commits format (`feat:`, `fix:`, `docs:`, `refactor:`, `test:`, `chore:`).
- Tags for releases; no secrets in commit messages.
- Branch protection: main branch protected, status checks must pass before merge.

## 10. Migrations

- Migration files versioned with timestamps; up and down migrations for every change.
- Migrations tested before production application; migration locking to prevent concurrent runs.
- Migration history tracked in database; data migrations separate from schema migrations; idempotent where possible.

## 11. Recovery and Rollback

- Documented recovery procedures per service; tested regularly.
- Deployment rollback to previous version; database migration rollback (down migration); feature flag rollback.
- Rollback tested before production deployment; kill switches and circuit breakers for emergency controls.

---
*Backend Engineering Standards established for Phase 001*