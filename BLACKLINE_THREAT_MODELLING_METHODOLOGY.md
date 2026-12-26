# BLACKLINE THREAT MODELLING METHODOLOGY

## 1. Purpose

This document creates a repeatable threat-modelling system for Blackline Digital.

Methodology definition only; no threat-modelling tool is claimed as implemented.

## 2. Threat classification methodology

Threats are classified using STRIDE:

| Category | Description |
|----------|-------------|
| Spoofing | Illegally accessing and using another user's authentication information |
| Tampering | Unauthorised modification of data |
| Repudiation | Performing an action without being able to prove it |
| Information disclosure | Exposure of information to unauthorised parties |
| Denial of service | Making a service unavailable |
| Elevation of privilege | Gaining unauthorised capabilities |

## 3. Risk scoring

Risk is scored based on:
- Likelihood (Low, Medium, High, Critical)
- Impact (Low, Medium, High, Critical)
- Exploitability (Low, Medium, High, Critical)
- Exposure (Low, Medium, High, Critical)

Overall risk = combination of likelihood, impact, exploitability and exposure.

## 4. Threat modelling process

1. Identify assets
2. Define trust boundaries
3. Identify threats using STRIDE categories
4. Score risks
5. Identify existing controls
6. Define required mitigations
7. Assign owner division
8. Set review date
9. Record residual risk

## 5. Assets to model

The following assets must be threat-modelled:

1. Company owner identity and authority
2. Authorised workforce accounts
3. External client accounts
4. AI agent identities and execution
5. Internal service identities
6. Integration identities
7. Database and persistent records
8. Files and object storage
9. API endpoints
10. Internal control plane
11. Workload execution environments
12. Development spaces and coding agents
13. Financial and commercial records
14. Knowledge and documentation
15. Audit records
16. Provider credentials and configuration
17. Backups and recovery infrastructure
18. Client-facing services

## 6. What is NOT done in this phase

- No threat-modelling tool is deployed
- No live system is threat-modelled against production

---
*Threat Modelling Methodology established for Phase 005*