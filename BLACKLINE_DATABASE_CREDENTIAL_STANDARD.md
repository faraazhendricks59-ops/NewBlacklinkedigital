# BLACKLINE DATABASE CREDENTIAL STANDARD

## 1. Purpose

This document defines credential handling for internal services in Blackline Digital's Secret Management Platform.

Specification definition only; no credential service is claimed as implemented unless separately verified.

## 2. Credential types

| Element | Description |
|---------|-------------|
| Database connection credentials | Database connection credentials |
| Connection pooling credentials | Connection pooling credentials |
| Read-only identities | Read-only identities |
| Application identities | Application identities |
| Migration identities | Migration identities |
| Administrative identities | Administrative identities |
| Development identities | Development identities |
| Production identities | Production identities |

## 3. Rotation and revocation

| Element | Description |
|---------|-------------|
| Rotation | Credential rotation is supported |
| Revocation | Credential revocation is supported |
| Connection invalidation | Connection invalidation is supported |

## 4. Rules

| Rule | Description |
|------|-------------|
| Separation of concerns | Separation between ordinary application access and privileged database administration |
| No browser access | Database credentials are not exposed to browser-facing code |
| No unrestricted agent access | Database credentials are not exposed to unrestricted agent environments |
| Division 03 coordination | Coordinate with Division 03 |

## 5. What is NOT done in this phase

- No database credentials are stored
- No database credential management is deployed

---
*Database Credential Standard established for Phase 008*