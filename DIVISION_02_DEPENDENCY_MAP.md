# DIVISION 02 DEPENDENCY MAP

## 1. Purpose

This document maps the dependencies of Division 02 — Core Platform and Control Plane — on other divisions, and the dependencies other divisions have on Division 02.

Dependency map only; no implementation is claimed.

## 2. Division 02 dependencies ON other divisions

| Source → Destination | Dependency purpose | Required capability | Interface | Blocking | Required state |
|----------------------|-------------------|---------------------|-----------|----------|----------------|
| 02 → 01 | Control Plane operates under governance | Governance approval, standards | Governance API | Blocking | Approved |
| 02 → 04 | Service identity validation | Authentication, sessions | Identity API | Blocking | Implemented |
| 02 → 05 | Security policy enforcement | Security policies | Security policy API | Blocking | Designed |
| 02 → 09 | Secret references resolved | Secret storage/retrieval | Secrets API | Blocking | Designed |

## 3. Other divisions dependent ON Division 02

| Source → Destination | Dependency purpose | Required capability | Interface | Blocking | Required state |
|----------------------|-------------------|---------------------|-----------|----------|----------------|
| 03 → 02 | Data service registers with control plane | Service registration, configuration | Control plane API | Blocking | Implemented |
| 04 → 02 | Identity service registers with control plane | Service registration, trust | Control plane API | Blocking | Implemented |
| 06 → 02 | Edge services register with control plane | Service registration | Control plane API | Blocking | Implemented |
| 07 → 02 | Hosting registers with control plane | Service registration | Control plane API | Blocking | Implemented |
| 08 → 02 | API gateway routes via control plane | Service discovery | Control plane API | Blocking | Implemented |
| 09 → 02 | Secrets service registers with control plane | Service registration | Control plane API | Blocking | Implemented |
| 10 → 02 | Agent services register with control plane | Service registration | Control plane API | Blocking | Implemented |
| 13 → 02 | Dev spaces register with control plane | Service registration | Control plane API | Blocking | Implemented |
| 15 → 02 | Delivery service registers with control plane | Service registration | Control plane API | Blocking | Implemented |

## 4. Dependency rules

- A later phase must not assume an earlier capability exists unless that capability's phase has reached its required state.
- Blocking dependencies must reach the required state before the dependent phase begins implementation.
- Cross-division dependencies use documented interfaces only; no direct cross-division database access.
- Circular dependencies are prohibited.

---
*Division 02 Dependency Map established for Phase 002*