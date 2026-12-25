# BLACKLINE CROSS-DIVISION DEPENDENCY MODEL

## 1. Purpose

This document defines the cross-division dependency model that identifies implementation order across the 22 divisions. It records foundational dependencies, parallel-safe work, and the prerequisites that make parallel work safe. Dependencies are blocking unless explicitly marked non-blocking.

## 2. Dependency Record Schema

Each cross-division dependency is recorded as:

| Field | Description |
|-------|-------------|
| Dependency ID | DD-{NNN} (sequential) |
| Source division | The division that depends (01–22) |
| Destination division | The division being depended upon (01–22) |
| Dependency purpose | Why the dependency exists |
| Required capability | The capability the source needs from the destination |
| Required interface | The interface contract used |
| Data exchanged | What data flows across the dependency |
| Security implications | Security considerations of the dependency |
| Blocking classification | Blocking or Non-blocking |
| Required completion state | The state the destination must reach (Designed, Implemented, Verified, Accepted) |
| Failure implications | What happens if the dependency fails or is delayed |

## 3. Foundational Dependencies (Blocking)

| ID | Source → Destination | Purpose | Required Capability | Interface | Blocking | Required State |
|----|---------------------|---------|---------------------|-----------|----------|----------------|
| DD-001 | 02 → 01 | Control plane operates under governance | Governance approval, standards | Governance API | Blocking | Approved |
| DD-002 | 03 → 02 | Data service registers with control plane | Service registration, configuration | Control plane API | Blocking | Implemented |
| DD-003 | 04 → 02 | Identity service registers with control plane | Service registration, trust | Control plane API | Blocking | Implemented |
| DD-004 | 05 → 04 | Security enforces identity-based policies | Authentication, sessions | Identity API | Blocking | Implemented |
| DD-005 | 05 → 03 | Security classifies data at rest | Data classification, encryption | Data access layer API | Blocking | Implemented |
| DD-006 | 06 → 05 | Edge security applies security policies | WAF, DDoS, traffic controls | Security policy API | Blocking | Designed |
| DD-007 | 07 → 06 | Hosting routes through edge | DNS, routing, TLS | Cloudflare edge contract | Blocking | Implemented |
| DD-008 | 08 → 02 | API gateway routes via control plane | Service discovery | Control plane API | Blocking | Implemented |
| DD-009 | 08 → 04 | API enforces per-endpoint auth | Authentication, authorisation | Identity API | Blocking | Implemented |
| DD-010 | 08 → 05 | API applies rate limiting, abuse prevention | Security policies | Security event stream | Blocking | Implemented |
| DD-011 | 09 → 02 | Secrets service registers with control plane | Service registration | Control plane API | Blocking | Implemented |
| DD-012 | 09 → 05 | Secrets access follows security policy | Encryption, access control | Security policy API | Blocking | Implemented |
| DD-013 | 10 → 04 | Agent identities use identity service | Agent identity registration | Identity API | Blocking | Implemented |
| DD-014 | 10 → 09 | Agent tools/credentials use secrets service | Secret injection | Secrets API | Blocking | Implemented |
| DD-015 | 10 → 13 | Agent execution uses isolated environments | Isolated execution | Execution API | Blocking | Implemented |
| DD-016 | 10 → 02 | Agent budgets/quotas enforced by control plane | Quota enforcement | Control plane API | Blocking | Implemented |
| DD-017 | 11 → 10 | Skills used by agents | Agent orchestration | Agent API | Blocking | Designed |
| DD-018 | 12 → 10 | Coding agents are agents | Agent registration, lifecycle | Agent API | Blocking | Implemented |
| DD-019 | 12 → 13 | Coding agents execute in isolated environments | Isolated execution | Execution API | Blocking | Implemented |
| DD-020 | 12 → 15 | Coding agents integrate with build/delivery | Build pipeline, release | Delivery API | Blocking | Designed |
| DD-021 | 13 → 06 | Dev spaces use infrastructure | Edge compute, queues | Cloudflare edge contract | Blocking | Designed |
| DD-022 | 13 → 09 | Dev spaces isolate credentials | Credential isolation | Secrets API | Blocking | Implemented |
| DD-023 | 14 → 12 | Engineering intelligence analyses coding agents | Code analysis, task delegation | Coding Agent API | Blocking | Designed |
| DD-024 | 15 → 07 | Delivery deploys via hosting | Build artifacts, deployment | Deployment pipeline API | Blocking | Implemented |
| DD-025 | 15 → 08 | Delivery integrates with API platform | API contracts | API gateway contract | Blocking | Implemented |
| DD-026 | 16 → 04 | Operations uses workforce identity | Authentication, workforce records | Identity API | Blocking | Implemented |
| DD-027 | 16 → 03 | Operations stores operational data | Data storage, schemas | Data access layer API | Blocking | Implemented |
| DD-028 | 16 → 10 | Operations automates via agents | Agent task orchestration | Agent API | Blocking | Designed |
| DD-029 | 17 → 04 | Client identities use identity service | Client identity (external principal) | Identity API | Blocking | Implemented |
| DD-030 | 17 → 03 | Client data stored in data service | Data storage | Data access layer API | Blocking | Implemented |
| DD-031 | 17 → 16 | Client operations coordinate with internal ops | Operational workflows | Operations API | Blocking | Designed |
| DD-032 | 18 → 17 | Commercial uses client records | Client data | Client API | Blocking | Implemented |
| DD-033 | 18 → 16 | Commercial coordinates with operations | Operational workflows | Operations API | Blocking | Designed |
| DD-034 | 18 → 09 | Financial data protected by secrets | Payment credentials (when enabled) | Secrets API | Blocking | Implemented |
| DD-035 | 19 → 03 | Knowledge stores documents | Data storage | Data access layer API | Blocking | Implemented |
| DD-036 | 19 → 04 | Knowledge access uses identity | Access control | Identity API | Blocking | Implemented |
| DD-037 | 19 → all | All divisions contribute knowledge | Knowledge ingestion | Knowledge API | Non-blocking | Designed |
| DD-038 | 20 → all | Observability collects from all services | Logs, metrics, traces | Observability API | Non-blocking | Designed |
| DD-039 | 21 → 01 | Governance policy aligns with architecture | Architecture standards | Governance API | Blocking | Approved |
| DD-040 | 21 → 10 | Evolution Engine safeguards apply to agents | Agent policy limits | Agent API | Blocking | Designed |
| DD-041 | 22 → all | Readiness verifies all divisions | Integration test results | Integration API | Blocking | Verified (at Phase 200) |
| DD-042 | 22 → 01 | Readiness reports to architecture governance | Readiness assessments | Governance API | Blocking | Verified |

## 4. Parallel-Safe Work

The following divisions can be implemented in parallel once their shared foundational dependencies (DD-001 through DD-005) reach the Required State:

| Phase Group | Divisions | Safe Because |
|-------------|-----------|--------------|
| Phases 011–020 | Division 03 (Data) | Depends only on Division 02 control plane (Implementable in parallel with Divisions 04, 05) |
| Phases 021–030 | Division 04 (IAM) | Depends only on Division 02 control plane (Implementable in parallel with Divisions 03, 05) |
| Phases 031–040 | Division 05 (Security) | Depends on Divisions 03, 04 (start after those reach Designed) |
| Phases 041–043 | Division 06 (Cloudflare) | Depends on Divisions 02, 05 (start after security policies Designed) |
| Phases 051–060 | Division 07 (Vercel) | Depends on Division 06 edge (start after edge Implemented) |
| Phases 061–070 | Division 08 (API) | Depends on Divisions 02, 04, 05 (start after those Implemented) |
| Phases 071–080 | Division 09 (Secrets) | Depends on Divisions 02, 05 (start after those Implemented) |
| Phases 081–100 | Division 10 (Agents) | Depends on Divisions 04, 09, 13 (start after those Implemented/Designed) |
| Phases 101–110 | Division 11 (Skills) | Depends on Division 10 (start after agents Designed) |
| Phases 111–120 | Division 12 (Coding Agents) | Depends on Divisions 10, 13, 15 (start after those Designed) |
| Phases 121–135 | Division 13 (Dev Spaces) | Depends on Divisions 06, 09, 02 (start after infra Designed) |
| Phases 136–145 | Division 14 (Intelligence) | Depends on Divisions 12, 13, 15 (start after those Designed) |
| Phases 146–155 | Division 15 (Delivery) | Depends on Divisions 07, 08, 09 (start after those Implemented) |
| Phases 156–165 | Division 16 (Operations) | Depends on Divisions 03, 04, 10 (start after those Implemented/Designed) |
| Phases 166–175 | Division 17 (Client) | Depends on Divisions 03, 04, 16 (start after those Implemented/Designed) |
| Phases 176–185 | Division 18 (Commercial) | Depends on Divisions 16, 17, 09 (start after those Implemented/Designed) |
| Phases 186–195 | Division 19 (Knowledge) | Depends on Divisions 03, 04 (start after those Implemented) |
| Phases 196–200 | Divisions 20, 21, 22 | Depend on all prior divisions (start near programme end) |

## 5. Dependency Rules

1. **A later phase must not assume an earlier capability exists unless that capability's phase has reached its Required State.**
2. **Blocking dependencies must reach the Required State before the dependent phase begins implementation.**
3. **Non-blocking dependencies may proceed in parallel but must be reconciled before verification.**
4. **Circular dependencies are prohibited.** If DD-A depends on DD-B and DD-B depends on DD-A, the architecture must be redesigned.
5. **Dependencies cross division boundaries only through documented interfaces.** No direct database access across divisions.
6. **Division 22 (readiness) must not own architecture decisions** — it verifies integration but does not govern architecture (Division 01).

## 6. Dependency Validation

The governance validation script checks:
- All dependency destination divisions exist (01–22).
- No circular dependency chains exist in the cross-division model.
- Every dependency's Required State is a valid lifecycle state.
- Blocking dependencies are respected in phase ordering (no phase implements a capability before its blocking dependency's phase).

---
*Cross-Division Dependency Model established for Phase 001*