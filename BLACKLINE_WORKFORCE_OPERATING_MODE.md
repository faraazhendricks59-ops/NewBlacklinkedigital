# BLACKLINE WORKFORCE OPERATING MODE SPECIFICATION

## 1. Purpose

This document defines the workforce operating mode architecture for Blackline Digital's Agent Operating System.

Specification definition only; no operating mode system is claimed as implemented unless separately verified.

## 2. Operating Modes

| Mode | Description |
|------|-------------|
| Automation Mode | Owner operates with approved agents and automations; no additional human workers (other than the owner) |
| Workforce Mode | Authorised human workers operate with AI agents under defined scopes, permissions, budgets, and approvals |
| Hybrid Mode | Human workers and AI agents collaborate; tasks assigned, delegated, escalated, and reviewed across both groups |

## 3. Automation Mode Requirements

| Requirement | Description |
|-------------|-------------|
| Agents receive only explicitly approved responsibilities | Agents receive only explicitly approved responsibilities |
| Work assigned according to defined policies | Work assigned according to defined policies |
| High-risk actions remain approval-gated | High-risk actions remain approval-gated |
| Agents cannot approve their own restricted operations | Agents cannot approve their own restricted operations |
| Human escalation routes to owner | Human escalation routes to the owner |
| Resource limits and emergency controls remain active | Resource limits and emergency controls remain active |
| Absence of workers never grants additional agent privileges | Absence of workers never grants additional agent privileges |

## 4. Workforce Mode Requirements

| Requirement | Description |
|-------------|-------------|
| Human assignments are explicit | Human assignments are explicit |
| Workers operate through assigned roles | Workers operate through assigned roles |
| Agents assist human workers within assigned authorities | Agents assist human workers within assigned authorities |
| Delegation and supervision are recorded | Delegation and supervision relationships are recorded |
| Human approval requirements are enforceable | Human approval requirements are enforceable |
| Agent tasks cannot replace human worker assignments | Agent tasks cannot replace human worker assignments |
| Worker availability is distinct from authorisation | Worker availability is distinct from worker authorisation |

## 5. Hybrid Mode Requirements

| Requirement | Description |
|-------------|-------------|
| Work assigned to humans, agents, or teams | Work can be assigned to humans, agents, or joint teams |
| Human and agent responsibilities are separately tracked | Human and agent responsibilities are separately tracked |
| Shared tasks have clear ownership | Shared tasks have clear ownership |
| Approval and escalation rules are explicit | Approval and escalation rules are explicit |
| Agent actions attributed to agent identity | Agent actions attributed to actual agent identity |
| Human actions attributed to human identity | Human actions attributed to actual human identity |

## 6. Operating Mode Transition Rules

| Rule | Description |
|------|-------------|
| Mode changes require authority | Mode changes require the correct authority |
| Mode target is validated | Target mode is validated |
| Reason and actor recorded | Reason and actor are recorded |
| Active assignments evaluated | Active assignments and workflows are evaluated |
| Transition policies applied | Transition policies are applied to existing tasks |
| Approval audit trail | Approval transition events produce auditable events |

## 7. Rules

| Rule | Description |
|------|-------------|
| Automation mode does not infer from offline workers | Do not infer Automation Mode merely because workers are offline |
| Workforce mode does not infer from online workers | Do not infer Workforce Mode because workers are online |
| Owner retains ultimate authority | Owner retains ultimate authority in every mode |

## 8. What is NOT done in this phase

- No operating mode service is deployed
- No mode transitions are executed
- No agent assignments are made

---
*Workforce Operating Model established for Phase 009*