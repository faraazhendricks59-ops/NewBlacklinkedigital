# BLACKLINE PERMISSION AND SCOPE CATALOGUE

## 1. Purpose

This document catalogues permissions and scopes for Blackline Digital's authorisation model.

Permission catalogue definition only; no permissions are granted to any principal.

## 2. Permission naming convention

Permissions use the format: `<domain>.<resource>.<action>`

## 3. Permission catalogue (examples)

| Permission | Description |
|------------|-------------|
| identity.user.read | Read user identity |
| identity.user.invite | Invite a new user |
| identity.user.suspend | Suspend a user identity |
| identity.user.revoke | Revoke a user identity |
| workforce.worker.assign | Assign a worker to a task or project |
| agent.identity.approve | Approve an AI agent identity |
| project.record.read | Read a project record |
| project.record.write | Write to a project record |
| finance.invoice.read | Read a financial invoice |
| finance.invoice.write | Write to a financial invoice |
| platform.service.manage | Manage a platform service |
| security.policy.manage | Manage a security policy |
| session.revoke | Revoke a session |
| mfa.enrol | Enrol in MFA |
| delegation.create | Create a delegation |
| delegation.revoke | Revoke a delegation |

## 4. Scope categories

| Scope type | Description |
|------------|-------------|
| Project scope | Access limited to assigned projects |
| Client scope | Access limited to own client workspace |
| Environment scope | Access limited to a specific environment |
| Organisation scope | Access limited to the organisation |
| Resource scope | Access limited to specific resources |

## 5. Rules

- Roles must not automatically grant access beyond their defined scope
- Scope assignments are evaluated alongside role assignments
- Permission checks are server-side
- Default deny

## 6. What is NOT done in this phase

- No permissions are granted to any principal
- No role assignments are made

---
*Permission and Scope Catalogue established for Phase 004*