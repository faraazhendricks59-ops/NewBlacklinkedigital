# BLACKLINE REQUIREMENTS ENGINEERING STANDARD

## 1. Purpose

This standard defines the disciplined process for eliciting, analysing, specifying, validating, and managing requirements for Blackline Digital. It ensures every capability in the 200-phase backend programme has a clear business justification, an accountable owner, defined acceptance criteria, and verifiable evidence.

## 2. Requirements Engineering Process

| Stage | Activity | Output | Gate |
|-------|----------|--------|------|
| 1. Elicitation | Identify stakeholder needs and business objectives. | Requirement proposals (Proposed state). | Proposal complete |
| 2. Analysis | Refine, classify, prioritise, and decompose proposals. | Draft requirement records (Under review). | Review scheduled |
| 3. Specification | Write complete requirement records per taxonomy and schema. | Approved requirement records (Approved state). | Governance approval |
| 4. Allocation | Assign each requirement to a responsible domain and planned phase. | Scheduled requirements (Scheduled state). | Phase assignment |
| 5. Validation | Confirm requirements are correct, complete, consistent, and feasible. | Validation report. | Validation passed |
| 6. Verification | Confirm implementation satisfies acceptance criteria with evidence. | Verification evidence (Verified state). | Verification passed |
| 7. Acceptance | Owner or responsible domain formally accepts the verified requirement. | Acceptance record (Accepted state). | Acceptance granted |

## 3. Requirement Quality Criteria

Every requirement must satisfy the following:

- **Unambiguous**: One clear interpretation. Avoid words like "suitable", "adequate", "where appropriate", "as needed".
- **Complete**: Includes description, business justification, category, priority, criticality, responsible domain, planned phase, acceptance criteria, verification method.
- **Consistent**: Does not conflict with other requirements, architecture decisions, or division responsibilities.
- **Verifiable**: Acceptance criteria are objective and measurable; verification method is defined.
- **Traceable**: Carries a unique ID and links to business objectives, architecture components, phases, and tests.
- **Feasible**: Can be implemented within the phase scope and technical constraints.
- **Independent**: Where possible, avoids unnecessary coupling to other requirements; dependencies are explicit.

## 4. Requirement Specification Template

```
Requirement ID: BL-REQ-{DOMAIN}-{NNNN}
Title: <concise name>
Category: <one taxonomy code>
Priority: <P0\|P1\|P2>
Criticality: <Critical\|High\|Medium\|Low>
Responsible domain: <division number — division name>
Planned phase: <001–200>
Security classification: <Public\|Internal\|Confidential\|Restricted>
Data classification: <Public\|Internal\|Confidential\|Restricted>
Description: <exact expected behaviour or capability>
Business justification: <why it matters>
Dependencies: <list of requirement IDs, or "None">
Acceptance criteria:
  - <criterion 1>
  - <criterion 2>
Verification method: <how tested>
Evidence reference: <link to test/commit/artefact, or "pending">
Lifecycle status: <state per BLACKLINE_REQUIREMENT_LIFECYCLE.md>
Version: <1.0>
Change history: <append-only>
```

## 5. Naming and Structural Conventions

- Requirement titles use sentence case, no trailing period.
- Descriptions use imperative or declarative statements of expected behaviour (e.g., "The system shall...").
- Acceptance criteria are written as testable, pass/fail statements.
- Verification methods reference test types (unit, integration, contract, security, recovery) or inspection methods.
- Domain codes follow `BLACKLINE_REQUIREMENTS_TAXONOMY.md` Section 5.

## 6. Mandatory vs. Recommended vs. Conditional

| Element | Classification | Rule |
|---------|---------------|------|
| Requirement ID | Mandatory | Every requirement must have a unique `BL-REQ-{DOMAIN}-NNNN` ID. |
| Title | Mandatory | Every requirement must have a title. |
| Description | Mandatory | Every requirement must describe expected behaviour. |
| Business justification | Mandatory | Every requirement must state why it matters. |
| Category | Mandatory | Must be one of the taxonomy codes in Section 2. |
| Priority | Mandatory | Must be P0, P1, or P2. |
| Criticality | Mandatory | Must be Critical, High, Medium, or Low. |
| Responsible domain | Mandatory | Must map to a valid division (01–22). |
| Planned phase | Mandatory | Must be 001–200. |
| Security classification | Mandatory | Must be Public, Internal, Confidential, or Restricted. |
| Data classification | Mandatory | Must be Public, Internal, Confidential, or Restricted. |
| Acceptance criteria | Mandatory | At least one testable criterion. |
| Verification method | Mandatory | Defined how the requirement is verified. |
| Evidence reference | Conditional | Required when status is Implemented, Verified, or Accepted. |
| Lifecycle status | Mandatory | Must be a valid lifecycle state. |
| Version | Mandatory | Starts at 1.0. |
| Change history | Mandatory | Append-only; initial entry on creation. |

## 7. Traceability to Phases

Every requirement maps to exactly one planned phase. A phase may implement zero, one, or many requirements. The relationship is recorded in both the requirement register and the phase specification in `BLACKLINE_200_PHASE_BACKEND_ROADMAP.md`.

## 8. Change Control

Changes to approved requirements follow the architecture governance change control process (`BLACKLINE_ARCHITECTURE_GOVERNANCE_STANDARD.md`). All changes are versioned and appended to change history; historical values are never deleted.

---
*Requirements Engineering Standard established for Phase 001*