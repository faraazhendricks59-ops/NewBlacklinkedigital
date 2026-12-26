# BLACKLINE AGENT TASK MODEL

## 1. Purpose

This document defines the task model for Blackline Digital's Agent Operating System.

Specification definition only; no task management system is claimed as implemented unless separately verified.

## 2. Task Model Fields

| Field | Description |
|-------|-------------|
| Task ID | Unique task identifier |
| Task title | Concise task title |
| Detailed objective | Detailed objective of the task |
| Task category | Category of task |
| Originating identity | Identity of requesting principal |
| Requesting department | Department making request |
| Client or project association | Client or project association (where applicable) |
| Parent task | Parent task ID (if subtask) |
| Child tasks | Child task identifiers |
| Assignment type | Type of task assignment |
| Assigned human, agent, or team | Assigned entity (human, agent, or team) |
| Required capabilities | Required capabilities |
| Required skills | Required skills |
| Priority | Task priority |
| Risk classification | Risk classification |
| Environment | Execution environment |
| Scope | Task scope |
| Deadline | Task deadline |
| Dependencies | Task dependencies |
| Approval requirements | Approval requirements |
| Budget allocation | Budget allocation |
| Expected deliverables | Expected deliverables |
| Acceptance criteria | Acceptance criteria |
| Execution state | Task lifecycle state |
| Retry policy | Retry policy |
| Cancellation policy | Cancellation policy |
| Escalation policy | Escalation policy |
| Evidence references | Evidence references |
| Creation timestamp | Task creation timestamp |
| Completion timestamp | Task completion timestamp |

## 3. Task Lifecycle States

| State | Description |
|-------|-------------|
| Received | Task received but not yet processed |
| Validating | Task is being validated |
| Classified | Task is classified and categorized |
| Awaiting assignment | Task awaiting assignment to an agent or human |
| Assigned | Task assigned to an agent, human, or team |
| Awaiting approval | Task awaiting approval |
| Planned | Task planning completed |
| Ready | Task ready for execution |
| Queued | Task queued for execution |
| Running | Task actively executing |
| Waiting for dependency | Task waiting for dependency completion |
| Waiting for human input | Task waiting for human input |
| Paused | Task paused |
| Retrying | Task retrying after failure |
| Completed | Task completed successfully |
| Failed | Task failed |
| Cancelled | Task cancelled |
| Expired | Task expired without completion |
| Escalated | Task escalated |

## 4. Task Lifecycle Transitions

| From State | To State | Authorised Actor | Required Approval |
|------------|----------|-----------------|-------------------|
| Received | Validating | System | None |
| Validating | Classified | System | None |
| Classified | Awaiting assignment | System | None |
| Awaiting assignment | Assigned | Approved authority | Assignment approval |
| Assigned | Awaiting approval | System | Task approval |
| Awaiting approval | Planned | Approved authority | Approval authority |
| Planned | Ready | System | Planning complete |
| Ready | Queued | System | Queue availability |
| Queued | Running | System | Execution slot available |
| Running | Waiting for dependency | System | Dependency not met |
| Waiting for dependency | Running | System | Dependency resolved |
| Running | Waiting for human input | System | Human input required |
| Waiting for human input | Running | System | Human input provided |
| Running | Paused | Approved authority | Pause authorisation |
| Paused | Running | Approved authority | Resume authorisation |
| Running | Retrying | System | Retry policy triggered |
| Running | Completed | System | Task complete |
| Running | Failed | System | Task failed |
| Running | Cancelled | Approved authority | Cancellation authorisation |
| Running | Escalated | Approved authority | Escalation authorisation |
| Any state | Revoked | Approved authority | Revocation authorisation |

## 4. Duplicate Detection Rules

| Rule | Description |
|------|-------------|
| Idempotency key | Each task submission includes an idempotency key |
| Duplicate detection | Duplicate task submissions are detected and rejected |
| Retry deduplication | Retry attempts with same idempotency key are deduplicated |

## 5. What is NOT done in this phase

- No task management system is deployed
- No tasks are created or assigned
- No task lifecycle is enforced

---
*Agent Task Model established for Phase 009*