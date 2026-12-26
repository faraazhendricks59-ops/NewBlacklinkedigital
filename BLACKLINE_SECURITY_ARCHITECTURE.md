# BLACKLINE SECURITY ARCHITECTURE

## 1. Purpose

This document defines the security architecture for Blackline Digital — the central security, privacy and trust architecture that governs every part of the operating system.

Security architecture definition only; no security service is claimed as implemented unless separately verified.

## 2. Scope

### In scope
- Security architecture standards and ownership boundaries
- Security control catalogue
- Security policy hierarchy
- Trust boundary model
- Threat modelling methodology and initial threat register
- Central security policy enforcement contracts
- Application and API security standards
- Data classification and privacy architecture
- Cryptographic standards
- Network and edge security requirements
- AI agent and tool security
- Secure file handling
- Abuse prevention and rate limiting
- Security monitoring and audit contracts
- Vulnerability management standard
- Incident response security interfaces
- Security ownership and responsibility matrix
- Security requirements traceability
- Security testing strategy
- Security architecture decision records

### Out of scope (deferred to later phases)
- Security service deployment (depends on UDR-001 database provider selection)
- Production security monitoring activation (Division 20)
- Secrets platform implementation (Division 09)
- Cloudflare/WAF configuration changes (Division 06 — no live infrastructure changes)
- Payment system activation
- Legal compliance or certification claims

## 3. Security architecture standards

Blackline's security architecture follows these standards:

- **Server-side enforcement**: All authorisation decisions enforced on the server; no client-side bypass
- **Default deny**: No access unless explicitly granted
- **Central authority model**: One security policy model serves all divisions; no competing security systems
- **No bypass**: No agent, worker, integration, or service may bypass the central authority model
- **Defence in depth**: Multiple layers of security controls
- **Least privilege**: Principals receive only the permissions needed for their role and scope
- **Zero trust**: Never trust a request solely because it originates internally
- **Auditability**: All security-relevant decisions are logged
- **Failure-safe**: Security controls fail closed, not open

## 4. Division boundaries

| Division | Responsibility | Relationship to Phase 005 |
|----------|---------------|--------------------------|
| Division 01 | Architecture governance | Approves security architecture decisions |
| Division 02 | Core Platform and Control Plane | Consumes security policy; registers services |
| Division 03 | Database and Data Architecture | Implements data protection at rest |
| Division 04 | Identity, Workforce and Access Management | Provides identity and authentication; Phase 005 integrates |
| Division 05 | Security, Privacy and Trust Architecture | **Owns this phase**; defines security standards |
| Division 06 | Cloudflare Infrastructure and Edge Systems | Implements edge security per Section 10 |
| Division 08 | Integration and API Platform | Implements API security per Section 7 |
| Division 09 | Secrets, Credentials and Configuration Security | Implements secrets management per Section 9 |
| Division 13 | Isolated Dev and Execution Infrastructure | Implements execution isolation per Section 11 |
| Division 15 | Software Supply Chain and Delivery | Implements supply-chain security per Section 15 |
| Division 20 | Observability, Reliability and Business Continuity | Implements monitoring and incident response per Sections 14, 16 |
| Division 21 | Governance, Risk and Controlled Evolution | Implements risk management per Section 15 |

Division 05 defines security contracts and coordination requirements. It does not absorb implementation responsibilities of other divisions.

## 5. Security ownership

The Division 05 security owner is responsible for:
- Maintaining the security architecture and policy hierarchy
- Maintaining the threat register
- Reviewing security exceptions
- Coordinating security reviews across divisions
- Tracking security control maturity

## 6. What is NOT done in this phase

- No security service is deployed
- No live infrastructure is changed (no DNS, firewall, Cloudflare, routing changes)
- No paid security services are activated
- No legal compliance or certification is claimed
- No production deployment occurs

---
*Security Architecture established for Phase 005 — architecture and standards foundation only*