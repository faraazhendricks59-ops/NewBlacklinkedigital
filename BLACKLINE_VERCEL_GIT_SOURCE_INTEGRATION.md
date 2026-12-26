# BLACKLINE VERCEL GIT AND SOURCE INTEGRATION STANDARD

## 1. Purpose

This document defines secure source repository integration for Blackline Digital's Vercel application hosting infrastructure.

Integration standard definition only; no source repository integration is configured or activated.

## 2. Source repository integration elements

| Element | Description |
|---------|-------------|
| Repository identity | Repository identity is defined |
| Branch protection | Branch protection is expected |
| Source revision verification | Source revision is verified |
| Commit integrity | Commit integrity is verified |
| Pull-request or merge requirements | Pull-request or merge requirements are defined |
| Deployment branch mapping | Deployment branch mapping is defined |
| Preview generation rules | Preview generation rules are defined |
| Production branch restrictions | Production branch restrictions are defined |
| Build source traceability | Build source traceability is maintained |
| Webhook authenticity | Webhook authenticity is verified |
| Duplicate event handling | Duplicate events are handled |
| Deployment event auditing | Deployment events are audited |

## 3. Repository identity

| Field | Description |
|-------|-------------|
| Repository ID | Unique repository identifier |
| Repository name | Human-readable repository name |
| Repository owner | Repository owner |
| Repository URL | Repository URL |
| Environment | Deployment environment |

## 4. Branch protection expectations

| Element | Description |
|---------|-------------|
| Branch protection | Branch protection is enabled |
| Required approvals | Required approvals for pull requests |
| Required status checks | Required status checks |
| Restrict pushes | Pushes to protected branches are restricted |
| Restrict dismissals | Dismissal of reviews is restricted |

## 5. Source revision verification

| Field | Description |
|-------|-------------|
| Source revision | Source revision is verified |
| Commit hash | Commit hash is verified |
| Commit signature | Commit signature is verified |
| Commit author | Commit author is verified |

## 6. Commit integrity

| Field | Description |
|-------|-------------|
| Commit integrity | Commit integrity is verified |
| Signed commits | Commits are signed |
| Commit verification | Commit verification is performed |

## 7. Pull-request or merge requirements

| Requirement | Description |
|-------------|-------------|
| Pull request required | Pull request is required for changes |
| Merge requirements | Merge requirements are defined |
| Review requirements | Review requirements are defined |
| Approval requirements | Approval requirements are defined |

## 8. Deployment branch mapping

| Field | Description |
|-------|-------------|
| Deployment branch | Deployment branch is mapped |
| Environment mapping | Environment to branch mapping |
| Production branch | Production branch is defined |
| Preview branch | Preview branch is defined |
| Development branch | Development branch is defined |

## 9. Preview generation rules

| Rule | Description |
|------|-------------|
| Preview generation | Preview is generated for pull requests |
| Preview URL | Preview URL is generated |
| Preview lifecycle | Preview lifecycle is managed |
| Preview cleanup | Preview is cleaned up after merge or close |

## 10. Production branch restrictions

| Restriction | Description |
|-------------|-------------|
| Production branch protection | Production branch is protected |
| Production push restriction | Pushes to production branch are restricted |
| Production deployment authorisation | Production deployment requires authorisation |

## 11. Build source traceability

| Field | Description |
|-------|-------------|
| Source revision traceability | Each deployment is traceable to its source revision |
| Build source mapping | Build is mapped to source revision |
| Commit traceability | Commit is traceable to deployment |

## 12. Webhook authenticity

| Requirement | Description |
|-------------|-------------|
| Webhook authenticity | Webhook authenticity is verified |
| Webhook signature | Webhook signature is verified |
| Webhook origin | Webhook origin is verified |

## 13. Duplicate event handling

| Requirement | Description |
|-------------|-------------|
| Duplicate event detection | Duplicate events are detected |
| Duplicate event handling | Duplicate events are handled |

## 14. Deployment event auditing

| Field | Description |
|-------|-------------|
| Deployment event | Deployment events are audited |
| Deployment audit trail | Deployment audit trail is maintained |
| Deployment audit retention | Deployment audit retention policy |

## 15. Phase implementation process

The phase implementation itself must follow the required feature-branch, commit, push and merge process.

## 16. What is NOT done in this phase

- No GitHub Actions or other paid automation dependencies are introduced unnecessarily.
- No repository automation is assumed to be available or authorised.
- No repository integration is configured.

---
*Git and Source Integration Standard established for Phase 007*