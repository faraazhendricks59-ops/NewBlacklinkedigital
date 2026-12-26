# BLACKLINE AI PROVIDER CREDENTIAL STANDARD

## 1. Purpose

This document defines credential handling for AI providers in Blackline Digital's Universal Integration Platform.

Credential definition only; no AI provider credentials are claimed as implemented unless separately verified.

## 2. Credential fields

| Field | Description |
|-------|-------------|
| Provider-specific credentials | Provider-specific credentials |
| Model access scope | Model access scope |
| Usage restrictions | Usage restrictions |
| Budget association | Budget association |
| Environment separation | Environment separation |
| Rotation | Rotation |
| Revocation | Revocation |
| Request attribution | Request attribution |
| Cost attribution | Cost attribution |
| Agent access policy | Agent access policy |

## 3. Rules

| Rule | Description |
|------|-------------|
| No unapproved providers | Agents must not switch to unapproved providers |
| No credential access | Agents cannot access unrelated provider credentials |
| Credentials separate from prompts | AI provider credentials remain separate from model prompts |
| Credentials separate from agent memory | AI provider credentials remain separate from agent memory |
| Credentials separate from execution logs | AI provider credentials remain separate from execution logs |

## 4. What is NOT done in this phase

- No AI provider credentials are stored
- No AI provider integration is activated

---
*AI Provider Credential Standard established for Phase 008*