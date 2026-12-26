# BLACKLINE AGENT REGISTRY SCHEMA

## 1. Purpose

This document defines the agent registry schema for Blackline Digital's Agent Operating System (Division 09 — Agent OS & Workforce-Aware Orchestration Platform).

Schema definition only; no agent registry is claimed as implemented unless separately verified.

## 2. Agent identity record

| Field | Type | Description | Required |
|-------|------|-------------|----------|
| agent_id | UUID | Unique agent identifier | Yes |
| agent_name | String | Human-readable agent name | Yes |
| internal_name | String | Internal reference name | Yes |
| description | String | Description and operational purpose | Yes |
| agent_category | String | Agent category | Yes |
| agent_type | String | Agent type | Yes |
| owner_identity | String | Owner or responsible department identity | Yes |
| agent_version | String | Agent version | Yes |
| lifecycle_status | String | Lifecycle state | Yes |
| assigned_operating_mode | String | Assigned operating mode | Yes |
| approved_capabilities | Array<String> | Approved capability scope | Yes |
| skill_references | Array<String> | Skill references | Yes |
| tool_references | Array<String> | Tool references | Yes |
| permission_profile | String | Permission profile | Yes |
| resource_and_budget_limits | String | Resource and budget limits | Yes |
| execution_environment_requirements | String | Execution environment requirements | Yes |
| memory_access_classification | String | Memory access classification | Yes |
| risk_classification | String | Risk classification | Yes |
| approval_requirements | String | Approval requirements | Yes |
| human_supervisor_or_escalation_owner | String | Human supervisor or escalation owner | Yes |
| health_and_availability_state | String | Health and availability state | Yes |
| creation_timestamp | Timestamp | Creation timestamp | Yes |
| modification_timestamp | Timestamp | Last modification timestamp | Yes |
| registration_provenance | String | Registration provenance | Yes |
| deprecation_retirement_information | String | Deprecation and retirement information | No |

## 3. Agent lifecycle states

| State | Description |
|-------|-------------|
| Draft | Agent definition created, not yet registered |
| Registered | Agent registered but not yet verified or approved |
| Pending approval | Agent registration awaiting approval |
| Approved | Agent registration approved and ready for provisioning |
| Provisioning | Agent provisioning in progress |
| Ready | Agent ready for task assignment |
| Active | Agent actively executing tasks |
| Busy | Agent actively executing one or more tasks |
| Paused | Agent paused; no new task dispatch |
| Suspended | Agent suspended; existing tasks paused, no new dispatch |
| Restricted | Agent restricted; limited capability access |
| Degraded | Agent degraded; reduced capability |
| Failed | Agent failed; recovery required |
| Retiring | Agent retiring; no new tasks, completing current |
| Retired | Agent retired; no further tasks |
| Revoked | Agent revoked; access revoked, cannot be reactivated |

## 3. Agent lifecycle transitions

| From state | To state | Authorised actor | Required approvals |
|------------|----------|-----------------|-------------------|
| Draft | Registered | Approved authority | Registration authority |
| Registered | Pending approval | Approved authority | Approval authority |
| Pending approval | Approved | Approved authority | Approval authority |
| Approved | Provisioning | Approved authority | Activation authorisation |
| Provisioning | Ready | System | Provisioning complete |
| Ready | Active | System | Task assignment |
| Active | Busy | System | Task start |
| Busy | Ready | System | Task complete |
| Active | Paused | Owner or authorised actor | Pause authorisation |
| Paused | Ready | Approved authority | Reactivation authorisation |
| Active | Suspended | Owner or authorised actor | Suspension authorisation |
| Suspended | Active | Approved authority | Reactivation authorisation |
| Active | Revoked | Owner or authorised revocation authority | Revocation authorisation |
| Revoked | Retired | Owner | Revocation authority |
| Retired | Retired | Owner | Retirement authorisation |
| Revoked | Rejected | Owner | Revocation authorisation |
| Any state | Revoked | Owner or authorised revocation authority | Revocation authorisation |

## 3. Agent lifecycle rules

| Rule | Description |
|------|-------------|
| No automatic activation | An agent must not become operational merely because a record exists |
| Approval required | Activation requires explicit approval |
| Revocation prevents new work | Revoked agents cannot receive new tasks |
| Revocation invalidates access | Revocation invalidates applicable access paths |
| Health checks | Agent health and availability state is tracked |
| Audit events | All lifecycle transitions are audited |

## 4. What is NOT done in this phase

- No agent registry is deployed
- No agents are registered or activated
- No agent lifecycle enforcement is activated

---
*Agent Registry Schema established for Phase 009*