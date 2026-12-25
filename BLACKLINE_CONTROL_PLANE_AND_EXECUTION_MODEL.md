# BLACKLINE CONTROL PLANE AND EXECUTION MODEL

## 1. Purpose

This document establishes the foundational distinction between the control plane and workload execution in Blackline Digital. It defines what each plane coordinates, their boundaries, authority model, interfaces, security requirements, failure modes, and recovery requirements. This is architecture documentation only; no capability is claimed as implemented unless separately verified.

## 2. Control Plane

### 2.1 Purpose

The control plane is the central coordination and governance layer of Blackline Digital. It makes decisions, maintains state, enforces policy, and orchestrates services. It does **not** perform the actual work of agents, applications, integrations, or engineering environments.

### 2.2 Responsibilities

The control plane coordinates:

1. **Service registration and discovery** — all backend services register with the control plane; services discover each other through the control plane registry.
2. **System configuration** — the control plane maintains system configuration as the source of truth.
3. **Identity and service trust** — the control plane establishes trust between services and verifies service identities.
4. **Permissions and policy decisions** — the control plane evaluates and enforces permission and policy decisions for all principals.
5. **Agent registration** — AI agents register with the control plane with defined identities, scopes, permissions, and budgets.
6. **Workflow policies** — the control plane defines and enforces workflow policies.
7. **Capability controls** — the control plane manages capability enablement and restriction.
8. **Budgets and quotas** — the control plane tracks and enforces resource budgets and quotas.
9. **Approval requirements** — the control plane tracks approval states and gates actions requiring approval.
10. **Emergency controls** — the control plane manages kill switches, circuit breakers, and emergency shutdown.
11. **System health and operational status** — the control plane aggregates and reports system health.

### 2.3 Boundaries

- The control plane **coordinates** but does **not execute** workloads.
- The control plane must **not** become an unrestricted execution environment.
- Execution services register with the control plane and receive narrowly scoped authority.
- The control plane exposes APIs for query and command, but execution is delegated to execution services.

### 2.4 Data Owned

- Service registry entries
- System configuration values
- Policy definitions
- Budget and quota records
- Approval states
- Emergency control states
- Service trust records

### 2.5 Interfaces

- Control plane API (internal, versioned, authenticated, authorised)
- Service registry query interface
- Configuration read/write interface
- Policy decision interface

### 2.6 Security Requirements

- Service trust handshake before any service registers
- Authenticated and authorised access to control plane APIs
- Emergency controls require explicit authorisation
- Control plane access restricted to operator and authorised services

### 2.7 Failure Modes and Recovery

| Failure Mode | Recovery |
|-------------|----------|
| Control plane unavailable | Control plane failover to standby; services re-register on recovery |
| Service registry corruption | Registry restore from version-controlled snapshots |
| Configuration drift | Configuration restore from version control; re-sync services |
| Emergency control misuse | Emergency control authorisation audit; rollback of unauthorised activations |

## 3. Workload Execution

### 3.1 Purpose

Workload execution handles the actual work performed by agents, applications, integrations, workflows, and engineering environments. Execution services operate with narrowly scoped authority and are independently monitored.

### 3.2 Responsibilities

Workload execution services:

1. **Execute approved work** — perform tasks assigned by the control plane or authorised principals.
2. **Operate within narrowly scoped authority** — execution services receive only the permissions needed for their specific work.
3. **Report execution results** — execution status, results, and errors are reported back to the control plane.
4. **Maintain execution audit trails** — all execution decisions and actions are logged.
5. **Respect budgets and quotas** — execution stops when resource budgets are exceeded.
6. **Require approval for gated actions** — actions requiring approval are not executed without control plane authorisation.

### 3.3 Boundaries

- Execution services are **independently monitored** — separate from control plane monitoring.
- Execution authority and reasoning capability are **separate concepts** — an agent may reason about a task without having permission to execute it.
- Execution services cannot bypass the control plane's authority model.
- Ordinary web application hosting is not suitable for long-running coding agents, builds, or arbitrary terminal workloads.

### 3.4 Data Owned

- Execution records and results
- Execution logs
- Resource usage metrics
- Execution audit trails

### 3.5 Interfaces

- Execution API (narrowly scoped, authenticated)
- Execution result reporting interface
- Resource usage reporting interface

### 3.6 Security Requirements

- Narrowly scoped authority — least privilege for each execution service
- Independent monitoring of execution services
- Execution sandboxing where applicable
- Credential isolation for execution environments

### 3.7 Failure Modes and Recovery

| Failure Mode | Recovery |
|-------------|----------|
| Execution service crash | Execution service restart; in-flight tasks reassigned |
| Budget exhaustion | Task paused; owner notified; budget review required |
| Execution timeout | Task terminated; partial results preserved; retry with approval |
| Credential leakage in execution | Credential rotation; execution environment destroyed and recreated |

## 4. Authority Model

### 4.1 Separation of Reasoning and Execution

| Concept | Definition | Controlled By |
|---------|-----------|---------------|
| Reasoning | The ability to analyse, plan, and recommend actions | Agent's model and context |
| Execution authority | The permission to perform an action | Control plane policy and approval |
| Tool access | The ability to call specific tools or integrations | Explicitly granted, scoped permission |

An agent's ability to reason about a task must **never** automatically grant it permission to execute that task. Planning, reasoning, tool access, and execution authority are separate concepts.

### 4.2 Approval Gates

Actions requiring approval include:
- Production changes
- Financial transactions
- Access grants to sensitive resources
- Agent capability expansion
- Budget increases
- Emergency control activation

Approval states are tracked by the control plane. Execution services check approval state before executing gated actions.

### 4.3 Emergency Controls

Emergency controls include:
- Kill switches for services and agents
- Circuit breakers for workflows
- Emergency shutdown of agents
- Budget freeze

Emergency controls are activated through the control plane with explicit authorisation. Execution services must respond to emergency controls immediately.

## 5. Interaction Flow

```
1. Principal (operator/worker/agent) submits a request
2. Control plane authenticates and authorises the principal
3. Control plane evaluates policy and approval state
4. If approved, control plane delegates execution to an execution service
5. Execution service performs the work within its scoped authority
6. Execution service reports results to the control plane
7. Control plane records results and updates state
8. Results are returned to the principal
```

## 6. Security Summary

- The control plane is the single point of policy decision.
- Execution services are the single point of work performance.
- Neither plane can bypass the other's authority boundaries.
- Execution authority is narrowly scoped and independently monitored.
- No agent, worker, integration, or service may bypass the central authority model.

---
*Control Plane and Execution Model established for Phase 000*