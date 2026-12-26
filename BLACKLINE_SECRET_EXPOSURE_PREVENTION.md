# BLACKLINE SECRET EXPOSURE PREVENTION STANDARD

## 1. Purpose

This document defines the secret exposure prevention framework for Blackline Digital's Secret Management Platform.

Standard definition only; no exposure prevention system is claimed as implemented unless separately verified.

## 2. Prevention coverage

| Element | Description |
|---------|-------------|
| Source-code scanning | Source code is scanned for secrets |
| Commit scanning | Commits are scanned for secrets |
| Configuration scanning | Configuration is scanned for secrets |
| Log scanning | Logs are scanned for secrets |
| Terminal-output redaction | Terminal output is redacted for secrets |
| Error-report redaction | Error reports are redacted for secrets |
| Build-output protection | Build output is protected |
| Artefact scanning | Build artefacts are scanned |
| Agent memory protection | Agent memory is protected |
| Documentation scanning | Documentation is scanned |

## 3. Response procedures

| Step | Description |
|------|-------------|
| Detect | Exposure is detected |
| Classify | Exposure is classified |
| Record safely | Exposure is recorded safely |
| Assess exposure | Exposure is assessed |
| Restrict access | Access is restricted |
| Revoke or rotate | Credentials are revoked or rotated where authorised |
| Preserve evidence | Evidence is preserved |
| Notify | Appropriate owner is notified |
| Verify containment | Containment is verified |
| Document outcome | Outcome is documented |

## 4. Rules

| Rule | Description |
|------|-------------|
| No secret values in reports | Secret values are not printed or reproduced in reports |

## 5. What is NOT done in this phase

- No exposure prevention system is deployed
- No exposure scanning is performed

---
*Secret Exposure Prevention Standard established for Phase 008*