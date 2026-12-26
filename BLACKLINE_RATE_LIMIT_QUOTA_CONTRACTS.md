# BLACKLINE RATE LIMIT AND QUOTA CONTRACTS

## 1. Purpose

This document creates provider-aware rate-limit and quota contracts for Blackline Digital's Universal Integration Platform.

Contract definition only; no rate-limiting system is claimed as implemented unless separately verified.

## 2. Rate-limit scope

| Scope | Description |
|-------|-------------|
| Provider | Rate limits apply per provider |
| Integration instance | Rate limits apply per integration instance |
| Capability | Rate limits apply per capability |
| API endpoint | Rate limits apply per API endpoint |
| Principal | Rate limits apply per principal |
| Agent | Rate limits apply per agent |
| Project | Rate limits apply per project |
| Environment | Rate limits apply per environment |
| Time window | Rate limits apply per time window |
| Budget | Rate limits apply per budget |

## 3. Limit types

| Limit type | Description |
|------------|-------------|
| Burst limits | Burst limits are defined |
| Sustained limits | Sustained limits are defined |
| Concurrency limits | Concurrency limits are defined |
| Retry-after behaviour | Retry-after behaviour is defined |
| Backoff | Backoff behaviour is defined |
| Provider quota awareness | Provider quota awareness is supported |
| Daily budgets | Daily budgets are defined |
| Monthly budgets | Monthly budgets are defined |
| Cost attribution | Cost attribution is supported |
| Usage aggregation | Usage aggregation is supported |

## 4. Rules

| Rule | Description |
|------|-------------|
| Provider rate limits configurable | Provider rate limits are configurable |
| Unknown limits flagged | Unknown provider rate limits are marked as unknown and require verification |
| Prevent retry storms | Retry storms are prevented |
| Prevent runaway agent API calls | Runaway agent API calls are prevented |

## 5. What is NOT done in this phase

- No rate-limiting system is deployed
- No rate limits are configured

---
*Rate Limit and Quota Contracts established for Phase 008*