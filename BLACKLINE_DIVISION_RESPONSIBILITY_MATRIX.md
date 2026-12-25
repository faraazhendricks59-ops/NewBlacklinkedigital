# BLACKLINE DIVISION RESPONSIBILITY MATRIX

## 1. Purpose

This document defines the responsibility matrix showing which division owns (R), contributes to (C), consumes (U), or governs (G) each major capability across the 22 divisions. It prevents multiple services owning the same authoritative data and clarifies accountability for every capability.

## 2. Responsibility Codes

| Code | Meaning |
|------|---------|
| R | Responsible / Owner — the division that owns the capability and its authoritative data |
| C | Contributor — the division contributes to building or operating the capability |
| U | Consumer / User — the division consumes the capability's output or interface |
| G | Governs — the division sets policy, standards, or approval for the capability |

## 3. Capability Responsibility Matrix

| Capability | 01 GOV | 02 CORE | 03 DATA | 04 IAM | 05 SEC | 06 CF | 07 VERCEL | 08 API | 09 SECR | 10 AGENT | 11 SKILL | 12 CODER | 13 DEV | 14 INTEL | 15 DELIV | 16 OPS | 17 CLIENT | 18 FIN | 19 KNOW | 20 OBS | 21 GOV-RISK | 22 INTEGRATE |
|------------|--------|---------|---------|--------|--------|-------|-----------|--------|---------|----------|----------|----------|--------|----------|----------|--------|-----------|--------|---------|--------|-------------|--------------|
| Requirements engineering | R | | | | G | | | | | | | | | | | C | | | | | G | |
| Architecture decisions | R | | | | | | | | | | | | | | | | | | | | G | |
| Governance standards | R | | | | | | | | | | | | | | | | | | | | G | |
| Control plane / service registry | | R | | | G | | | | C | U | | | U | | | U | | | | | | G |
| System configuration | | R | | | | | | | C | | | | | | | U | | | | | | |
| Service trust and identity | | R | | R | G | | | | C | U | | | | | | U | | | | | | |
| Authoritative business data | | | R | | G | | | | | U | | | U | C | C | U | U | U | U | | | G |
| Core entity schemas | | | R | | G | | | | | U | | | U | | | U | U | U | U | | | |
| Data access layer | | | R | | G | | | | | U | | | U | | | U | U | U | U | | | |
| Database migrations | | | R | | | | | | | | | | U | | | U | | | | | | |
| Caching layer | | | R | | | | | | | U | | | | | | U | | | | | | |
| Backup and recovery | | | R | | G | | | | C | | | | U | | R | U | | | | R | | |
| Data classification | | | R | | R | | | | C | U | | | U | | | U | U | U | U | | | |
| Retention and deletion | | | R | | R | | | | C | | | | U | | | U | U | U | U | | | |
| Identity provider abstraction | | | | R | G | | | | C | U | | | U | | | U | U | U | U | | | |
| Authentication (MFA) | | | | R | G | | | | C | U | | | U | | | U | U | U | U | | | |
| Session management | | | | R | G | | | | C | U | | | U | | | U | U | U | U | | | |
| RBAC / ABAC | | | | R | G | | | C | C | U | | | U | | | U | U | U | U | | | |
| Workforce lifecycle | | | | R | | | | | | U | | | | | | R | U | | | | | |
| Agent identities | | | | R | G | | | | C | R | | | U | | | U | | | | | | |
| Agent lifecycle | | | | | G | | | | C | R | C | C | U | | | C | | | | | | |
| Agent task orchestration | | | | | G | | | | C | R | C | C | U | C | | C | U | | | | | |
| Agent-to-agent collaboration | | | | | G | | | C | C | R | C | C | U | | | U | | | | | | |
| Human-agent collaboration | | | | | G | | | | C | R | | | U | | | R | U | | | | | |
| Agent memory (bounded) | | | C | R | G | | | | C | R | | | U | C | | U | | | U | | | |
| Agent skills (permission-gated) | | | | | G | | | | C | R | R | | U | | | U | | | | | | |
| Agent tool/integration access | | | | | G | | | C | C | R | C | | U | | | U | | | | | | |
| Agent isolated execution | | | | | G | | | | C | R | | | R | | | U | | | | | | |
| Agent approval gates | | | | | G | | | | C | R | | | U | | | R | | | | | | |
| Agent audit trails | | | | | R | | | | C | R | | | U | | | U | | | | | | |
| Agent reasoning/execution separation | | | | | R | | | | | R | | | U | | | U | | | | | | |
| Agent budgets/quotas | | R | | | G | | | | C | R | | | U | | | U | | | | | | |
| Skill registry | | | | | | | | | | C | R | | U | | | U | | | | | | |
| Skill manifests | | | | | | | | | | C | R | | U | | | U | | | | | | |
| Skill sandboxing | | | | | G | | | | C | U | R | | R | | | U | | | | | | |
| Skill versioning | | | | | | | | | | C | R | | U | | | U | | | | | | |
| Coding agent registration | | | | | | | | | | C | | R | U | C | | U | | | | | | |
| Coding agent tool access | | | | | G | | | | C | U | C | R | U | | | U | | | | | | |
| Code review | | | | | | | | | | C | | R | | C | | U | | | | | | |
| Build integration | | | | | | | C | | C | U | | R | U | | R | U | | | | | | |
| Test integration | | | | | | | | | C | U | | R | U | | R | U | | | | | | |
| Deployment integration | | | | | G | | C | | C | U | | R | U | | R | U | U | | | | | |
| Isolated execution framework | | | | | G | C | | | C | U | | C | R | | | U | | | | | | |
| Terminal isolation | | | | | G | | | | C | U | | C | R | | | U | | | | | | |
| Workspace filesystem boundaries | | | | | G | | | | C | U | | C | R | | | U | | | | | | |
| Network/egress restrictions | | | | | G | C | | | C | U | | C | R | | | U | | | | | | |
| Credential isolation | | | | | G | | | | R | U | | C | R | | | U | | | | | | |
| Execution logging | | | | | R | | | | C | U | | U | R | | | U | | | | R | | |
| Usage monitoring | | | | | G | | | | C | U | | C | R | | | U | | | | R | | |
| Lifecycle controls (create/destroy) | | | | | G | | | | C | U | | C | R | | | U | | | | | | |
| Snapshot and recovery | | | R | | G | | | | C | U | | C | R | | | U | | | | R | | |
| Code analysis engine | | | | | | | | | | | C | C | C | R | | U | | | | | | |
| Engineering task delegation | | | | | | | | | | C | | C | C | R | | U | | | | | | |
| Documentation generation | | | | | | | | | | | | C | C | R | | U | | | U | | | |
| Code review intelligence | | | | | | | | | | | C | R | | R | | U | | | | | | |
| Build/deployment coordination | | | | | | | C | | | | | C | C | R | R | U | | | | | | |
| Engineering performance metrics | | | | | | | | | | | | | C | R | | U | | | | R | | |
| Code quality scoring | | | | | | | | | | | | C | C | R | | U | | | | | | |
| Dependency analysis | | | | | | | | | | | | C | C | R | C | U | | | | | | |
| Build pipeline framework | | | | | | | | | C | | | U | C | | R | U | | | | | | |
| Release management | | | | | | | | | | | | | | | R | U | | | | | | |
| Software delivery records | | | R | | | | | | | | | | | | R | U | | | | | | |
| Rollback capabilities | | | | | G | | C | | | | | | C | | R | U | | | | | G |
| Supply chain security | | | | | G | | | | C | | | | | | R | U | | | | | | |
| Artifact management | | | | | | | | | C | | | U | C | | R | U | | | | | | |
| Dependency scanning | | | | | G | | | | C | | | | | | R | U | | | | | | |
| License compliance | | | | | G | | | | | | | | | | R | U | | | | | | |
| Org structure/departments | | | C | R | | | | | | | | | | | | R | U | | | | | |
| Workforce management | | | C | R | | | | | | U | | | | | | R | U | | | | | |
| Internal assignments | | | C | R | | | | | | U | | | | | | R | U | | | | | |
| Operational workflows | | | C | R | G | | | C | | R | | | U | C | | R | U | | | | | |
| Internal communications | | | C | R | | | | C | | | | | U | | | R | U | | | | | |
| Company-wide search (ops) | | | | | G | | | | | U | | | U | C | | R | U | U | R | | | |
| Reporting and intelligence | | | C | | G | | | | | U | | | C | R | | R | U | U | C | | | |
| Approval/escalation processes | | R | | R | G | | | | | R | | | | | | R | U | | | | G | |
| Client records | | | C | R | G | | | | | U | | | | | | U | R | U | U | | | |
| Client identities (external) | | | | R | G | | | | | U | | | | | | U | R | | | | | |
| Client workspaces | | | C | R | G | | | C | | U | | | U | | | U | R | U | | | | |
| Project management | | | C | R | | | | C | | U | | | U | | | R | R | U | | | | |
| Project milestones/tasks | | | C | R | | | | C | | U | | | U | | | R | R | U | | | | |
| Project communications | | | C | R | | | | C | | U | | | U | | | R | R | U | | | | |
| Documents/deliverables | | | C | | G | | | C | | U | | | U | | | R | R | U | C | | | |
| Client notifications | | | C | R | | | | C | | U | | | U | | | R | R | U | | | | |
| Verified reviews | | | C | | | | | | | U | | | U | | | R | R | U | C | | | |
| Service catalogue | | | C | | G | | | C | | U | | | | | | U | U | R | | | | |
| Products/packages | | | C | | G | | | C | | U | | | | | | U | U | R | | | | |
| Quotes/proposals | | | C | | G | | | C | | U | | | | | R | U | R | R | | | | |
| Pricing rules | | | C | | G | | | C | | U | | | | | R | U | U | R | | | | |
| Multi-currency | | | C | | G | | | C | | U | | | | | R | U | U | R | | | | |
| Orders/agreements | | | C | R | G | | | C | | U | | | | | R | R | R | R | | | | |
| Invoices/payment records | | | C | R | G | | | C | C | U | | | | | R | R | R | R | | | | |
| Revenue/expense tracking | | | C | | G | | | | C | U | | | | | R | R | | R | | | | |
| Financial reporting/budget | | | C | | G | | | | C | U | | | | R | R | R | | R | | | | |
| Universal knowledge engine | | | C | | G | | | | | U | | | U | C | | C | U | U | R | | | |
| Technical documentation | | | C | | G | | | | | U | | | U | C | | U | U | U | R | | | |
| Company policies | | R | C | | G | | | | | U | | | | | | R | | | R | | G | |
| Research records | | | C | | G | | | | | U | | | U | C | | U | | | R | | | |
| Universal search | | | C | R | G | | | C | | U | | | U | C | | C | U | U | R | | | |
| Knowledge relationships | | | C | | G | | | | | U | | | U | C | | C | U | U | R | | | |
| Information freshness/provenance | | | C | | G | | | | | U | | | U | C | | C | U | U | R | | | |
| Access-controlled retrieval | | | C | R | R | | | C | | U | | | U | | | U | U | U | R | | | |
| Observability standards | | | | | G | | | | | U | | | U | C | | U | U | U | C | R | | |
| Logging/tracing | | C | | | G | C | C | C | C | U | U | U | R | C | C | U | U | U | C | R | | |
| SLO tracking | | | | | G | | | | | U | | | U | C | | U | U | U | C | R | | |
| Backup/recovery | | | R | | G | | | | C | U | | C | R | | R | U | U | U | U | R | | |
| Business continuity | | | C | | G | | | | | U | | | U | | R | U | U | U | U | R | | |
| Risk management | | | | | G | | | | | U | | | | | | | | | | | R | |
| Compliance evidence | | | | | G | | | | | U | | | | | | U | | U | C | | R | |
| Evolution Engine | | | | | G | | | | C | U | | | U | C | | U | U | U | C | | R | |
| Change management | R | | | | G | | | | | U | | | | | | U | | | | | R | |
| Cross-system integration testing | | | | | G | | | C | | U | | | U | | R | U | U | U | C | | | R |
| End-to-end workflow verification | | | | | G | | | C | | U | | | U | | R | U | U | U | C | | | R |
| Production readiness assessment | | | | | G | | | | | U | | | U | | R | U | U | U | C | | | R |
| Integration health monitoring | | C | | | G | C | C | C | C | U | U | U | R | C | C | U | U | U | C | R | | R |
| Readiness gates | | G | | | G | | | C | | U | | | U | | R | U | U | U | C | | | R |

## 4. Ownership Rules

1. **Exactly one Responsible (R) owner per capability** — no capability has more than one division marked R.
2. **No division owns data it does not manage** — data ownership aligns with the division that creates and mutates the data.
3. **Division 01 governs architecture** — Division 01 is G for requirements, architecture decisions, and standards across all divisions.
4. **Division 21 governs risk/evolution** — Division 21 is G for risk, compliance, and Evolution Engine; it does not own architecture decisions.
5. **Division 22 owns readiness** — Division 22 is R for cross-system integration testing, end-to-end verification, and readiness gates; it does not own architecture decisions.

## 5. Data Ownership Summary

| Data Entity | Owning Division | Access Via |
|-------------|-----------------|------------|
| Requirement records | 01 | Governance API |
| Decision records | 01 | Governance API |
| Service registry | 02 | Control plane API |
| Configuration values | 02 | Control plane API |
| Business data (all entities) | 03 | Data access layer API |
| Identities | 04 | Identity API |
| Sessions | 04 | Identity API |
| Roles/permissions | 04 | Identity API |
| Audit logs | 05 | Security event stream |
| Security classifications | 05 | Security policy API |
| Edge rules | 06 | Cloudflare API |
| Deployment records | 07 | Deployment pipeline API |
| API contracts | 08 | API gateway |
| Secrets | 09 | Secrets API |
| Configuration values (env) | 09 | Configuration API |
| Agent identities/execution records | 10 | Agent API |
| Skill manifests | 11 | Skills API |
| Coding agent records | 12 | Coding Agent API |
| Environment definitions | 13 | Execution API |
| Execution logs | 13 | Execution API |
| Code analysis results | 14 | Intelligence API |
| Build/release records | 15 | Delivery API |
| Org structure/workforce | 16 | Operations API |
| Client records/projects | 17 | Client API |
| Quotes/invoices/financial | 18 | Commercial API |
| Knowledge documents | 19 | Knowledge API |
| Logs/metrics/traces | 20 | Observability API |
| Governance/risk records | 21 | Governance API |
| Integration/readiness results | 22 | Integration API |

---
*Division Responsibility Matrix established for Phase 001*