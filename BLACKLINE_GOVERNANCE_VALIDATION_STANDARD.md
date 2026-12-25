# BLACKLINE GOVERNANCE VALIDATION STANDARD

## 1. Purpose

This standard defines the automated governance validation requirements for Blackline Digital. It ensures governance artefacts (requirements, phases, architecture decisions, divisions, dependencies, signature systems) are consistent, complete, and free of contradictions before any phase is merged.

## 2. Validation Scope

Automated validation runs against:
- `BLACKLINE_200_PHASE_BACKEND_ROADMAP.md` — phase definitions
- `BLACKLINE_MASTER_REQUIREMENTS_REGISTER.md` — requirement register
- `BLACKLINE_ARCHITECTURE_DECISION_REGISTER.md` — architecture decisions
- `BLACKLINE_22_DIVISION_OWNERSHIP_MODEL.md` — division ownership
- `BLACKLINE_CROSS_DIVISION_DEPENDENCY_MODEL.md` — cross-division dependencies
- `BLACKLINE_SIGNATURE_SYSTEM_REQUIREMENTS.md` — signature system requirements
- `governance/traceability/` — machine-readable traceability records

## 3. Mandatory Validation Checks

| # | Check | Description | Error/Warning |
|---|-------|-------------|---------------|
| V-001 | Exactly 200 roadmap entries | The roadmap contains exactly 200 phases numbered 001–200 | Error |
| V-002 | Unique phase identifiers | No duplicate phase numbers | Error |
| V-003 | No missing phase numbers | All numbers 001–200 present with no gaps | Error |
| V-004 | Unique requirement identifiers | All `BL-REQ-{DOMAIN}-NNNN` IDs are unique | Error |
| V-005 | Valid division references | All division references are 01–22; no 23–27 | Error |
| V-006 | Valid dependency references | All dependency destination divisions exist | Error |
| V-007 | No circular phase dependencies | No circular dependency chains in phase ordering | Error |
| V-008 | No circular requirement dependencies | No circular requirement dependency chains | Error |
| V-009 | Every phase has an objective | Each phase declares a non-empty objective | Error |
| V-010 | Every phase has acceptance criteria | Each phase declares measurable acceptance criteria | Error |
| V-011 | Every requirement has a verification method | Each requirement declares a verification method | Error |
| V-012 | Every architecture component has an owner | Each component maps to a responsible division | Error |
| V-013 | Every signature system has an architectural entry | Each of the 21 signature systems has a planned phase | Error |
| V-014 | No frontend phase in backend roadmap | No phase is frontend implementation | Error |
| V-015 | No phase falsely marked implemented/verified | No phase claims Implemented/Verified status without evidence | Error |
| V-016 | Requirements have valid phases | Every requirement maps to a phase 001–200 | Error |
| V-017 | ADRs have valid statuses | Each ADR status is proposed/accepted/superseded/rejected | Error |
| V-018 | Traceability links reference valid artefacts | Every traceability link source/target exists | Error |

## 4. Validation Execution

Validation is executed via `scripts/validate-governance.js` (Node.js) or `scripts/validate-governance.py` (Python). Both produce the same results.

### Running the validation

```bash
# Node.js
node scripts/validate-governance.js

# Python
python3 scripts/validate-governance.py
```

The script:
- Parses the Markdown governance artefacts
- Runs all mandatory checks (V-001 to V-018)
- Outputs understandable error messages for each failure
- Exits with non-zero code if any check fails
- Exits with zero code only when all checks pass
- Writes results to `governance/traceability/validation-results.yml`

## 5. Result Format

Validation results are written as YAML:

```yaml
validation:
  runAt: "2026-12-26T00:00:00Z"
  passed: true
  errorCount: 0
  warningCount: 0
  checks:
    - id: V-001
      name: Exactly 200 roadmap entries
      passed: true
      details: "Found 200 phases (001-200)"
    - id: V-002
      name: Unique phase identifiers
      passed: true
      details: "No duplicate phase numbers"
```

## 6. Failure Handling

- Any check marked Error that fails causes non-zero exit.
- Warnings are reported but do not cause non-zero exit.
- Failures must be resolved before the phase commit is merged.
- Validation must be re-run after any change to governance artefacts.

## 7. Integration with Phase Workflow

Per `BLACKLINE_PHASE_EXECUTION_STANDARD.md` (Phase 000), validation (Step 3) must run before commit. For Phase 001, the governance validation script is part of the validation step and must pass before the Phase 001 commit is created.

---
*Governance Validation Standard established for Phase 001*