# BLACKLINE SECURITY OWNERSHIP MATRIX

## 1. Purpose

This document defines the security ownership matrix for Blackline Digital's 22 divisions.

Ownership matrix definition only; no ownership enforcement is claimed as implemented.

## 2. Security ownership by division

| Division | Security responsibility | Security controls owned |
|----------|------------------------|------------------------|
| Division 01 | Architecture governance | Security architecture approval, ADR approval |
| Division 02 | Core Platform and Control Plane | Service registration security, control plane access control |
| Division 03 | Database and Data Architecture | Data encryption at rest, database access control, backup security |
| Division 04 | Identity, Workforce and Access Management | Identity lifecycle, authentication, sessions, RBAC, ABAC |
| Division 05 | Security, Privacy and Trust Architecture | Security architecture, policy, threat modelling, cryptographic standards, audit |
| Division 06 | Cloudflare Infrastructure and Edge Systems | WAF, DDoS protection, edge rate limiting, TLS, DNS security |
| Division 07 | Vercel Application and Deployment Infrastructure | Deployment security, build security, preview isolation |
| Division 08 | Integration and API Platform | API gateway security, API rate limiting, webhook security, provider adapter security |
| Division 09 | Secrets, Credentials and Configuration Security | Secrets management, credential rotation, key management |
| Division 10 | Agent OS and Workforce-Aware Orchestration | Agent identity security, agent scope enforcement, agent execution isolation |
| Division 11 | Custom Skills and Capability Engine | Skill permission model, skill sandboxing |
| Division 12 | Coding Agent Ecosystem | Coding agent access control, code review security |
| Division 13 | Isolated Dev and Execution Infrastructure | Environment isolation, terminal isolation, credential isolation |
| Division 14 | Engineering Intelligence and Automatic Helper | Intelligence access control, no silent production modification |
| Division 15 | Software Supply Chain and Delivery | Supply chain security, artifact signing, dependency scanning, license compliance |
| Division 16 | Internal Company Operations | Operational data access control, workforce data security |
| Division 17 | Client and Project Service Delivery | Client data isolation, client workspace security |
| Division 18 | Commercial, Financial and Marketplace Systems | Financial data protection, invoice security, payment security |
| Division 19 | Knowledge, Research and AI Intelligence | Knowledge access control, document security |
| Division 20 | Observability, Reliability and Business Continuity | Security monitoring, incident response, backup security, recovery |
| Division 21 | Governance, Risk and Controlled Evolution | Risk management, compliance evidence, Evolution Engine safeguards |
| Division 22 | System Integration, Verification and Readiness | Integration security testing, readiness verification |

## 3. Cross-division security coordination

| Coordination area | Lead division | Supporting divisions |
|-------------------|---------------|---------------------|
| Security architecture | Division 05 | All divisions |
| Identity and access | Division 04 | Division 05, Division 02 |
| Secrets management | Division 09 | Division 05, Division 04 |
| Edge security | Division 06 | Division 05, Division 08 |
| Supply chain security | Division 15 | Division 05, Division 07 |
| Incident response | Division 20 | Division 05, Division 21 |
| Security monitoring | Division 20 | Division 05, All divisions |
| Governance and risk | Division 21 | Division 05, Division 01 |

## 4. What is NOT done in this phase

- No ownership enforcement is deployed
- No division security responsibilities are activated

---
*Security Ownership Matrix established for Phase 005*