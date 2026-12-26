# BLACKLINE ABUSE PREVENTION POLICY

## 1. Purpose

This document defines central abuse-prevention policies for Blackline Digital.

Policy definition only; no abuse prevention service is claimed as implemented.

## 2. Abuse prevention scope

Policies apply to:

| Area | Description |
|------|-------------|
| Authentication attempts | Login and auth attempts |
| Password recovery | Password recovery attempts |
| MFA verification | MFA verification attempts |
| API requests | API request volume |
| Agent tool calls | Agent tool invocation volume |
| File uploads | File upload volume |
| Expensive processing | Expensive operation volume |
| External provider calls | External API call volume |
| Administrative actions | Admin action volume |
| Client-facing operations | Client operation volume |
| Automated workflows | Workflow execution volume |

## 3. Rate limiting model

| Limit type | Description |
|------------|-------------|
| Burst limits | Short-term burst limits |
| Sustained limits | Long-term sustained limits |
| Lockout and cooldown | Lockout and cooldown policies |
| Progressive restrictions | Escalating restrictions |
| Abuse detection signals | Signals for abuse detection |
| Trusted exceptions | Exceptions for trusted principals |
| Emergency throttling | Emergency throttling capability |

## 4. Rules

- Configurable limits based on principal, endpoint, operation, risk and environment
- Avoid permanent account lockouts that enable denial-of-service attacks
- Audit requirements for abuse events

## 5. What is NOT done in this phase

- No abuse prevention service is deployed
- No rate limits are activated in production

---
*Abuse Prevention Policy established for Phase 005*