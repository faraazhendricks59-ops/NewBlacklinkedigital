# BLACKLINE AGENT BUDGET AND QUOTA GOVERNANCE

## 1. Purpose

This document defines budget and quota governance for Blackline Digital's Agent Operating System.

Specification definition only; no budget management system is claimed as implemented unless separately verified.

## 2. Budget Levels

| Level | Description |
|-------|-------------|
| Organisation level | Organisation-wide budget limits |
| Department level | Department-level budget limits |
| Agent level | Agent-level budget limits |
| Team level | Team-level budget limits |
| Task level | Task-level budget limits |
| Workflow level | Workflow-level budget limits |
| Execution-environment level | Execution-environment level budget limits |

## 3. Budget Types

| Budget Type | Description |
|-------------|-------------|
| Model usage | Model usage budget |
| Token consumption | Token consumption budget |
| Provider costs | Provider costs budget |
| Tool calls | Tool calls budget |
| Execution time | Execution time budget |
| Compute consumption | Compute consumption budget |
| Storage usage | Storage usage budget |
| Network usage | Network usage budget |
| Retry consumption | Retry consumption budget |
| External API usage | External API usage budget |

## 4. Budget Rules

| Rule | Description |
|------|-------------|
| Atomic reservations | Budget reservations are atomic |
| No bypass | Budget exhaustion prevents new task assignment |
| Concurrent reservation safety | Concurrent reservations are handled safely |
| Reservation settlement | Budget reservations are settled |
| Cancellation handling | Cancellation releases budget reservations |
| Usage uncertainty | Usage uncertainty is handled |

## 5. Budget Behaviour on Events

| Event | Behaviour |
|-------|-------------|
| Budget exhausted | Task cannot proceed; task is paused or rejected |
| Provider cannot report usage | Agent is paused or task fails |
| Usage data is delayed | Task proceeds with estimated usage |
| Task exceeds reservation | Task is paused or rejected |
| Task is cancelled | Budget reservation is released |
| Retry is requested | Retry budget is checked |
| Budget reservation expires | Reservation expires; task is paused |

## 6. What is NOT done in this phase

- No budget management system is deployed
- No budgets are configured or enforced
- No agent budgets are created

---
*Agent Budget and Quota Governance established for Phase 009*