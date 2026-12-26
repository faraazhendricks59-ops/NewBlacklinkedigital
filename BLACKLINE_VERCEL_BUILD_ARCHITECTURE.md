# BLACKLINE VERCEL BUILD ARCHITECTURE

## 1. Purpose

This document defines standard build requirements for Blackline Digital's Vercel application hosting infrastructure.

Build architecture definition only; no builds are executed or configured.

## 2. Build command governance

| Field | Description |
|-------|-------------|
| Build command | Standardised build command per application |
| Build command version | Version of the build command |
| Build command authorisation | Authorisation required to change build command |
| Build command validation | Validation of build command syntax |

## 3. Runtime version governance

| Field | Description |
|-------|-------------|
| Runtime version | Application runtime version |
| Runtime version governance | Governance of runtime version changes |
| Runtime version pinning | Runtime version is pinned |
| Runtime version compatibility | Compatibility checks for runtime version |

## 4. Dependency installation rules

| Field | Description |
|-------|-------------|
| Dependency lockfile | Lockfile is required |
| Dependency installation | Dependencies installed from lockfile |
| Dependency vulnerability scanning | Dependencies are scanned for vulnerabilities |
| Dependency approval | New dependencies require approval |

## 5. Build environment variables

| Field | Description |
|-------|-------------|
| Build environment variables | Environment variables for build |
| Build-time vs runtime configuration | Separation of build-time and runtime configuration |
| Build environment validation | Validation of build environment variables |
| Build environment secrets | Secret references for build environment |

## 6. Build cache handling

| Field | Description |
|-------|-------------|
| Build cache | Build cache is enabled |
| Build cache isolation | Build cache is isolated per environment |
| Build cache invalidation | Cache invalidation on dependency change |
| Build cache retention | Cache retention policy |

## 7. Build artefact integrity

| Field | Description |
|-------|-------------|
| Build artefact | Build artefact is produced |
| Build artefact integrity | Build artefact integrity is verified |
| Build artefact provenance | Build artefact provenance is recorded |
| Build artefact storage | Build artefact storage location |

## 8. Build logs

| Field | Description |
|-------|-------------|
| Build logs | Build logs are captured |
| Build log retention | Build log retention policy |
| Build log access | Access to build logs is controlled |
| Build log redaction | Sensitive values are redacted from logs |

## 9. Build metadata

| Field | Description |
|-------|-------------|
| Build metadata | Build metadata is recorded |
| Build metadata schema | Build metadata schema |
| Build metadata retention | Build metadata retention policy |

## 10. Build failure handling

| Field | Description |
|-------|-------------|
| Build failure | Build failure is detected |
| Build failure notification | Build failure is notified |
| Build failure recovery | Build failure recovery procedure |
| Build failure audit | Build failure is audited |

## 11. Reproducibility requirements

| Field | Description |
|-------|-------------|
| Build reproducibility | Builds are reproducible |
| Build reproducibility verification | Build reproducibility is verified |
| Build reproducibility evidence | Build reproducibility evidence is retained |

## 12. Resource usage monitoring

| Field | Description |
|-------|-------------|
| Build resource usage | Build resource usage is monitored |
| Build resource limits | Build resource limits are enforced |
| Build resource alerts | Build resource alerts are configured |

## 13. Build provenance requirements

| Field | Description |
|-------|-------------|
| Build provenance | Each deployment is traceable to its source revision and build configuration |
| Source revision | Source revision is recorded |
| Build configuration | Build configuration is recorded |
| Build chain of custody | Build chain of custody is maintained |

## 14. Build security rules

| Rule | Description |
|------|-------------|
| No unnecessary secrets | Builds must not receive unnecessary secrets |
| Build-time vs runtime | Separate build-time configuration from runtime configuration |
| No private env values | Do not expose private environment values through public application bundles, logs or build artefacts |

## 15. What is NOT done in this phase

- No builds are executed.
- No build configuration is activated.
- No build infrastructure is deployed.

---
*Build Architecture established for Phase 007*