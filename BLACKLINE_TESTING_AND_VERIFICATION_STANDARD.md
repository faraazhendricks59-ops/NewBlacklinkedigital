# BLACKLINE TESTING AND VERIFICATION STANDARD

## 1. Purpose

This standard defines testing and verification rules for the Blackline Digital backend programme. It ensures every requirement is verified with evidence, every phase has measurable acceptance criteria, and no capability is claimed as verified without proof.

## 2. Test Types

| Type | Purpose | When |
|------|---------|------|
| Unit testing | Individual functions and classes | During implementation |
| Integration testing | Service-to-service communication | Before phase merge |
| Contract testing | API specification compliance | Before phase merge |
| Security testing | Authentication, authorisation, penetration | Before phase merge |
| Migration testing | Schema migration apply/rollback | Before phase merge |
| Failure testing | Service outage, provider failure, budget exhaustion | Before phase merge |
| Recovery testing | Backup restore, failover, rollback | Before phase merge |
| Regression testing | Preventing previously fixed defects | Every phase |
| Evidence retention | Test results retained for audit | Every test |

## 3. Verification Requirements

- Every requirement has a defined verification method (`BLACKLINE_REQUIREMENTS_TAXONOMY.md`).
- A requirement must not be marked Verified without supporting evidence.
- Evidence references: test report, commit hash, build artefact, or inspection record.
- Test results recorded and retained.
- Test evidence linked to requirement IDs in traceability records.

## 4. Acceptance Criteria

- Every phase has measurable acceptance criteria (`BLACKLINE_200_PHASE_BACKEND_ROADMAP.md`).
- Acceptance criteria are objective, testable, pass/fail statements.
- Phase completion requires all acceptance criteria met.
- No phase marked complete without validation results.

## 5. Test Environment

- Tests run in isolated environments (Division 13).
- No production data in test environments.
- Test data sanitised.
- Test environments match production where practical.

## 6. Test Coverage

- Minimum 80% coverage for critical paths (auth, security, financial, data integrity).
- Critical paths: authentication, authorisation, payment records (when enabled), data mutations, emergency controls.
- Coverage measured per phase; reported in completion evidence.

## 7. Migration Testing

- Migration apply tested.
- Migration rollback (down) tested.
- Migration locking tested (no concurrent runs).
- Data migration tested with production-like data.

## 8. Failure and Recovery Testing

- Service outage handling tested.
- Provider failure failover tested.
- Budget exhaustion handling tested.
- Backup restore drill executed.
- Circuit breaker trip tested.

## 9. Evidence Standards

- Verification evidence linked to requirement ID.
- Evidence stored in `governance/evidence/` or referenced by URL/commit SHA.
- Evidence immutable once recorded.
- Evidence retained for requirement lifetime plus retention period.

## 10. Governance

- Division 21 (Governance/Risk) and Division 22 (Integration/Readiness) oversee testing standards.
- Division 21 owns compliance evidence and audit history.
- Division 22 owns end-to-end verification and readiness gates.
- Testing standard changes require Division 21/22 approval.

---
*Testing and Verification Standard established for Phase 001*