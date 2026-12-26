# BLACKLINE AGENT TESTING STANDARD

## 1. Purpose

This document defines testing standards for Blackline Digital's Agent Operating System.

Testing definition only; no tests are claimed as executed unless separately verified.

## 2. Agent Lifecycle Tests

| Test | Description |
|------|-------------|
| Valid transitions | Valid agent lifecycle transitions are tested |
| Invalid transitions | Invalid agent lifecycle transitions are rejected |
| Activation prerequisites | Activation prerequisites are verified |
| Suspension | Agent suspension is tested |
| Revocation | Agent revocation is tested |
| Retired-agent restrictions | Retired-agent restrictions are enforced |

## 3. Identity and Authority Tests

| Test | Description |
|------|-------------|
| Agent identity separation | Agent identity separation is verified |
| Role and scope evaluation | Role and scope evaluation is verified |
| Denied privileged operations | Denied privileged operations are rejected |
| Delegation cannot increase authority | Delegation cannot increase authority |
| Revoked identities cannot execute new work | Revoked identities cannot execute new work |

## 4. Operating Mode Tests

| Test | Description |
|------|-------------|
| Automation Mode restrictions | Automation Mode restrictions are verified |
| Workforce Mode assignment behaviour | Workforce Mode assignment behaviour is verified |
| Hybrid Mode collaboration | Hybrid Mode collaboration is verified |
| Mode transitions | Mode transitions are verified |
| Offline workers do not trigger mode changes | Offline workers do not trigger mode changes |

## 5. Task and Orchestration Tests

| Test | Description |
|------|-------------|
| Task creation | Task creation is verified |
| Assignment | Task assignment is verified |
| Reassignment | Task reassignment is verified |
| Dependencies | Task dependencies are verified |
| Idempotency | Idempotency is verified |
| Duplicate-event protection | Duplicate-event protection is verified |
| Cancellation | Task cancellation is verified |
| Recovery | Task recovery is verified |
| Invalid task transitions | Invalid task transitions are verified |

## 6. Multi-agent Collaboration Tests

| Test | Description |
|------|-------------|
| Valid team membership | Valid team membership is verified |
| Scoped delegation | Scoped delegation is verified |
| Bounded task delegation | Bounded task delegation is verified |
| Delegation-depth limits | Delegation-depth limits are verified |
| Parallel execution limits | Parallel execution limits are verified |
| Prevention of recursive task loops | Recursive task loops are prevented |

## 7. Human Supervision Tests

| Test | Description |
|------|-------------|
| Approval required | Approval required is verified |
| Approval granted | Approval granted is verified |
| Approval rejected | Approval rejected is verified |
| Approval expiry | Approval expiry is verified |
| Wrong approver denied | Wrong approver denied |
| Self-approval prevented | Self-approval prevented |
| Escalation routing | Escalation routing is verified |

## 8. Budget and Quota Tests

| Test | Description |
|------|-------------|
| Budget reservation | Budget reservation is verified |
| Concurrent reservation safety | Concurrent reservation safety is verified |
| Budget exhaustion | Budget exhaustion is verified |
| Reservation settlement | Reservation settlement is verified |
| Cancellation handling | Cancellation handling is verified |
| Usage uncertainty | Usage uncertainty is verified |

## 9. Security and Isolation Tests

| Test | Description |
|------|-------------|
| Cross-client access denied | Cross-client access is denied |
| Cross-project access denied | Cross-project access is denied |
| Unauthorised tool invocation denied | Unauthorised tool invocation is denied |
| Secret values excluded from logs | Secret values are excluded from logs |
| Prompt content cannot override policy | Prompt content cannot override policy |
| Queue messages cannot bypass authorisation | Queue messages cannot bypass authorisation |
| Emergency controls require correct authority | Emergency controls require correct authority |

## 10. Reliability Tests

| Test | Description |
|------|-------------|
| Provider outage | Provider outage is verified |
| Queue interruption | Queue interruption is verified |
| Database failure | Database failure is verified |
| Agent crash | Agent crash is verified |
| Stale lease recovery | Stale lease recovery is verified |
| Duplicate delivery | Duplicate delivery is verified |
| Partial execution recovery | Partial execution recovery is verified |

## 6. What is NOT done in this phase

- No testing system is deployed
- No tests are executed against live agents
- No real agents are used in testing

---
*Agent Testing Standard established for Phase 009*