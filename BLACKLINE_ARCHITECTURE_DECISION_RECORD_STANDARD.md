# BLACKLINE ARCHITECTURE DECISION RECORD STANDARD

## 1. Purpose

This standard defines the format, lifecycle, and governance of Architecture Decision Records (ADRs) for Blackline Digital. Every significant architecture decision must be recorded, historically traceable, and linked to requirements and phases. ADR reasoning must never be silently rewritten.

## 2. ADR Format

Every ADR must record the following fields:

| # | Field | Description |
|---|-------|-------------|
| 1 | Decision ID | Unique identifier (ADR-NNN, sequential) |
| 2 | Title | Short decision title |
| 3 | Date | Decision date (ISO 8601) |
| 4 | Status | proposed, accepted, superseded, or rejected |
| 5 | Context | The problem or situation requiring a decision |
| 6 | Problem | The specific problem being addressed |
| 7 | Options considered | Alternative options evaluated |
| 8 | Advantages/disadvantages | Pros and cons of each option |
| 9 | Security implications | Security impact of the decision |
| 10 | Cost and operational implications | Cost and operational impact |
| 11 | Dependencies | Other decisions or requirements this depends on |
| 12 | Selected decision | The decision made |
| 13 | Reasoning | Why this decision was made |
| 14 | Consequences | Positive and negative consequences |
| 15 | Reversal/migration strategy | How to reverse or migrate if needed |
| 16 | Related requirements | Requirement IDs this decision affects |
| 17 | Related phases | Phase numbers affected by this decision |

## 3. ADR Statuses

| Status | Meaning |
|--------|---------|
| proposed | Decision under consideration, not yet approved |
| accepted | Decision approved and in effect |
| superseded | Decision replaced by a newer ADR; historical record retained |
| rejected | Decision considered and declined |

## 4. ADR Lifecycle

1. **proposed**: An ADR is created when a significant architectural choice must be made.
2. **accepted**: Division 01 approves the ADR. The decision becomes effective.
3. **superseded**: A new ADR replaces an accepted one. The original ADR's status changes to `superseded` and references the superseding ADR ID. The original reasoning is preserved.
4. **rejected**: The decision is declined. Rationale is recorded.

## 5. Historical Traceability Rules

- ADRs are append-only. Accepted decisions are never deleted.
- Superseded ADRs retain their full original content plus a `supersededBy` reference.
- Rejected ADRs retain their full content plus rejection rationale.
- No ADR may be silently rewritten. Corrections are made as new versions with change history.
- ADRs are stored in `architecture/decisions/ADR-NNN-title.md`.

## 6. ADR Register

Division 01 owns the Architecture Decision Register (`BLACKLINE_ARCHITECTURE_DECISION_REGISTER.md`), which indexes all ADRs with their ID, title, status, date, owner, phase, and related requirements.

## 7. When an ADR is Required

An ADR is required for any decision that:

- Selects or changes a technology provider (database, AI, queue, auth, hosting, secrets)
- Defines or changes service boundaries or data ownership
- Introduces or modifies a security control or authority model
- Changes the 200-phase roadmap sequence or phase content
- Selects or changes an integration protocol or API standard
- Affects cross-division dependencies

An ADR is not required for minor implementation details within an already-approved design.

## 8. ADR and Requirement/Phase Links

Every ADR records:
- Related requirement IDs (`BL-REQ-{DOMAIN}-NNNN`)
- Related phase numbers (001–200)

This ensures decisions are traceable to the requirements they serve and the phases they affect.

---
*Architecture Decision Record Standard established for Phase 001*