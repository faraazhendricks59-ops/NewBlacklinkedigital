# BLACKLINE DATABASE CONNECTION AND PERFORMANCE STANDARD

## 1. Purpose

This document establishes database performance and connection standards for Blackline Digital.

Performance standard definition only; no connection pool is configured.

## 2. Connection management

| Element | Standard |
|---------|----------|
| Connection pooling | Configured per service with defined limits |
| Connection limits | Defined per environment and service |
| Timeouts | Defined per operation type |
| Idle connections | Reaped after configured idle period |
| Query cancellation | Supported for long-running queries |
| Retry behaviour | Exponential backoff with jitter |

## 3. Query performance

| Element | Standard |
|---------|----------|
| Index design | Indexes on foreign keys and frequently queried columns |
| Query planning | Execution plans reviewed for critical queries |
| Pagination | Cursor-based or offset-based with defined page sizes |
| Large data retrieval | Streaming where supported; no unbounded result sets |
| N+1 prevention | Eager loading or batch queries where appropriate |
| Long-running transactions | Minimised; bounded duration |
| Lock contention | Monitored; addressed through design |

## 4. AI agent and worker connections

Avoid uncontrolled connection growth from AI agents and background workers:
- Agents and workers share connection pools where possible.
- Connection limits per agent/worker category.
- Idle connections reaped promptly.

## 5. Performance measurement

Define performance measurement practices:
- Query latency percentiles.
- Connection pool utilisation.
- Slow query log.
- Index usage statistics.

Do not create arbitrary performance targets without understanding the actual runtime, hosting, and workload.

## 6. What is NOT done in this phase

- No connection pool is configured.
- No performance targets are set against a runtime (none exists).

---
*Database Connection and Performance Standard established for Phase 003*