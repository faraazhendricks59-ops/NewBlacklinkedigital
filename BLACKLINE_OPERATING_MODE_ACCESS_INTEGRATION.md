# BLACKLINE OPERATING MODE ACCESS INTEGRATION

## 1. Purpose

This document integrates the identity system with the three Blackline operating modes.

Operating mode integration definition only; no operating mode service is claimed as implemented.

## 2. Operating modes

| Mode | Description |
|------|-------------|
| Automation Mode | Owner operates with approved agents and automations; additional human workers may not be active participants |
| Workforce Mode | Authorised human workers access their approved operational responsibilities |
| Hybrid Mode | Human workers and agents collaborate under defined permission and delegation rules |

## 3. Integration rules

- The selected mode must not automatically override the central permission engine
- Operating mode determines the system's authorised operating configuration
- Mode changes do not grant individual principals unrestricted permissions
- Mode changes are authenticated, authorised, recorded and validated
- Historical authorisation records remain intact unless explicitly changed (Automation Mode does not automatically revoke all workers)

## 4. What is NOT done in this phase

- No operating mode service is deployed
- No mode changes are activated

---
*Operating Mode Access Integration established for Phase 004*