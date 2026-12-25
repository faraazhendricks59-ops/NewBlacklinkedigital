# OPERATING MODE ARCHITECTURE

## Three Operating Modes

Blackline Digital operates in three distinct modes. Mode transitions must follow defined procedures and must not orphan tasks, alter permissions unexpectedly, or transfer authority to an agent.

### Automation Mode

**Used when:** No authorised human workers exist other than the owner.

**Capabilities:**
- Approved agents and automations can perform authorised operations within predefined permissions, scopes, budgets and approval policies
- Agents operate under declared scope and resource budget
- Restricted actions must wait for the required approval from the owner or delegated authority

**Governance:**
- All operations are auditable
- Agent permissions are strictly controlled via Division 10 (Agent OS)
- No human worker sessions exist — all activity is agent or automation-driven
- Owner retains ultimate authority and can override any agent action

**Key distinction:** Do not equate the number of active login sessions with the authorised workforce. In Automation Mode, there are no authorised human workers besides the owner, regardless of how many agent sessions are active.

---

### Workforce Mode

**Used when:** Authorised human workers are part of the organisation.

**Capabilities:**
- Supports teams, departments, assignments, responsibilities, supervision, delegation, and approval workflows
- Human workers have explicit identities and role-based permissions
- Delegation from humans to authorised agents is permitted within defined scopes
- Supervision and oversight mechanisms are active

**Governance:**
- Human identity is verified via Division 4 (Identity, Workforce and Access Management)
- All human actions are auditable and attributable
- Agent actions remain distinguishable from human actions
- Approval workflows may involve human-in-the-loop for restricted actions

**Key distinction:** Authorised workers are separate from active sessions. A worker who is currently offline or on leave does not cease to be an authorised worker. The system must track authorised workers separately from active sessions.

---

### Hybrid Mode

**Used when:** Collaboration between authorised workers and AI agents is required.

**Capabilities:**
- Supports genuine collaboration between human workers and AI agents
- Human and agent responsibilities remain distinguishable and auditable
- Tasks can be assigned to either humans or agents, or shared between them
- Approval workflows may involve both human and agent components
- Resource budgets can be shared or partitioned between human and agent tasks

**Governance:**
- Human identity verified via Division 4
- Agent identity and permissions verified via Division 10
- All actions are auditable with attribution to either human or agent
- Mode transitions must preserve task ownership and permission states
- No transfer of authority from human to agent or vice versa without explicit approval

**Key principles:**
1. Human and agent responsibilities must remain distinguishable and auditable — never merge identities or accountability
2. Mode transitions must not orphan tasks, alter permissions unexpectedly, or transfer authority to an agent
3. An offline worker does not cease to be an authorised worker — workforce status is independent of session status
4. All collaboration must be explicitly authorised and documented

---

### Mode Transition Rules

**General rules for all transitions:**
1. Transitions must be explicitly authorised by the owner or delegated authority
2. No task may be orphaned during transition — all tasks must retain ownership
3. No permissions may be altered unexpectedly — all permission changes must be documented and approved
4. No authority may be transferred to an agent without explicit approval
5. All transitions must be auditable with clear evidence

**Automation ↔ Workforce transition:**
- To Automation Mode: All human worker sessions must be explicitly terminated or suspended; workforce status updated to reflect no authorised workers besides owner
- To Workforce Mode: Authorised human workers must be explicitly invited and registered; workforce status updated; sessions created with proper identity verification

**Workforce ↔ Hybrid transition:**
- To Hybrid Mode: Authorised human workers and registered AI agents must both be present; collaboration protocols documented; task ownership clearly assigned
- To Workforce Mode: AI agent tasks must be explicitly reassigned or completed; agent sessions suspended or terminated; workforce status adjusted

**Automation ↔ Hybrid transition:**
- To Hybrid Mode: Authorised human workers must be invited; collaboration protocols established; task ownership assigned between humans and agents
- To Automation Mode: Human workers must be explicitly removed or suspended; all agent tasks must have approved scopes; workforce status updated

---
*Operating mode architecture established for Phase 001*