# PRODUCTION RELEASE POLICY

## Release Governance

### Release Approval Workflow

#### Release Stages
- **Development:** Changes in development environment (Division 13 dev spaces)
- **Staging:** Changes tested in staging environment (per Division 15 software delivery)
- **Production:** Changes deployed to production (only after approval workflow completed)

#### Approval Gates
Each production deployment must pass through the following approval gates:

1. **Gate 1: Code Review**
   - Pull request completed with required reviews
   - Code review checklist satisfied (requirement coverage, security, testing, quality)
   - No critical or high-risk findings unresolved

2. **Gate 2: Build Verification**
   - Build successful with provenance (per Division 15)
   - All artifacts signed (per Division 15)
   - SBOM generated and validated (per Division 15)
   - Dependency integrity checked (per Division 15)

3. **Gate 3: Testing Passed**
   - All test suites passing (unit, integration, E2E as applicable)
   - Test coverage meets minimum criteria (defined per project)
   - No new security vulnerabilities introduced
   - Performance within acceptable bounds (where applicable)

4. **Gate 4: Release Approval**
   - Release approval from appropriate authority (per Approval Policy §3)
   - Deployment approval workflow completed (per Division 15)
   - Rollback procedures verified (per Division 15)
   - All acceptance criteria met (per Phase Acceptance Standard §26.13)

5. **Gate 5: Environment Promotion**
   - Promotion from staging to production completed
   - Production environment prepared (capacity, configurations, etc.)
   - Monitoring and alerting configured for new release
   - Rollback readiness verified

### Deployment Approval

#### Approval Requirements

| Deployment Type | Required Approval |
|-----------------|-------------------|
| **Critical production deployment** | Owner approval only; no delegation |
| **High-risk deployment** | Owner approval or delegated equivalent with full documentation |
| **Medium-risk deployment** | Manager or delegated approval with documentation |
| **Low-risk deployment** | Manager or delegated approval; documented in release notes |

#### Deployment Approval Workflow
1. **Deployment request submitted** with: change description, impacted components, rollback plan, testing results, acceptance criteria
2. **Appropriate approver assigned** based on risk level (per Approval Policy §3)
3. **Review period:** Approver reviews documentation within defined timeframe
4. **Decision:** Approve, Approve with conditions, Reject, or Defer
5. **Decision logged:** All decisions logged with identity, timestamp, and rationale
6. **Conditions enforced:** If approved with conditions, conditions must be met before deployment

### Rollback Procedures

#### Rollback Triggers
- **Failure metrics** exceed defined thresholds (configured per deployment)
- **Health checks** fail post-deployment
- **Security vulnerabilities** discovered after deployment
- **Rollback request** from monitoring or operations team
- **Stakeholder request** (owner, management, affected parties)

#### Rollback Procedures
- **Documented rollback procedure** for each deployment type
- **Rollback tested** in staging environment before production use (per specification §15)
- **Rollback execution** by authorised identity (per approval requirements)
- **Rollback verification** — verified working state required after rollback
- **Rollback audit** — all rollbacks logged with rationale and outcome

#### Rollback Risks
- **Rollback itself carries risk** — documented and mitigated
- **Data consistency** concerns during rollback (documented and addressed in rollback procedure)
- **Secondary failures** — rollback may cause additional issues; procedures address this
- **Audit documentation** — all rollbacks fully auditable

### Release Manifests

#### Release Manifest Contents
Every release manifest must contain:
- **Version identifier** — Unique version string (e.g., "v1.0.0", "20240115-1")
- **Dependencies** — All dependent services, libraries, frameworks with versions
- **SBOM** — Software Bill of Materials (per Division 15)
- **Artifact signatures** — Cryptographic signatures of all artifacts (per Division 15)
- **Changelog** — Summary of changes, new features, bug fixes, breaking changes
- **Migration notes** — Any required migration steps or data transformations
- **Rollback plan** — Rollback procedure and triggers
- **Acceptance criteria** — Met criteria for this release
- **Deployment timestamp** — When deployment occurred
- **Deployer identity** — Who performed the deployment
- **Environment** — Target environment (staging or production)

#### Release Manifest Generation
- **Generated** automatically from build artifacts and deployment records
- **Validated** before release approval (all required fields present and valid)
- **Archived** after release for audit and rollback reference
- **Version tracking** — Release manifests traceable from source to production

### Environment Promotion

#### Promotion Workflow
- **Development → Staging:** Changes promoted from dev spaces (Division 13) to staging after testing
- **Staging → Production:** Changes promoted from staging to production after full approval workflow

#### Promotion Approval
- **Each promotion step requires appropriate approval** based on risk level
- **Promotion conditions** documented and met before promotion proceeds
- **Promotion testing** completed at each level before promotion
- **Promotion documentation** updated with each promotion (changelog, version, etc.)

#### Rollback on Failure
- **If promotion fails at any step:** Automatic or manual rollback to previous state
- **Rollback procedures** documented and tested (per specification §15)
- **Incident response** if failure causes system issues
- **Lessons learned** documented and incorporated into promotion process

### Release Gates Checklist (Per Specification §26.13 — Phase Acceptance Standard)

Every release must satisfy measurable acceptance criteria including:

1. **Business purpose** — Release satisfies documented business purpose
2. **Technical requirements** — Release meets all technical requirements for the phase
3. **Dependencies** — All phase dependencies satisfied (no blocking unresolved dependencies)
4. **Data structures** — Data structures validated; no data loss or corruption risks
5. **Service and API contracts** — All API contracts validated; no breaking changes without coordination
6. **Permissions** — All permission changes validated and approved
7. **Threat model** — Threat model reviewed; no new security vulnerabilities introduced
8. **Failure behaviour** — Failure behaviour documented and tested (where applicable)
9. **Recovery behaviour** — Recovery behaviour documented and tested (where applicable)
10. **Cost and resource implications** — Costs documented; within budget; quotas not exceeded
11. **Deliverables** — All phase deliverables complete and verified
12. **Verification procedures** — Verification procedures executed and passed
13. **Measurable acceptance criteria** — All criteria met with objective measurement (where applicable)
14. **Audit evidence** — All audit evidence collected and archived
15. **Known limitations** — All known limitations documented and communicated
16. **Outstanding work** — Outstanding work documented with rationale and planned completion
16. **Approval status** — All required approvals obtained with evidence

### Release Prohibitions (Per Specification §28 — Phase 001 Boundaries)

**DO NOT during Phase 001:**
- Deploy anything to production
- Purchase any infrastructure services (paid or free-tier setup beyond documentation)
- Add API keys, secrets, or credentials to any system
- Enable payments (per specification — "Payments remain disabled until explicitly authorised")
- Add paid services
- Claim production readiness

### Release Compliance

#### Compliance Requirements
- **All releases comply** with Phase Acceptance Standard (§26.13)
- **All releases auditable** with full provenance (commit → build → artifact → deployment)
- **All releases traced** from manifest to deployed systems
- **No release without manifest** — release without complete manifest prohibited
- **All artifact signatures verified** before deployment consumption

#### Release Auditing
- **All release events auditable** (request, approval, deployment, rollback)
- **Audit records immutable** and tamper-evident
- **Audit retention** minimum 7 years or per regulatory requirement
- **Regular release audits** as part of governance review cycle