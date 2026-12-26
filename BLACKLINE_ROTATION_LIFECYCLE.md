# BLACKLINE ROTATION LIFECYCLE SPECIFICATION

## 1. Purpose

This document defines the credential rotation lifecycle for Blackline Digital's Secret Management Platform.

Specification definition only; no rotation engine is claimed as implemented unless separately verified.

## 2. Rotation components

| Element | Description |
|-------|-------------|
| Rotation policies | Rotation policies are defined |
| Rotation schedules | Rotation schedules are defined |
| Expiration warnings | Expiration warnings are provided |
| Version creation | New credential versions are created |
| New credential verification | New credential verification is performed |
| Controlled transition | Controlled transition is supported |
| Old credential revocation | Old credential revocation is supported |
| Failure recovery | Failure recovery is supported |
| Rotation audit | Rotation is audited |

## 3. Rotation states

| State | Description |
|-------|-------------|
| Active | Credential is active |
| Rotation scheduled | Rotation is scheduled |
| Rotation requested | Rotation is requested |
| New version created | New version is created |
| Verification pending | Verification is pending |
| Transitioning | Transitioning is in progress |
| Rotated | Credential is rotated |
| Rotation failed | Rotation failed |
| Expired | Credential is expired |
| Revoked | Credential is revoked |

## 4. Rules

| Rule | Description |
|------|-------------|
| Overlapping credentials | Where the provider supports overlapping credentials, staged rotation is used |
| No early revocation | The only working credential is not revoked before its replacement is verified |

## 5. What is NOT done in this phase

- No rotation engine is deployed
- No credentials are rotated

---
*Rotation Lifecycle Specification established for Phase 008*