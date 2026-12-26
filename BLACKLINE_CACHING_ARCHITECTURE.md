# BLACKLINE CACHING ARCHITECTURE

## 1. Purpose

This document creates a caching policy framework for Blackline Digital's Cloudflare infrastructure.

Caching architecture definition only; no caching is configured or activated.

## 2. Data and endpoint classification

| Classification | Description | Cacheable |
|---------------|-------------|-----------|
| Public cacheable content | Publicly accessible content | Yes |
| Authenticated user content | Content for authenticated users | No (per-user) |
| Confidential internal content | Confidential internal content | No |
| Highly restricted content | Highly restricted content | No |
| Dynamic API responses | Dynamic API responses | No (or very short TTL) |
| Static resources | Static resources | Yes |
| Webhook responses | Webhook responses | No |
| Sensitive administrative operations | Sensitive administrative operations | No |

## 3. Cache eligibility

| Classification | Eligible for caching | Conditions |
|---------------|---------------------|------------|
| Public cacheable content | Yes | Public, no sensitive data |
| Authenticated user content | No | User-specific, never cached publicly |
| Confidential internal content | No | Internal only, never cached publicly |
| Highly restricted content | No | Highly restricted, never cached |
| Dynamic API responses | No (or very short TTL) | Very short TTL if cached |
| Static resources | Yes | Static, immutable |
| Webhook responses | No | Webhook responses are not cached |
| Sensitive administrative operations | No | Sensitive, never cached |

## 4. Cache keys

| Element | Description |
|---------|-------------|
| Cache key format | `{namespace}:{resource}:{environment}` |
| Cache key components | Resource identifier, environment, user context (for authenticated content) |
| Cache key isolation | Cache keys are isolated per environment |

## 5. Cache-control requirements

| Element | Requirement |
|---------|-------------|
| Cache-Control headers | Cache-Control headers are set |
| ETag headers | ETag headers are supported |
| Last-Modified headers | Last-Modified headers are supported |

## 6. TTL policies

| Classification | TTL |
|---------------|-----|
| Public cacheable content | Configurable, short TTL |
| Static resources | Long TTL |
| Dynamic API responses | Very short TTL or no cache |
| Authenticated user content | No cache or very short TTL |
| Confidential internal content | No cache |
| Highly restricted content | No cache |
| Webhook responses | No cache |
| Sensitive administrative operations | No cache |

## 7. Purge behaviour

| Requirement | Description |
|-------------|-------------|
| Cache invalidation | Cache invalidation is supported |
| Purge behaviour | Purge behaviour is defined |
| Purge authorisation | Purge requires authorisation |
| Purge audit | Purge events are audited |

## 8. Stale response behaviour

| Requirement | Description |
|-------------|-------------|
| Stale while revalidate | Stale-while-revalidate is supported |
| Stale-if-error | Stale-if-error is supported |

## 9. Cache invalidation

| Requirement | Description |
|-------------|-------------|
| Cache invalidation | Cache invalidation is supported |
| Selective invalidation | Selective invalidation is supported |
| Bulk invalidation | Bulk invalidation requires authorisation |

## 10. Authenticated response handling

| Requirement | Description |
|-------------|-------------|
| Authenticated responses | Authenticated responses are not cached publicly |
| User-specific caching | User-specific responses are cached per user |
| Vary headers | Vary headers are used for authenticated content |

## 11. Personal-data restrictions

| Requirement | Description |
|-------------|-------------|
| Personal data caching | Personal data is not cached publicly |
| Client-specific caching | Client-specific responses are not cached publicly |
| Cross-user leakage | Cross-user cache leakage is prevented |
| Cross-client leakage | Cross-client cache leakage is prevented |

## 12. What is NOT done in this phase

- No caching is configured.
- No cache invalidation is performed.
- No production caching is activated.

---
*Caching Architecture established for Phase 006*