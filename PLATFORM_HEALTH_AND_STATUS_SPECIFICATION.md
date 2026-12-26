# PLATFORM HEALTH AND STATUS SPECIFICATION

## 1. Purpose

This document establishes a consistent platform health model for Blackline Digital's Core Platform.

Specification foundation only; no health monitoring service is claimed as implemented.

## 2. Health dimensions

| Dimension | Description |
|-----------|-------------|
| Liveness | The service process is alive |
| Readiness | The service is ready to accept work |
| Dependency health | The service's dependencies are healthy |
| Authorisation | The service is authorised to operate |
| Enablement | The service is enabled by platform policy |

A service is fully operational only when all dimensions are healthy.

## 3. Health report

A health report contains:
- serviceId
- liveness (healthy/unhealthy)
- readiness (ready/not-ready)
- dependencyHealth (healthy/degraded/unhealthy)
- operationalStatus (operational/degraded/outage)
- version
- lastSuccessfulHealthCheck (timestamp)
- errorClassification (if unhealthy)

## 4. Health reporting rules

- Services report liveness, readiness, dependency health, operational status, version, and last successful health check.
- Health reporting must not disclose secrets or sensitive internal details to unauthorised callers.
- Health endpoints are distinct from administrative APIs.
- Health transitions are recorded (healthy → degraded → unhealthy).

## 5. Relationship to observability

- Division 20 (Observability, Reliability and Business Continuity) owns observability and reliability (Phases 196–200).
- The Core Platform health model provides the foundation that Division 20 builds on.
- Health data feeds into metrics, tracing, and alerting.

## 6. Status models

| Status | Meaning |
|--------|---------|
| Operational | All health dimensions healthy |
| Degraded | Some dimensions impaired; service still working |
| Outage | Service is not operational |
| Maintenance | Service is intentionally down for maintenance |

---
*Platform Health and Status Specification established for Phase 002*