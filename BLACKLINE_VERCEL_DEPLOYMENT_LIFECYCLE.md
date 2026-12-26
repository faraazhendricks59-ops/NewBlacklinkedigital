# BLACKLINE VERCEL DEPLOYMENT LIFECYCLE STATE MACHINE

## 1. Purpose

This document creates a formal deployment lifecycle state machine for Blackline Digital's Vercel application hosting infrastructure.

State machine definition only; no deployment lifecycle is implemented or activated.

## 2. Deployment lifecycle states

| State | Description |
|-------|-------------|
| Requested | Deployment has been requested |
| Queued | Deployment is queued for processing |
| Building | Deployment is being built |
| Build failed | Build has failed |
| Built | Build has completed successfully |
| Preview created | Preview deployment has been created |
| Awaiting validation | Deployment is awaiting validation |
| Awaiting approval | Deployment is awaiting approval |
| Approved | Deployment has been approved |
| Promoting | Deployment is being promoted |
| Deployed | Deployment has been deployed |
| Deployment failed | Deployment has failed |
| Rolling back | Deployment is being rolled back |
| Rolled back | Deployment has been rolled back |
| Cancelled | Deployment has been cancelled |
| Superseded | Deployment has been superseded by a newer deployment |

## 3. State transition rules

| From State | To State | Authorised Actor | Required Permissions | Required Evidence | Required Approvals | Provider Action | Audit Event | Failure Behaviour |
|------------|----------|-----------------|---------------------|------------------|-------------------|-----------------|-------------|------------------|
| Requested | Queued | System | None | Request record | None | Queue deployment | Deployment requested | Queue failure |
| Queued | Building | System | None | Queue entry | None | Start build | Deployment building | Build start failure |
| Building | Built | System | None | Build result | None | Complete build | Build completed | Build failure |
| Building | Build failed | System | None | Build result | None | Mark failed | Build failed | Retry or cancel |
| Built | Preview created | System | None | Build result | None | Create preview | Preview created | Preview creation failure |
| Preview created | Awaiting validation | System | None | Preview URL | None | Mark awaiting validation | Preview awaiting validation | Validation timeout |
| Awaiting validation | Awaiting approval | System | None | Validation result | None | Mark awaiting approval | Validation completed | Validation failure |
| Awaiting approval | Approved | Approver | Deployment approval | Approval record | Approval | Mark approved | Deployment approved | Approval denied |
| Approved | Promoting | Authorised deployer | Promotion permission | Approval record | Promotion authorisation | Start promotion | Deployment promoting | Promotion failure |
| Promoting | Deployed | System | None | Deployment result | None | Complete deployment | Deployment deployed | Deployment failure |
| Deployed | Rolled back | Authorised deployer | Rollback permission | Rollback authorisation | Rollback authorisation | Rollback deployment | Deployment rolled back | Rollback failure |
| Deployed | Superseded | System | None | New deployment record | None | Mark superseded | Deployment superseded | None |
| Any state | Cancelled | Authorised deployer | Cancellation permission | Cancellation record | Cancellation | Cancel deployment | Deployment cancelled | Cancellation failure |

## 4. Transition guard rules

| Rule | Description |
|------|-------------|
| Direct build-to-production prohibition | A deployment must not transition directly from Built to Deployed without approval |
| Build failure handling | A failed build must not proceed to preview or production |
| Approval requirement | Production deployment requires explicit approval |
| Promotion authorisation | Production promotion requires explicit authorisation |
| Rollback authorisation | Rollback requires explicit authorisation |

## 5. State machine guards

| Guard | Description |
|-------|-------------|
| No direct build-to-production | A build must not proceed directly to production without passing through preview, validation, and approval |
| Approval gate | Production deployment requires explicit approval from an authorised approver |
| Promotion gate | Production promotion requires explicit promotion authorisation |
| Rollback gate | Rollback requires explicit rollback authorisation |
| Health gate | Deployment must pass health checks before promotion |

## 6. What is NOT done in this phase

- No deployment lifecycle engine is deployed.
- No state machine is activated.
- No deployments are performed.

---
*Deployment Lifecycle State Machine established for Phase 007*