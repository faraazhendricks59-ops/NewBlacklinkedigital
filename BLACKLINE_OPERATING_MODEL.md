# BLACKLINE OPERATING MODEL

## Operating Modes

Blackline supports three distinct operating modes.

### Automation Mode

- The company operator operates without additional authorised human workers
- AI agents and automations may execute permitted tasks within defined scopes, permissions, budgets and approval policies
- The system must distinguish authorised workforce from available workforce from active sessions from suspended workforce from departed workforce
- Offline workers remain authorised unless their access is explicitly changed
- The system must not automatically change the operating mode merely because workers are offline
- The operator retains ultimate authority in every mode

### Workforce Mode

- Authorised human workers operate the system through assigned roles, departments, responsibilities and approval structures
- Agents may continue operating within their assigned authority
- The system must distinguish authorised workforce from available workforce from active sessions from suspended workforce from departed workforce
- Offline workers remain authorised unless their access is explicitly changed
- The operator retains ultimate authority in every mode

### Hybrid Mode

- Human workers and AI agents collaborate
- Tasks may be delegated between humans and agents, with explicit accountability, approvals and execution records
- The mode must never be inferred solely from whether workers are currently online
- The system must distinguish authorised workforce from available workforce from active sessions from suspended workforce from departed workforce
- Offline workers remain authorised unless their access is explicitly changed
- The operator retains ultimate authority in every mode

### Mode Transition Rules

- Mode changes must not orphan tasks, alter permissions unexpectedly or transfer authority to an agent
- An offline worker does not cease to be an authorised worker
- The system must distinguish between:
  - Authorised workforce (explicitly invited and permitted)
  - Available workforce (available for assignment)
  - Active sessions (currently logged in / active)
  - Suspended workers (temporarily deactivated but retains authorised status)
  - Departed workers (no longer employed/authorized, access removed)
- Mode transitions must preserve task continuity, permission states and audit history
- The operator retains ultimate authority in every mode transition

---
*Operating Model established for Phase 000*