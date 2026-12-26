# BLACKLINE AUTHENTICATION STRATEGY REGISTRY

## 1. Purpose

This document creates a provider-neutral authentication strategy registry for Blackline Digital's Universal Integration Platform.

Registry definition only; no authentication strategy registry is claimed as implemented unless separately verified.

## 2. Supported authentication methods

| Method | Description |
|--------|-------------|
| OAuth 2.0 | OAuth 2.0 authentication |
| OpenID Connect | OpenID Connect authentication |
| API keys | API key authentication |
| Signed requests | Signed request authentication |
| Mutual TLS | Mutual TLS authentication |
| Service credentials | Service credential authentication |
| Provider-specific token exchange | Provider-specific token exchange authentication |

## 3. Authentication strategy fields

| Field | Description |
|-------|-------------|
| Authentication type | Authentication type identifier |
| Required configuration references | Required configuration references |
| Token lifecycle | Token lifecycle description |
| Refresh behaviour | Refresh behaviour description |
| Expiry handling | Expiry handling description |
| Revocation support | Revocation support description |
| Permission scope | Permission scope |
| Security classification | Security classification |
| Audit requirements | Audit requirements |

## 4. Rules

- Division 09 owns actual credential storage and lifecycle management
- No credential value may be stored in plain-text configuration, logs or source control
- Each authentication strategy must declare its required configuration references

## 5. What is NOT done in this phase

- No authentication strategies are deployed
- No credentials are stored

---
*Authentication Strategy Registry established for Phase 008*