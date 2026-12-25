# SOFTWARE DELIVERY AND SUPPLY CHAIN

## Future Requirements Documentation

### Repository Ownership and Provenance
- **Repository provenance:** Every repository must have tracked provenance from creation
- **Ownership attribution:** Repository owned by explicit identity (owner, authorised organisation, or approved team)
- **Chain of custody:** Repository ownership changes tracked with approval and audit logging
- **No anonymous repositories:** All repositories have known ownership

### Branch Management
- **Branch strategy:** Defined branch strategy with governance (not assumed — to be documented per Division 15)
- **Default branch:** Main/production branch with strict governance
- **Feature branches:** Short-lived branches for feature development with pull request governance
- **Hotfix branches:** Emergency branches for production fixes with accelerated approval
- **Branch protection:** Rules enforced via repository configuration (not assumed GitHub Actions)
- **Branch lifecycle:** Creation → Development → Review → Merge → Deprecation → Deletion

### Worktrees
- **Worktree governance:** Worktrees tracked with ownership and purpose
- **Worktree isolation:** Concurrent worktrees isolated — no silent overwrites
- **Worktree cleanup:** Completed worktrees removed with audit logging
- **Worktree provenance:** Each worktree tied to explicit task or feature

### Commits
- **Commit governance:** Every commit must have identifiable author with accountability
- **Commit signing:** Commit signatures where possible (cryptographic signing recommended)
- **Commit message requirements:** Structured messages with purpose, reference, and scope
- **Commit audit:** All commits logged with diff, author, timestamp, and rationale
- **No anonymous commits:** Every commit attributable to identity

### Pull Requests
- **Pull request requirements:** Every merge requires pull request with documented review
- **Review requirements:** Minimum review count and identity requirements (to be defined)
- **Review criteria:** Code quality, requirement coverage, security check, test coverage
- **Pull request lifecycle:** Open → Review → Approve → Merge → Closed
- **Merge approval:** No merge without explicit approval (owner or delegated)
- **Review tracking:** All reviews auditable with reviewer identity and rationale

### Code Review
- **Code review checklist:** Minimum checklist items (requirement coverage, security, testing, quality)
- **Reviewer identity:** Every reviewer explicitly identified (no anonymous reviews)
- **Review depth:** Appropriate depth based on change risk (high-risk changes require deeper review)
- **Review tracking:** All reviews auditable; feedback incorporated or documented as rejected
- **Code review governance:** Division 21 (governance) defines review policies and requirements

### Builds
- **Build provenance:** Every build traced from source to artifact with immutable record
- **Build reproducibility:** Builds deterministic where possible; build environment documented
- **Build configuration:** Build configuration version-controlled and auditable
- **Build artifact signing:** All build artifacts cryptographically signed
- **Build status tracking:** Build status visible and auditable; failed builds block deployment
- **CI/CD assumption:** Do NOT assume GitHub Actions or paid CI services are approved (per specification)

### SBOM (Software Bill of Materials)
- **SBOM generation:** Every release must include SBOM documenting all dependencies
- **SBOM format:** Standard format (SPDX, CycloneDX, or other approved format)
- **Dependency inventory:** All direct and transitive dependencies listed
- **Version tracking:** Exact versions of all dependencies documented
- **Licence compliance:** All dependency licences checked and documented
- **SBOM maintenance:** SBOM updated with each new release or dependency change

### Dependency Integrity
- **Dependency scanning:** Regular scanning for known vulnerabilities
- **Vulnerability response:** Process for addressing discovered vulnerabilities in dependencies
- **Dependency updates:** Controlled update process with testing before production
- **Transitive dependency coverage:** All transitive dependencies included in scanning
- **Dependency removal:** Deprecated or vulnerable dependencies removed with replacement

### Licence Compliance
- **Licence inventory:** All project dependencies' licences documented
- **Compliance checking:** Licences checked against organisation policy and legal requirements
- **Restricted licence identification:** Identify licences that are not approved for use
- **Licence exception process:** Formal process for requesting licence exceptions
- **Annual licence review:** Annual compliance review with legal counsel

### Secret Scanning
- **Secret scanning scope:** All repositories, configuration files, and history scanned
- **Secret scanning tools:** Tools configured and enabled (not assumed — to be evaluated)
- **Secret detection:** Detection of credentials, API keys, tokens in code and documentation
- **Secret rotation:** Immediate rotation suspected secrets discovered
- **Secret scanning alerts:** Alerts sent to appropriate identity for remediation
- **False positive process:** Process for handling false positive alerts

### Build Provenance
- **Provenance tracking:** From source code commit through build to deployed artifact
- **Provenance chain:** Immutable chain: commit → build → artifact → deployment → runtime
- **Provenance verification:** Verification chain at each step using cryptographic methods
- **Provenance audit:** All provenance steps logged with identity and timestamp
- **Provenance for security:** Provenance used to verify artifact integrity and authenticity

### Artifact Signing
- **Artifact signing requirement:** All production artifacts cryptographically signed
- **Signing key management:** Signing keys managed with rotation and access controls (Division 9)
- **Signature verification:** All artifacts verified before deployment or consumption
- **Key rotation:** Signing keys rotated on defined schedule or upon compromise
- **Key ownership:** Signing keys owned by authorised identity (owner or delegated)

### Release Manifests
- **Release manifest contents:** Version, dependencies, SBOM, signatures, changelog, migration notes
- **Release manifest format:** Standardized format for all releases
- **Release tracing:** Each release traceable from manifest to deployed systems
- **Release approval:** Release approved by appropriate authority before deployment
- **Release archival:** All release manifests archived for audit and rollback

### Environment Promotion
- **Promotion workflow:** Defined workflow from development → staging → production
- **Promotion approval:** Each promotion step requires appropriate approval
- **Promotion testing:** Testing completed at each level before promotion
- **Promotion documentation:** Documentation updated with each promotion
- **Rollback on failure:** Automatic or manual rollback if promotion fails at any step

### Rollback
- **Rollback procedures:** Documented and tested rollback procedures for deployment
- **Rollback triggers:** Conditions that trigger rollback (failure metrics, health checks, etc.)
- **Rollback testing:** Rollback tested periodically in staging environment
- **Rollback audit:** All rollbacks logged with rationale and outcome
- **Rollback risk:** Rollback itself carries risk — rollback procedures must be verified

### Recovery
- **Recovery procedures:** Documented recovery procedures for failed deployments or systems
- **Recovery testing:** Recovery procedures tested periodically
- **Recovery verification:** Verified working state required after any recovery procedure
- **Recovery audit:** All recovery procedures logged with outcome and lessons learned

### Key Constraints (Per Specification)
- Do not assume GitHub Actions or paid CI services are approved
- All builds must have provenance
- All artifacts must be signed
- All releases must have manifests
- No automatic paid upgrades without owner authorisation
- Environment promotion must follow approved workflows
- Rollback must be verified and auditable
---
*Software delivery and supply chain architecture established for Phase 001*