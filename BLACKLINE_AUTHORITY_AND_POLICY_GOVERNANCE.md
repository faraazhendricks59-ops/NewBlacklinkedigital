# BLACKLINE AUTHORITY AND POLICY GOVERNANCE

## 1. Purpose

This document establishes the common authority and policy model across every Blackline Digital division. It ensures protected actions are authorised on the server, no division creates a competing unrestricted permission system, and the owner retains ultimate authority in every mode.

## 2. Authority Principles

- **Owner authority**: The company operator holds ultimate authority over the system in every operating mode.
- **Server-side enforcement**: All authorisation decisions enforced on the server; no client-side bypass.
- **Default deny**: No access unless explicitly granted.
- **Central authority model**: One policy model serves all divisions; no competing permission systems.
- **No bypass**: No agent, worker, integration, or service may bypass the central authority model.

## 3. Principal Types

| Type | Description | Authority Scope |
|------|-------------|-----------------|
| Owner | Company operator | Ultimate authority; approves all changes, payments, emergency controls |
| Authorised human worker | Explicitly invited and authorised | Scoped by role, department, assignment |
| External client | External principal | Narrowly scoped to own client-facing resources only |
| AI agent | Registered identity | Scoped by capabilities, permissions, budget, approvals |
| Service identity | Backend service | Scoped to its own domain responsibilities |
| Integration identity | Third-party integration | Scoped to declared integration permissions |

## 4. Policy Decision Factors

The policy engine considers all relevant factors:

- Principal identity
- Principal type
- Role
- Permission
- Resource
- Resource ownership
- Project
- Environment
- Action
- Risk level
- Session and device trust
- Time restrictions
- Budget
- Required approvals
- Delegated authority

A decision is ALLOW only when all applicable factors are satisfied; otherwise DENY (default deny).

## 5. Policy Model Operation

1. A principal requests an action on a resource.
2. The policy engine evaluates the request against all applicable factors.
3. If approved and no separate approval gate is required, the action proceeds.
4. If an approval gate is required, the action is pending until authorised.
5. The decision and rationale are logged for audit.

## 6. Approval Gates

Actions requiring explicit approval:
- Production changes
- Financial transactions (payments disabled until owner authorises)
- Access grants to sensitive resources (Confidential/Restricted)
- Agent capability expansion
- Budget increases
- Emergency control activation
- Architecture changes (ADR approval)

Approval states tracked by Division 01/21; execution services check approval state before executing gated actions.

## 7. Separation of Reasoning and Execution

- Agent reasoning (planning, analysis) is separate from execution authority.
- An agent may reason about a task without having permission to execute it.
- Planning, reasoning, tool access, and execution authority are separate concepts.
- Execution requires separate, explicitly granted permission.

## 8. Operating Modes and Authority

| Mode | Description | Authority |
|------|-------------|-----------|
| Automation Mode | Operator with AI agents, no additional workers | Owner + agents within scopes |
| Workforce Mode | Operator with authorised human workers | Owner + workers within roles |
| Hybrid Mode | Workers and agents collaborate | Owner retains ultimate authority |

- The selected operating mode is an explicit system configuration.
- Mode is not inferred from whether workers are online.
- Offline workers remain authorised unless access explicitly changed.
- Mode transitions preserve task continuity, permissions, and audit history.

## 9. Division Boundaries

- Division 04 (IAM) owns identity, authentication, sessions, RBAC/ABAC.
- Division 05 (Security) owns policy enforcement standards and trust boundaries.
- Division 02 (Control Plane) enforces approval requirements and budgets.
- Division 10 (Agent OS) enforces agent-specific scopes and budgets.
- No division may create a competing unrestricted permission system.

## 10. Integration with Other Divisions

- Policy engine works with Division 04 (identity) for principal resolution.
- Works with Division 05 (security) for threat context and audit.
- Works with Division 02 (control plane) for approval state and budgets.
- Works with Division 10 (agents) for agent-specific policy.
- All divisions consult the policy engine before executing protected actions.

---
*Authority and Policy Governance established for Phase 001*