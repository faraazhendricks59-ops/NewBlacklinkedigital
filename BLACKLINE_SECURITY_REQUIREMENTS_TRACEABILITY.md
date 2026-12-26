# BLACKLINE SECURITY REQUIREMENTS TRACEABILITY MATRIX

## 1. Purpose

This document defines security requirements traceability for Blackline Digital.

Traceability definition only; no traceability tool is claimed as implemented.

## 2. Security requirement identifiers

Security requirements use the format: `SEC-REQ-{DOMAIN}-{NNNN}`

| Domain code | Domain |
|-------------|--------|
| SEC | General security |
| NET | Network security |
| APP | Application security |
| DATA | Data security |
| IDP | Identity and access |
| CRY | Cryptography |
| MON | Monitoring and audit |
| INC | Incident response |
| VUL | Vulnerability management |
| GOV | Security governance |

## 3. Traceability fields

| Field | Description |
|-------|-------------|
| Requirement ID | Unique identifier (SEC-REQ-{DOMAIN}-NNNN) |
| Description | Requirement description |
| Security principle | Related security principle |
| Threat ID | Related threat register entry |
| Owner division | Division responsible |
| Implementation status | Proposed/Approved/Designed/Implemented/Verified/Deferred/Rejected |
| Verification method | How requirement is verified |
| Test ID | Related test identifier |
| Phase | Planned implementation phase |
| Status | Current status |

## 4. Traceability rules

- Every security requirement must have a unique identifier
- Every security requirement must map to at least one threat register entry
- Every security requirement must map to an owner division
- Every security requirement must have a verification method
- No security requirement may claim Implemented or Verified status without evidence

## 5. What is NOT done in this phase

- No traceability tool is deployed
- No security requirements are verified

---
*Security Requirements Traceability Matrix established for Phase 005*