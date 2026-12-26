# BLACKLINE AGENT DATA MODEL

## 1. Purpose

This document defines the data model for Blackline Digital's Agent Operating System.

Data model definition only; no database schema is claimed as implemented unless separately verified.

## 2. Agent Entities

| Entity | Description |
|--------|-------------|
| Agent definitions | Agent definitions |
| Agent versions | Agent versions |
| Agent identities | Agent identities |
| Agent lifecycle history | Agent lifecycle history |
| Agent capability assignments | Agent capability assignments |
| Agent supervisors | Agent supervisors |
| Agent teams | Agent teams |
| Team memberships | Team memberships |
| Task records | Task records |
| Task dependencies | Task dependencies |
| Task assignments | Task assignments |
| Task execution attempts | Task execution attempts |
| Task plans | Task plans |
| Delegation records | Delegation records |
| Approval requests | Approval requests |
| Approval decisions | Approval decisions |
| Escalation records | Escalation records |
| Budget policies | Budget policies |
| Budget reservations | Budget reservations |
| Usage records | Usage records |
| Scheduling records | Scheduling records |
| Workflow execution references | Workflow execution references |
| Agent health records | Agent health records |
| Emergency-control events | Emergency-control events |
| Audit references | Audit references |

## 3. Agent Model Fields

| Field | Description |
|-------|-------------|
| Agent ID | Unique agent identifier |
| Agent name | Human-readable agent name |
| Description | Description and operational purpose |
| Agent category | Agent category |
| Agent type | Agent type |
| Owner or responsible department | Owner or responsible department |
| Agent version | Agent version |
| Lifecycle status | Lifecycle status |
| Assigned operating mode | Assigned operating mode |
| Approved capabilities | Approved capabilities |
| Skill references | Skill references |
| Tool references | Tool references |
| Permission profile | Permission profile |
| Resource and budget limits | Resource and budget limits |
| Execution environment requirements | Execution environment requirements |
| Memory access classification | Memory access classification |
| Risk classification | Risk classification |
| Approval requirements | Approval requirements |
| Human supervisor or escalation owner | Human supervisor or escalation owner |
| Health and availability state | Health and availability state |
| Creation and modification timestamps | Creation and modification timestamps |
| Registration provenance | Registration provenance |
| Deprecation and retirement information | Deprecation and retirement information |

## 4. Agent Model Rules

| Rule | Description |
|------|-------------|
| Primary key | Each entity has a primary key |
| Relevant foreign keys | Relevant foreign keys are defined |
| Required fields | Required fields are defined |
| Optional fields | Optional fields are defined |
| Unique constraints | Unique constraints are defined |
| Indexes | Indexes are defined |
| Validation rules | Validation rules are defined |
| Lifecycle behaviour | Lifecycle behaviour is defined |
| Data classification | Data classification is defined |
| Retention requirements | Retention requirements are defined |
| Tenant and client-isolation implications | Tenant and client-isolation implications |

## 5. What is NOT done in this phase

- No data models are deployed
- No database schemas are created
- No migrations are executed

---
*Agent Data Model established for Phase 009*