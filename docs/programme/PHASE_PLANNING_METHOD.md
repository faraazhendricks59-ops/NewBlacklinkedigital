# PHASE PLANNING METHOD

## Phase Planning Principles

### Evidence-Based Planning
- **All phase planning based on evidence** from requirements registers, architecture decisions, and risk assessments
- **No planning on unsupported claims** — distinguish between Proposed, Approved, Architected, Implemented, Verified, Accepted (per specification §3.5)
- **Evidence references** included in all phase plans

### Owner Authority
- **Owner is the ultimate authority** (per specification §3.2)
- **No phase plan overrides** owner authority
- **Owner approval required** for phase acceptance (specification §29, §30)

### Backend-First Approach
- **Backend architecture and engineering** must complete before frontend design begins (per specification §3.3)
- **Frontend security architected now** even if implementation deferred
- **Frontend visual design and implementation** remain deferred

### Free-First Infrastructure
- **Prefer free services and free API tiers** (per specification §3.4)
- **Never assume provider unlimited or free** simply because it has a free plan
- **Architecture supports:** usage limits, quotas, resource budgets, cost attribution, provider limitations, pause-on-limit behaviour, provider substitution, no automatic paid upgrades, no unapproved spending

### No Unsupported Claims
- **Distinguish clearly between:** Proposed, Approved, Architected, Implemented, Verified, Accepted
- **No claims of production readiness** without verification
- **No assumptions of provider availability** or unlimited capacity

## Phase Planning Process

### Step 1: Review Current State
- **Repository and branch confirmation** (specification §29.2: "Confirm the repository and branch")
- **Git state inspection** (specification §29.3: "Inspect the current Git state")
- **Verify no existing files will be overwritten** (specification §29.3)
- **Review completed Phase 001 deliverables** (if applicable)

### Step 2: Identify Phase Objectives
- **Business purpose** defined per Phase Acceptance Standard §26.1
- **Technical requirements** identified per phase scope
- **Success criteria** defined (measurable where possible; measurement method documented where not yet justifiable per §24)
- **Owner objectives** clarified (owner is ultimate authority per §3.2)

### Step 3: Identify Dependencies
- **Upstream dependencies** — what must exist before this phase begins (per Division dependency map §23)
- **Downstream dependencies** — what this phase enables for future phases
- **Circular dependencies** identified and resolution strategies documented (per §23)
- **Phase 001 dependencies** verified as mapped and documented (gate per §29)

### Step 4: Define Deliverables
- **Concrete deliverables** per Phase Acceptance Standard §26.11
- **Measurable acceptance criteria** per §26.13 (where numerical targets not justified, record measurement method per §24)
- **Deliverable ownership** assigned to specific identities
- **Deliverable timeline** estimated with phases and milestones

### Step 5: Define Governance
- **Phase governance** per specification §26 (Phase Acceptance Standard)
- **Approval requirements** per Approval Policy §3
- **Risk identification** per Risk Management §21
- **Compliance mapping** per Governance §21

### Step 6: Identify Risks and Constraints
- **Documented risks** per risk register (Division 21)
- **Constraint identification** per specification §27 (Open Decisions)
- **Unresolved decisions** documented with options, dependencies, risks, and evidence needed (per §27)
- **Mitigation strategies** for identified risks

### Step 7: Plan Review and Approval
- **Internal review** of phase plan against all governance requirements
- **Owner review** as appropriate (owner is ultimate authority per §3.2)
- **Plan revision** based on feedback
- **Plan approval** before phase execution begins

## Phase 001 Planning Specifics

### Phase 001 Plan Characteristics

**Starting State:**
- Repository: "faraazhendricks59-ops/NewBlacklinkedigital"
- Default branch: "main"
- Repository state: Empty (per specification conditions)
- No existing project files or uncommitted changes to overwrite

**Planning Constraints (Per Specification §28 — Strict Implementation Boundaries):**

**DO NOT:**
- Build the frontend
- Design frontend screens
- Create a public website
- Implement authentication
- Implement database services
- Create AI agents
- Connect Cloudflare
- Connect Vercel
- Create or modify DNS records
- Create infrastructure resources
- Add API keys
- Add secrets
- Enable payments
- Deploy anything
- Purchase anything
- Add paid services
- Import old project code
- Copy external repositories
- Claim production readiness

**DO:**
- Inspect the repository
- Establish the documentation structure
- Write the architecture and requirements documents
- Create meaningful diagrams
- Create requirement and decision registers
- Establish phase governance
- Identify risks and unresolved decisions
- Cross-reference documents consistently

**Phase 001 Plan Gates (Per Specification §29):**

| Gate | Criteria | Status |
|------|----------|--------|
| **Gate 1** | Repository and branch confirmed; Git state inspected; no overwrites | ✓ Completed |
| **Gate 2** | All 22 division architectures documented; master charter created | ✓ Completed |
| **Gate 3** | All governance policies documented; registers complete | ✓ Completed |
| **Gate 4** | Phase acceptance report prepared; consistency checks performed | In progress |
| **Gate 5** | Owner review and acceptance decision | Pending |

#### Phase 001 Plan — Unresolved Decisions (Per Specification §27)

Per specification section 27, the following decisions cannot be responsibly finalised during Phase 001:

| Decision ID | Options | Dependencies | Risks | Evidence Needed | Owner Decision Required |
|-------------|---------|-------------|-------|-----------------|------------------------|
| **Database provider** | Evaluate multiple providers; select based on requirements | Requirements, security classification, data sovereignty | Vendor lock-in, cost escalation, feature limitations | Provider evaluation reports, cost comparison, feature matrices | Owner must select before implementation |
| **Execution provider** | Evaluate dedicated execution infrastructure options | Agent requirements, resource budgets, isolation needs | Cost, performance, isolation guarantees | Provider comparison, benchmarking reports | Owner must select before implementation |
| **AI model providers** | Evaluate AI provider options; consider free-tier limitations | Agent capabilities, performance requirements, budget constraints | Provider lock-in, capability gaps, cost escalation | Provider comparison, model capability matrices | Owner must select before agent deployment |
| **Queue and workflow provider** | Evaluate queue and workflow provider options | Agent orchestration, workflow automation needs | Reliability, cost, feature gaps | Provider SLA comparisons, reliability data | Owner must select before implementation |
| **Object-storage implementation** | Evaluate object-storage provider options | Data architecture, retention requirements, access patterns | Cost, durability, availability, access patterns | Provider comparison, durability SLA data | Owner must select before implementation |
**Production hosting topology** — Multiple options with trade-offs involving security, cost, and compliance requirements | Legal and compliance requirements, cost, geographic considerations, provider capabilities | Compliance gaps, cost escalation, geographic restrictions | Legal counsel, cost comparisons, compliance reports | Owner must resolve with professional advice |
| **Final authentication provider configuration** — Exact configuration choices for identity and access management | Multiple identity provider options with different capabilities and cost structures | Identity requirements, compliance requirements, user experience needs | Compliance gaps, user adoption, cost escalation | Identity provider comparisons, compliance counsel | Owner must resolve with professional advice |
| **Numerical SLO targets** — Exact SLO targets without justified numerical values | Define measurement methods first; target-setting later | Requirements, reliability goals, customer expectations | Vague targets, misaligned expectations, unmet commitments | Measurement methodology documents, reliability data | Owner must decide on methodology before targets |
| **Actual budget limits** — Specific budget amounts without professional financial analysis | Conduct professional financial analysis; set budgets based on analysis | Financial requirements, cash-flow projections, cost constraints | Under-funding, overspending, financial instability | Financial analysis reports, cash-flow projections | Owner must engage professional financial advice |
| **Legal and accounting requirements requiring professional advice** — Professional verification required for compliance claims | Engage professional legal and accounting counsel | Regulatory compliance, tax requirements, legal structure | Non-compliance, legal liability, financial penalties | Professional counsel opinions, compliance assessments | Owner must engage professional advice |

#### Phase 001 Plan — Open Decisions Tracking

Each unresolved decision tracked with:
- Decision ID and description
- Options considered
- Dependencies on other decisions or implementations
- Risks if decided one way or another
- Evidence needed to make the decision
- Owner (or delegated authority) responsible for final decision
- Decision status (deferred, requires owner input, requires professional advice, etc.)

### Phase Planning Tools and Methods

#### Documentation Methods
- **Markdown documents** for all phase plans, decisions, and registers
- **Diagrams** for architecture, dependencies, and context mapping
- **Register entries** (Architecture Decision Register, Master Requirements Register, Risk Register)
- **Cross-references** between documents using standard markdown reference syntax

#### Consistency Checking
- **Documentation consistency checks** using tools already available in the environment (per specification §29)
- **No installation of dependencies solely for this phase**
- **Manual review** of cross-references, identifier consistency, and reference integrity
- **Report any checks that could not be performed** (specification §29)

#### Phase Gate Reviews
- **Formal gate reviews** at each phase transition point
- **Gate criteria** defined per Phase Acceptance Standard §26.17
- **Go/no-go decisions** based on gate criteria satisfaction
- **Owner participation** in acceptance gates (specification §30: "Do not mark Phase 001 accepted. Acceptance belongs to the owner.")

### Phase Planning Outputs

#### Phase Plan Document
- Phase objectives and business purpose
- Technical requirements
- Dependencies (upstream and downstream)
- Deliverables with ownership and timelines
- Governance framework
- Risks and mitigation strategies
- Unresolved decisions with tracking
- Approval requirements and status

#### Phase Acceptance Report
- Prepared at phase completion per specification §30
- Includes: repository/branch, starting state, documents created, architecture areas covered, requirements recorded, architecture decisions recorded, unresolved decisions, dependencies identified, risks identified, validation performed, validation results, incomplete work, readiness for owner review
- Presented to owner for acceptance decision (specification §30)

#### Phase Transition Documentation
- **Completed work** documentation
- **Outstanding work** with rationale for deferral
- **Open decisions** carried forward to next phase planning
- **Dependencies carried forward** to next phase planning
- **Risks carried forward** to next phase risk register
- **Acceptance criteria** for next phase