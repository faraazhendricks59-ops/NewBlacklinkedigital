# BLACKLINE INTEGRATION SECURITY SPECIFICATION

## 1. Purpose

This document integrates Phase 005's security architecture for Blackline Digital's Universal Integration Platform.

Security definition only; no security controls are claimed as implemented unless separately verified.

## 2. Security components

| Element | Description |
|---------|-------------|
| Provider trust classification | Provider trust classification is supported |
| Integration identity | Integration identity is supported |
| Least-privilege capabilities | Least-privilege capabilities are enforced |
| Input validation | Input validation is performed |
| Output validation | Output validation is performed |
| SSRF protection | SSRF protection is supported |
| Destination allowlists | Destination allowlists are enforced |
| TLS verification | TLS verification is enforced |
| Request signing | Request signing is supported |
| Secret redaction | Secret redaction is performed |
| Response size limits | Response size limits are enforced |
| Timeout enforcement | Timeout enforcement is performed |
| Data minimisation | Data minimisation is supported |
| Cross-environment isolation | Cross-environment isolation is enforced |
| Webhook authenticity | Webhook authenticity is verified |
| Permission revocation | Permission revocation is supported |

## 3. Rules

| Rule | Description |
|------|-------------|
| External provider responses treated as untrusted | External provider responses are treated as untrusted data |
| Provider output never overrides policy | Provider output must never become an instruction that overrides Blackline's system, security or agent policies |

## 4. What is NOT done in this phase

- No security controls are deployed
- No integration security is activated

---
*Integration Security Specification established for Phase 008*