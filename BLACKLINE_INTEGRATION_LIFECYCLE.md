# BLACKLINE INTEGRATION LIFECYCLE STATE MACHINE

## 1. Purpose

This document defines the integration lifecycle management for Blackline Digital's Universal Integration Platform.

Lifecycle definition only; no integration lifecycle is claimed as implemented unless separately verified.

## 2. Integration lifecycle states

| State | Description |
|-------|-------------|
| Discovered | Provider has been discovered |
| Evaluation | Provider is under evaluation |
| Security review | Provider is under security review |
| Approval | Provider is approved |
| Configuration | Integration instance is configured |
| Connection verification | Connection is verified |
| Activation | Integration instance is activated |
| Monitoring | Integration instance is monitored |
| Restriction | Integration instance is restricted |
| Suspension | Integration instance is suspended |
| Reconnection | Integration instance is reconnected |
| Disconnection | Integration instance is disconnected |
| Retirement | Integration instance is retired |

## 3. Transition rules

| Transition | Authorised actor | Required permissions | Required approvals | Previous state | New state |
|------------|-----------------|---------------------|-------------------|---------------|-----------|
| Discovered → Evaluation | Owner | None | None | Discovered | Evaluation |
| Evaluation → Security review | Owner | Security review access | Security review | Evaluation | Security review |
| Security review → Approval | Owner | Security review approval | Security review approval | Security review | Approval |
| Approval → Configuration | Owner | Configuration authorisation | Configuration authorisation | Approval | Configuration |
| Configuration → Connection verification | Owner | Connection verification | Connection authorisation | Configuration | Connection verification |
| Connection verification → Activation | Owner | Activation authorisation | Activation authorisation | Connection verification | Activation |
| Activation → Monitoring | System | None | None | Activation | Monitoring |
| Monitoring → Restriction | Owner | Restriction authorisation | Restriction authorisation | Monitoring | Restriction |
| Restriction → Suspension | Owner | Suspension authorisation | Suspension authorisation | Restriction | Suspension |
| Suspension → Reconnection | Owner | Reconnection authorisation | Reconnection authorisation | Suspension | Reconnection |
| Suspension → Deprecation | Owner | Deprecation authorisation | Deprecation authorisation | Suspension | Deprecation |
| Deprecation → Retirement | Owner | Retirement authorisation | Retirement authorisation | Deprecation | Retirement |
| Reconnection → Active | Owner | Reactivation authorisation | Reactivation authorisation | Reconnection | Active |

## 4. Rules

| Rule | Description |
|------|-------------|
| Every transition has an authorised actor | Every lifecycle transition has an authorised actor |
| Every transition has required permissions | Every lifecycle transition has required permissions |
| Every transition has required approvals | Every lifecycle transition has required approvals |
| Every transition records previous state | Every transition records previous state |
| Every transition records new state | Every transition records new state |
| Every transition records reason | Every transition records reason |
| Every transition records audit event | Every transition records audit event |
| Disconnection revokes access | Disconnection revokes or invalidates the relevant access where supported by the provider |

## 5. What is NOT done in this phase

- No integration lifecycle system is deployed
- No integration lifecycle transitions are executed

---
*Integration Lifecycle State Machine established for Phase 008*