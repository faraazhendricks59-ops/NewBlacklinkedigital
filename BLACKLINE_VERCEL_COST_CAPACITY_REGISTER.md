# BLACKLINE VERCEL COST AND CAPACITY REGISTER

## 1. Purpose

This document creates a Vercel usage and cost model for Blackline Digital.

Cost model definition only; no pricing is verified against actual provider documentation.

## 2. Cost and capacity register

| Capability | Pricing model | Plan dependency | Build limits | Runtime limits | Bandwidth | Function constraints | Deployment limits | Storage considerations | Usage measurement | Potential overages | Free-tier restrictions | Upgrade triggers | Alternatives |
|------------|---------------|-----------------|--------------|----------------|-----------|---------------------|-------------------|---------------------|------------------|-------------------|-------------------|---------------|-------------|
| Vercel Hobby | Per-request | Free tier available | Build limits | Function limits | Bandwidth limits | Function constraints | Deployment limits | Storage limits | Usage measurement | Overage exposure | Free-tier restrictions | Usage exceeds free tier | Alternative hosting |
| Vercel Pro | Per-request | Paid plan required | Build limits | Function limits | Bandwidth limits | Function constraints | Deployment limits | Storage limits | Usage measurement | Overage exposure | Paid plan restrictions | Usage exceeds paid tier | Alternative hosting |
| Vercel Enterprise | Per-request | Enterprise plan required | Build limits | Function limits | Bandwidth limits | Function constraints | Deployment limits | Storage limits | Usage measurement | Overage exposure | Enterprise restrictions | Usage exceeds enterprise tier | Alternative hosting |

## 3. Provider capability register

| Capability | Status | Status description |
|------------|--------|-------------------|
| Vercel Hobby | Available | Available in free tier |
| Vercel Pro | Available | Available in paid tier |
| Vercel Enterprise | Available | Available in enterprise tier |

Status values: Available, Configured, Enabled, Restricted, Unavailable, Requires paid plan, Requires owner approval

## 4. Pricing verification

| Requirement | Description |
|-------------|-------------|
| Pricing verification | Provider pricing is verified against current official documentation |
| Limit verification | Provider limits are verified against current official documentation |
| No unlimited free hosting | No provider offers unlimited free hosting |
| Paid service activation | No paid service is activated automatically |
| Owner authorisation | Paid service activation requires owner authorisation |

## 5. Budget controls

| Element | Description |
|---------|-------------|
| Budget controls | Budget controls are defined |
| Alert thresholds | Alert thresholds are defined |
| Cost alerts | Cost alerts are configured |
| Cost monitoring | Cost monitoring is enabled |

## 6. What is NOT done in this phase

- No provider pricing is verified against actual documentation.
- No paid services are activated.
- No budget controls are activated in production.

---
*Cost and Capacity Register established for Phase 007*