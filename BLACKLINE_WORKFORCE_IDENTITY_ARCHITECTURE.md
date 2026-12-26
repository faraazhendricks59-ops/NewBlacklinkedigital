# BLACKLINE WORKFORCE IDENTITY ARCHITECTURE

## 1. Purpose

This document defines the identity and workforce management foundations for authorised human workers in Blackline Digital.

Workforce identity definition only; no workforce management service is claimed as implemented.

## 2. Workforce concepts

| Concept | Description |
|---------|-------------|
| Worker identity reference | Reference to a principal identity of type worker |
| Worker profile | Worker profile information |
| Department membership | Department to which a worker belongs |
| Team membership | Team to which a worker belongs |
| Position or responsibility | Worker's position or responsibility |
| Role assignments | Roles assigned to the worker |
| Supervisor relationships | Supervisor reporting relationships |
| Work status | Worker's work status |
| Availability status | Worker's availability (active, unavailable, etc.) |
| Assignment permissions | Permissions for assignments |
| Onboarding | Worker onboarding workflow |
| Access review | Periodic access reviews |
| Suspension | Worker suspension |
| Offboarding | Worker offboarding workflow |
| Historical workforce records | Preserved historical records |

## 3. Workforce states

A worker may be:
- Authorised but offline (authorisation is not session-dependent)
- Active but temporarily unavailable
- Suspended (without deleting historical records)

A worker is not automatically revoked merely because the system is operating in Automation Mode.

## 4. Workforce attributes

| Field | Description |
|-------|-------------|
| worker_id | UUID primary key (references identity) |
| profile | Worker profile |
| department_id | Department reference |
| team_id | Team reference |
| position | Position or responsibility |
| supervisor_id | Supervisor reference |
| work_status | Work status |
| availability_status | Availability status |
| role_assignments | Assigned roles |
| created_at | Creation timestamp |
| updated_at | Last update timestamp |

## 5. Separation of concerns

- Employment or commercial relationship information is separate from authentication credentials
- Worker authorisation is distinct from active session
- Offline workers remain authorised unless access is explicitly changed

## 6. What is NOT done in this phase

- No workforce management service is deployed
- No workers are created (no fake accounts)
- No departments or teams are pre-populated

---
*Workforce Identity Architecture established for Phase 004*