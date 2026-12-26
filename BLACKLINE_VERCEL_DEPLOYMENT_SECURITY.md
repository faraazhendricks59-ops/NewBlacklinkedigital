# BLACKLINE VERCEL DEPLOYMENT SECURITY STANDARD

## 1. Purpose

This document defines security standards for Blackline Digital's Vercel deployment workflows.

Security definition only; no security controls are deployed or activated.

## 2. Deployment security requirements

| Requirement | Description |
|-------------|-------------|
| Deployment source verification | Deployment source is verified |
| Build integrity | Build integrity is verified |
| Deployment authorisation | Deployment authorisation is enforced |
| Deployment audit | Deployment is audited |
| Secret protection | Secrets are not exposed in deployments |
| Configuration validation | Configuration is validated before deployment |

## 3. Build security

| Element | Description |
|---------|-------------|
| Build source verification | Build source is verified |
| Build dependency scanning | Build dependencies are scanned |
| Build secret scanning | Build secrets are scanned |
| Build output verification | Build output is verified |

## 4. Deployment security

| Element | Description |
|---------|-------------|
| Deployment authorisation | Deployment authorisation is enforced |
| Deployment verification | Deployment is verified |
| Deployment rollback | Deployment rollback is supported |
| Deployment monitoring | Deployment is monitored |

## 5. What is NOT done in this phase

- No deployment security controls are deployed.
- No deployment security is activated.

---
*Deployment Security Standard established for Phase 007*