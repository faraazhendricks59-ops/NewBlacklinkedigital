# BLACKLINE AGENT ASSIGNMENT AND DELEGATION

## 1. Purpose

This document defines agent assignment and delegation for Blackline Digital's Agent Operating System.

Assignment definition only; no assignment engine is claimed as implemented unless separately verified.

## 2. Assignment Model

| Field | Description |
|-------|-------------|
| Assignment ID | Unique assignment identifier |
| Task ID | Task being assigned |
| Assigned human/agent/team | Assignee identity |
| Scope | Assignment scope |
| Responsible identity | Responsible identity |
| Expected outcome | Expected outcome |
| Applicable constraints | Applicable constraints |

## 3. Assignment Rules

| Rule | Description |
|------|-------------|
| Assignment cannot exceed issuer authority | Delegation cannot exceed issuer permissions |
| No circular delegation | Prevent circular delegation chains |
| Revoked agents cannot be assigned | Revoked/suspended/retired agents cannot receive assignments |
| Exclusive assignment | Task assignment is exclusive (no conflicting assignments) |
| Delegation cannot increase authority | Delegated agent cannot receive permissions delegator lacks |

## 4. Assignment Types

| Type | Description |
|------|-------------|
| Direct owner assignment | Owner directly assigns task |
| Authorised human assignment | Human worker assigns task |
| Policy-based automatic assignment | System assigns based on policy |
| Scheduled assignment | Time-based assignment |
| Team assignment | Team-level assignment |
| Reassignment | Reassignment of existing task |
| Cancellation | Cancellation of assignment |

## 5. What is NOT done in this phase

- No assignment engine is deployed
- No assignments are created or executed
- No agent tasks are assigned

---
*Agent Assignment and Delegation established for Phase 009*