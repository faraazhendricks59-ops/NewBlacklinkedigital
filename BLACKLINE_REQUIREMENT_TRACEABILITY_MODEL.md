# BLACKLINE REQUIREMENT TRACEABILITY MODEL

## 1. Purpose

This document defines the bidirectional traceability model for Blackline Digital. It establishes how requirements link to business objectives, architecture components, services, database entities, API contracts, security controls, implementation phases, code modules, tests, verification evidence, and operational outcomes. It also defines the automated consistency checks that detect traceability gaps.

## 2. Traceability Graph

Traceability is modelled as a directed graph of artefacts. Every requirement is a node with edges to and from the artefact types below.

```
Business Objective
      |
      v (satisfies)
Requirement (BL-REQ-{DOMAIN}-NNNN)
      |  \
      v   v (implemented in)
Architecture Component  Phase (001–200)
      |  \              |
      v   v             v (verified by)
Service          Database Entity  Test
      |              |             |
      v              v             v
API Contract   Security Control  Verification Evidence
```

### Forward Traceability (Requirement → Implementation)

Each requirement traces forward to:
- Architecture component(s) that realise it
- Service(s) that implement it
- Database entity(ies) it creates or reads
- API contract(s) that expose it
- Security control(s) that protect it
- Implementation phase(s)
- Code module(s)
- Test(s) that validate it
- Verification evidence

### Backward Traceability (Implementation → Requirement)

Each implementation artefact traces backward to:
- The requirement(s) it satisfies
- The business objective(s) it serves

## 3. Traceability Record Schema

Each traceability link is recorded as:

| Field | Description |
|-------|-------------|
| Link ID | Unique traceability link identifier (TL-{NNNN}) |
| Source type | Requirement, Phase, Service, DatabaseEntity, APIContract, SecurityControl, CodeModule, Test, Evidence, BusinessObjective |
| Source ID | Identifier of the source artefact |
| Relationship | satisfies, implements, realises, protects, exposes, validates, verifies, dependsOn |
| Target type | Same set as Source type |
| Target ID | Identifier of the target artefact |
| Phase | Phase number where the link was established |
| Evidence | Reference to supporting artefact |
| Status | Proposed, Approved, Verified, Obsolete |

## 4. Detectable Traceability Gaps

The traceability model must be able to detect the following conditions:

1. **Requirements without an assigned implementation phase** — a `Proposed` or `Approved` requirement with `Planned phase` missing or outside 001–200.
2. **Phases without linked requirements** — a roadmap phase that implements zero requirements (every phase must link to at least one requirement or be documented as governance-only).
3. **Requirements without acceptance criteria** — a requirement record missing acceptance criteria.
4. **Requirements without verification methods** — a requirement record missing a verification method.
5. **Components without an identified owner** — an architecture component or service with no responsible division.
6. **Dependencies that point to nonexistent requirements** — a requirement dependency referencing an ID not in the register.
7. **Circular dependencies** — a chain of requirement dependencies that returns to its origin.
8. **Duplicate or conflicting requirements** — two requirements with overlapping descriptions and identical acceptance criteria but different IDs.
9. **Implementations without an approved requirement** — a code module or service that implements behaviour not traced to an approved requirement.
10. **Verified claims without evidence** — a requirement in `Verified` or `Accepted` state without an evidence reference.

## 5. Machine-Readable Traceability Records

Traceability records are maintained as YAML files in `governance/traceability/` for machine processing:

```
governance/
└── traceability/
    ├── links.yml            # All traceability links
    ├── requirements.yml     # Requirement register (machine-readable)
    ├── phases.yml           # Phase-to-requirement mapping
    └── validation-results.yml  # Last validation run output
```

Format example (`links.yml`):

```yaml
links:
  - linkId: TL-0001
    sourceType: Requirement
    sourceId: BL-REQ-CORE-0001
    relationship: implements
    targetType: Service
    targetId: control-plane-service
    phase: 002
    evidence: pending
    status: Proposed
```

A companion JSON schema (`governance/traceability/schema.json`) validates the structure of these files.

## 6. Traceability Validation Checks

The governance validation script (`scripts/validate-governance.js`) performs the following traceability checks:

| Check | Description | Severity |
|-------|-------------|----------|
| phase-coverage | Every phase 001–200 has at least one linked requirement or is documented governance-only | Error |
| requirement-phases | Every requirement has a valid planned phase (001–200) | Error |
| unique-ids | All requirement IDs are unique | Error |
| valid-dependencies | All requirement dependency IDs exist in the register | Error |
| circular-deps | No circular requirement dependency chains | Error |
| acceptance-criteria | Every requirement has at least one acceptance criterion | Error |
| verification-method | Every requirement has a verification method | Error |
| component-owner | Every architecture component has a responsible division | Error |
| impl-without-req | No implementation artefact lacks an approved requirement trace | Warning |
| verified-with-evidence | Every Verified/Accepted requirement has an evidence reference | Error |
| no-frontend-phases | No phase in the roadmap is frontend-implementation | Error |
| division-valid | All division references are 01–22 | Error |

## 7. Evidence Standards

- Verification evidence must reference a concrete artefact: test report, commit hash, build artefact, or inspection record.
- Evidence references must be resolvable (URL, file path, or commit SHA).
- Evidence is retained for the lifetime of the requirement plus the retention period in `BLACKLINE_DATA_ARCHITECTURE_PRINCIPLES.md`.

## 8. Traceability Boundaries

- Traceability links describe design intent and verification status; they are not implementation code.
- No capability is claimed as Implemented, Verified, or Accepted based solely on a traceability link.
- Traceability records are updated as requirements progress through lifecycle states.

---
*Requirement Traceability Model established for Phase 001*