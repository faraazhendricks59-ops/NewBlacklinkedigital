# BLACKLINE TRUST BOUNDARY SPECIFICATION

## 1. Purpose

This document establishes explicit trust boundaries for Blackline Digital.

Trust boundary definition only; no network or runtime enforcement is claimed as implemented.

## 2. Trust boundaries

| Boundary | Separates | Zero-trust requirements |
|----------|-----------|------------------------|
| Public internet ↔ Blackline services | External internet and internal services | Authenticate all inbound; WAF; rate limit; TLS |
| External clients ↔ Internal workforce | Client-facing services and internal services | Strict identity separation; no client access to internal data |
| Owner ↔ Delegated workforce | Owner operations and delegated operations | Owner approval for sensitive actions; delegation limits |
| Human users ↔ AI agents | Human principal identities and agent identities | Separate identities; agent scope limits; no agent impersonation |
| Agents ↔ Tools | Agent execution and tool invocation | Tool permission checks; scope limits; approval requirements |
| Control plane ↔ Workload execution | Control plane services and execution services | Service-to-service auth; narrowly scoped authority |
| Application services ↔ Databases | Application services and database layer | Parameterised queries; least privilege; encryption at rest |
| Internal services ↔ External providers | Internal services and third-party providers | Provider adapters; credential isolation; outbound restrictions |
| Development environments ↔ Production | Dev/test/staging and production | Environment isolation; no prod data in dev; separate credentials |
| Trusted integrations ↔ Untrusted inbound data | Integration services and external data | Input validation; malware scanning; content verification |

## 3. Zero-trust principles

- Never trust a request solely because it originates internally
- Authenticate service-to-service communication
- Authorise every protected operation
- Apply least privilege
- Verify contextual trust
- Limit access duration
- Validate resource ownership
- Restrict network egress
- Revalidate sensitive operations
- Record security-relevant decisions

## 4. Inheritance rules

- No agent, worker, service or integration inherits unrestricted authority because another trusted component initiated its execution
- Each principal must be independently authenticated and authorised
- Delegated authority is explicit, limited and revocable

## 5. What is NOT done in this phase

- No network segmentation is configured
- No trust boundary is enforced at runtime
- No production infrastructure is changed

---
*Trust Boundary Specification established for Phase 005*