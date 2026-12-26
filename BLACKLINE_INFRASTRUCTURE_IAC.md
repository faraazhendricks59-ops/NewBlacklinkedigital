# BLACKLINE INFRASTRUCTURE-AS-CODE STANDARD

## 1. Purpose

This document creates a maintainable infrastructure configuration approach for Blackline Digital's Cloudflare infrastructure.

IaC standard definition only; no infrastructure is provisioned or configured.

## 2. Where suitable

Where suitable, use the existing repository's infrastructure tooling and provider-native configuration.

## 3. Resource declarations

| Element | Description |
|---------|-------------|
| Resource declarations | Resource declarations are defined |
| Configuration schemas | Configuration schemas are defined |
| Environment-specific files | Environment-specific configuration files |
| Version control rules | Version control rules are defined |
| Secret references | Secret references (not plaintext) |
| Resource dependency ordering | Resource dependency ordering is defined |
| Configuration validation | Configuration validation is defined |
| Drift detection requirements | Drift detection requirements are defined |
| Change review boundaries | Change review boundaries are defined |
| Deployment manifests | Deployment manifests are defined |
| Rollback metadata | Rollback metadata is defined |

## 4. Separation of configuration from secrets

| Element | Description |
|---------|-------------|
| Configuration from secrets | Configuration is separated from secret values |
| Secret references | Secret references are used, not plaintext values |
| No credentials in code | API tokens, private keys, passwords or provider credentials are never committed |

## 5. What is NOT done in this phase

- No infrastructure framework is introduced.
- No infrastructure is provisioned.
- No credentials are committed to source code.

---
*Infrastructure-as-Code Standard established for Phase 006*