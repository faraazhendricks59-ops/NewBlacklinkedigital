# BLACKLINE OAUTH DELEGATED ACCESS ARCHITECTURE

## 1. Purpose

This document defines a secure delegated-access framework for Blackline Digital's Universal Integration Platform.

Architecture definition only; no OAuth infrastructure is claimed as implemented unless separately verified.

## 2. OAuth delegated access components

| Element | Description |
|---------|-------------|
| Authorisation initiation | Authorisation initiation is supported |
| State validation | State validation is performed |
| Callback verification | Callback verification is performed |
| Redirect URI validation | Redirect URI validation is performed |
| Scope restriction | Scope restriction is enforced |
| Token exchange | Token exchange is supported |
| Token storage references | Token storage references are used |
| Refresh handling | Refresh handling is supported |
| Revocation | Revocation is supported |
| Consent tracking | Consent tracking is performed |
| Connection ownership | Connection ownership is tracked |
| Account disconnection | Account disconnection is supported |

## 3. Security rules

| Rule | Description |
|------|-------------|
| OAuth state forgery prevention | OAuth state forgery is prevented |
| Callback manipulation prevention | Callback manipulation is prevented |
| Open redirect prevention | Open redirects are prevented |
| Token leakage prevention | Token leakage is prevented |
| Delegated access scope limitation | Delegated provider access cannot silently become organisation-wide authority |
| Narrow scope requirement | Where a provider supports narrow scopes, the narrowest scope satisfying the approved capability is required |

## 4. What is NOT done in this phase

- No OAuth infrastructure is deployed
- No OAuth connections are created

---
*OAuth Delegated-Access Architecture established for Phase 008*