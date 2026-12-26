# BLACKLINE DATA VERSIONING AND HISTORY

## 1. Purpose

This document defines record versioning standards for Blackline Digital.

Data versioning definition only; no versioning tables are deployed.

## 2. Versioning mechanisms

| Mechanism | Purpose |
|-----------|---------|
| Updated timestamps | `updated_at` on every change |
| Version numbers | `version` column incremented on update |
| Change history | Append-only history table per critical entity |
| Historical snapshots | Periodic or change-triggered snapshots |
| Effective dates | Date ranges for validity periods |
| Validity periods | `valid_from`, `valid_to` for time-bound records |
| Immutable financial history | Financial records never overwritten |
| Policy history | Policy versions retained |
| Configuration history | Configuration changes tracked |

## 3. Current vs. historical state

Distinguish between:
- A record's current state (live row).
- Historical states (history table or snapshot).

Queries for current state use the live table with `deleted_at IS NULL`.
Queries for history use the history table.

## 4. Traceability

For critical data:
- Changes traced to an authorised actor (`created_by`, `updated_by`).
- Changes linked to relevant operation (transaction ID, event ID).
- History retained per retention policy.

## 5. Financial history

Financial records preserve transaction history:
- Historical financial values are not overwritten.
- New records created for changes (new invoice version, new pricing version).
- Append-only ledger approach for financial transactions.

## 6. What is NOT done in this phase

- No history tables are created.
- No versioning triggers are deployed.

---
*Data Versioning and History established for Phase 003*