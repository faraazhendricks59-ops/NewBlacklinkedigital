# BLACKLINE REQUIREMENT LIFECYCLE

## 1. Purpose

This document defines the lifecycle states a requirement may occupy, the transitions between states, who may initiate each transition, and the evidence required. Lifecycle states are applied consistently across the master requirements register. "Implemented" and "Verified" are distinct states and must never be treated as interchangeable.

## 2. Lifecycle States

| State | Definition | Evidence Required | May Transition To |
|-------|-----------|-------------------|-------------------|
| Proposed | Requirement identified and documented but not yet reviewed. | Requirement record with ID, title, description, category, priority, criticality, responsible domain, planned phase, acceptance criteria, verification method. | Under review, Rejected |
| Under review | Requirement is being reviewed by the responsible domain and architecture governance. | Review record (reviewer, date, outcome, comments). | Approved, Rejected, Deferred |
| Approved | Requirement reviewed and authorised for design and implementation. | Approval record (approver, date, division). | Scheduled, Rejected, Deferred |
| Scheduled | Requirement assigned to a specific implementation phase. | Phase assignment record (phase number, date). | In implementation, Deferred, Rejected |
| In implementation | Requirement is being actively implemented in the assigned phase. | Implementation start record (developer, date, phase branch). | Implemented, Deferred, Rejected |
| Implemented | Requirement has working code but is not yet verified. | Code committed to repository; implementation evidence reference. | Verified, Deferred, Rejected |
| Verified | Requirement implementation has passed validation and testing with supporting evidence. | Test results, verification evidence reference, verifier sign-off. | Accepted, Deferred, Rejected |
| Accepted | Requirement verified and formally accepted by the owner or responsible domain. | Owner acceptance record (acceptor, date). | Deprecated |
| Deferred | Requirement postponed to a later phase or review cycle. | Deferral rationale (reason, target phase, date). | Approved, Rejected |
| Rejected | Requirement reviewed and declined. | Rejection rationale (reason, reviewer, date). | Proposed (if resubmitted as new) |
| Deprecated | Requirement superseded or no longer applicable; retained for history. | Deprecation rationale (reason, replacement requirement ID, date). | None (terminal state) |

## 3. Transition Rules

1. **Proposed → Under review**: Initiated by the responsible domain. Requirement record must be complete per `BLACKLINE_REQUIREMENTS_TAXONOMY.md` Section 4.
2. **Under review → Approved**: Initiated by architecture governance (Division 01). Requires documented approval.
3. **Under review → Rejected**: Initiated by architecture governance. Requires documented rejection rationale.
4. **Under review → Deferred**: Initiated by architecture governance when review cannot be completed.
5. **Approved → Scheduled**: Initiated by the responsible domain when assigned to a phase. Planned phase must be valid (001–200) and not already closed.
6. **Scheduled → In implementation**: Initiated when implementation begins on the phase branch.
7. **In implementation → Implemented**: Requires code committed and linked to the requirement.
8. **Implemented → Verified**: Requires passing validation tests and documented evidence reference. A requirement must NOT be marked Verified without supporting evidence.
9. **Verified → Accepted**: Requires formal acceptance by the owner or responsible domain.
10. **Any → Deferred**: Requires documented deferral rationale and target phase.
11. **Any → Rejected**: Requires documented rejection rationale. Only architecture governance may reject an Approved or higher requirement.
12. **Accepted → Deprecated**: Requires documented deprecation rationale and optional replacement requirement ID.
13. **Deprecated is terminal**: A deprecated requirement may not transition to any other state. A replacement requirement, if needed, is created as a new Proposed requirement.

## 4. Implemented vs. Verified

- **Implemented**: Working code exists and is committed, but no independent validation has confirmed it satisfies the acceptance criteria.
- **Verified**: Independent validation has confirmed the implementation satisfies all acceptance criteria, with test results and evidence retained.

A requirement in the `Implemented` state must not be reported as complete, production-ready, or accepted. Promotion from Implemented to Verified requires evidence.

## 5. Version and Change History

- Every requirement record carries a `Version` field, starting at 1.0.
- Version increments on every approved change to the requirement record.
- `Change history` is append-only. Each entry records: version, date, author, field changed, old value, new value, reason.
- Historical reasoning must never be silently rewritten. Superseded values remain visible in change history.

## 6. Status Constraints

- A requirement may not be `Verified` unless it was previously `Implemented`.
- A requirement may not be `Accepted` unless it was previously `Verified`.
- A requirement may not be `Scheduled` to a phase earlier than its current phase.
- A requirement in `Implemented`, `Verified`, or `Accepted` state requires an evidence reference.

---
*Requirement Lifecycle established for Phase 001*