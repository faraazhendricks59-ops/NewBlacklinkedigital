# OPEN DECISIONS AND CONSTRAINTS

## Unresolved Decisions (Per Specification §27)

Per specification section 27, these decisions cannot be responsibly finalised during Phase 001. Each decision includes options, dependencies, risks, and the evidence needed for the owner to make an informed choice.

### 1. Database Provider

**Options:**
- Evaluate and select from multiple database providers (PostgreSQL, MySQL, MongoDB, etc.) on self-managed infrastructure
- Select a managed database provider (AWS RDS, Azure SQL, Google Cloud SQL, etc.)
- Use open-source database solution on personal infrastructure
- Postpone database provider decision to a later phase

**Dependencies:**
- Requirements register (Division 1, Division 3 data architecture)
- Data classification and retention requirements (Division 3)
- Security classification requirements (Division 5)
- Privacy regulations applicable to jurisdiction (Division 18, §18 — professional verification required)
- Performance and scalability requirements (Division 20)

**Risks:**
- Vendor lock-in and difficult migration later
- Cost escalation after initial period
- Feature limitations requiring schema changes
- Compliance gaps if provider does not support required certifications
- Performance not meeting requirements without over-provisioning

**Evidence Needed:**
- Provider comparison reports with feature matrices
- Cost analysis including long-term cost projections
- Compliance certification reports (SOC 2, ISO 27001, etc. as applicable)
- Performance benchmarking data
- Migration path analysis from selected provider
- Legal counsel opinion on data sovereignty and compliance

**Owner Decision Required:** Yes — owner must select database provider (or defer) before database implementation begins.

---

### 2. Execution Provider (for Coding Agents, Terminals, Build Processes)

**Options:**
- Dedicated Kubernetes cluster on self-managed infrastructure
- Managed container service (AWS Fargate, Google Cloud Run, Azure Container Apps)
- Serverless functions with limitations documented (per specification §10 — "Do not assume long-running coding workloads can safely run inside ordinary short-lived serverless functions")
- Existing infrastructure extended (if applicable)

**Dependencies:**
- Agent OS architecture (Division 10 — agent execution environment)
- Resource budget requirements (Division 10 — per-task resource budget)
- Isolation requirements (Division 13 — dev space isolation)
- Agent task requirements (Division 10 — 11 required elements per task)

**Risks:**
- Long-running coding workloads unsafe in short-lived serverless functions (specification §10 explicit warning)
- Cost unpredictability with consumption-based pricing
- Isolation limitations between concurrent agents
- Feature limitations for required workload types (terminals, builds, AI agent execution)

**Evidence Needed:**
- Benchmarking data for long-running coding workloads across provider types
- Isolation capability analysis for concurrent agent workloads
- Cost projection models for expected usage patterns
- Compatibility analysis with required workload types (terminals, builds, AI execution)
- SLA and reliability data for provider types

**Owner Decision Required:** Yes — owner must evaluate and select execution provider (or document deferral) before agent deployment implementation begins.

---

### 3. Exact AI Model Providers

**Options:**
- OpenAI API (GPT-4, GPT-3.5, etc.)
- Anthropic API (Claude, etc.)
- Google AI API (Gemini, etc.)
- Meta Llama API (Llama 2, etc.)
- Open-source models hosted on personal infrastructure
- Mixture of multiple providers

**Dependencies:**
- Agent OS architecture (Division 10 — agent planning, reasoning, skills)
- Skill definitions and capability matching (Division 11)
- Resource budget constraints (Division 10 — per-task resource budget)
- Performance requirements (Division 14 — engineering intelligence confidence scoring)
- Budget constraints (Cost considerations per §3.4 free-first infrastructure)

**Risks:**
- Provider lock-in and difficult model switching
- Rate limit exhaustion during peak usage
- Capability gaps between models and requirements
- Cost escalation beyond budget
- Provider policy changes affecting availability or pricing
- Data privacy and retention concerns with model training

**Evidence Needed:**
- Model capability comparison matrices (reasoning, coding, analysis, creativity)
- Rate limit and quota analysis for expected usage patterns
- Cost projection models for expected usage
- Data privacy and retention policy comparison
- Model evaluation results on representative tasks
- Fallback model options and switching costs

**Owner Decision Required:** Yes — owner must evaluate and select AI model providers (or document deferral) before agent deployment.

---

### 4. Final Queue and Workflow Provider

**Options:**
- RabbitMQ / Kafka on self-managed infrastructure
- Managed queue service (AWS SQS, Azure Service Bus, Google Cloud Pub/Sub)
- Workflow engine (Temporal, n8n, Apache Airflow, etc.)
- Custom-built solution

**Dependencies:**
- Agent orchestration requirements (Division 10 — agent task management)
- Workflow automation needs (Division 10 — agent approval policies)
- Integration requirements (Division 8 — universal integration platform)
- Reliability and durability requirements (Division 20 — observability, business continuity)

**Risks:**
- Message loss or durability guarantees not meeting requirements
- Vendor lock-in and migration complexity
- Cost escalation with message volume
- Feature limitations for required workflow types
- Operational complexity of self-managed infrastructure

**Evidence Needed:**
- Durability and reliability comparisons across provider types
- Cost projections for expected message volumes and workflow complexity
- Feature analysis for required workflow types (agent orchestration, approval chains, etc.)
- Operational overhead analysis (self-managed vs managed)
- Migration path analysis if switching providers later

**Owner Decision Required:** Yes — owner must evaluate and select queue and workflow provider (or document deferral) before agent orchestration implementation begins.

---

### 5. Exact Object-Storage Implementation

**Options:**
- Amazon S3 / Google Cloud Storage / Azure Blob Storage (managed)
- Ceph / MinIO on self-managed infrastructure
- Open-source object storage solution
- Hybrid approach (managed for primary, self-managed for archive)

**Dependencies:**
- Data architecture (Division 3 — data ownership, classification, retention)
- Retention and deletion requirements (Division 3 — retention schedules)
- Access control requirements (Division 4 — identity-based access)
- Cost considerations (§3.4 free-first infrastructure, §24 — cost control)
- Access pattern analysis (Division 19 — knowledge records, Division 18 — financial records)

**Risks:**
- Cost escalation with data volume and operation frequency
- Vendor lock-in and migration complexity
- Durability guarantees not meeting requirements
- Access pattern performance issues
- Compliance gaps for data sovereignty or retention requirements

**Evidence Needed:**
- Cost projections for expected data volume and operation frequency
- Durability and availability SLA comparisons
- Access pattern analysis and performance expectations
- Compliance certification data (data sovereignty, retention requirements)
- Migration path analysis from selected implementation
- Feature comparison (versioning, lifecycle management, etc.)

**Owner Decision Required:** Yes — owner must evaluate and select object-storage implementation (or document deferral) before data storage implementation begins.

---

### 6. Production Hosting Topology

**Options:**
- Single cloud provider (AWS, Azure, Google Cloud) with all services
- Multi-cloud strategy (different providers for different services)
- Hybrid approach (private cloud + public cloud)
- On-premises infrastructure with cloud extensions
- Edge-focused topology (Cloudflare Workers + Vercel + minimal backend)

**Dependencies:**
- Infrastructure requirements (Division 6 — Cloudflare, Division 7 — Vercel)
- Security requirements (Division 5 — threat model, security principles)
- Compliance requirements (Division 18 — professional verification per §18)
- Budget constraints ( §3.4 free-first infrastructure, §24 — cost control)
- Geographic considerations (data sovereignty, latency requirements)
- Failover and high availability requirements (Division 20 — reliability)

**Risks:**
- Provider lock-in and difficult multi-cloud orchestration
- Cost escalation with scale and feature usage
- Compliance gaps if provider does not support required certifications
- Single point of failure if topology not designed for resilience
- Geographic restrictions affecting latency or legal compliance

**Evidence Needed:**
- Topology cost comparisons across options
- Compliance certification data for each provider/option
- Geographic analysis (data sovereignty, latency requirements)
- Failure mode analysis and redundancy requirements
- SLA comparisons across options
- Operational overhead comparison (management complexity)

**Owner Decision Required:** Yes — owner must evaluate and decide production hosting topology (with professional advice for legal/compliance aspects per specification §27 examples).

---

### 7. Final Authentication Provider Configuration

**Options:**
- Self-hosted Keycloak or Auth0 on personal infrastructure
- Managed identity provider (AWS Cognito, Azure AD, Google Identity Platform)
- Federated identity (OAuth 2.0 / OpenID Connect with external IdP)
- Multi-provider identity federation

**Dependencies:**
- Identity management (Division 4 — identity, workforce and access management)
- Security requirements (Division 5 — security principles, threat model)
- Client-facing interface requirements (Division 17 — client-facing interfaces, architecturally separated)
- Integration requirements (Division 8 — API platform for authentication flows)
- Compliance requirements (Division 18 — professional verification per §18)

**Risks:**
- Provider lock-in and difficult identity migration
- Compliance gaps if provider does not support required certifications
- Feature gaps for required identity features (MFA, SSO, social login, etc.)
- User experience impacts (login friction, onboarding complexity)
- Cost escalation with active users or transactions

**Evidence Needed:**
- Identity feature comparison across provider types
- Compliance certification data (SOC 2, ISO 27001, GDPR, etc. as applicable)
- User experience analysis and friction metrics
- Cost projection models for expected active user count
- Migration path analysis if switching providers later
- Integration compatibility with existing systems

**Owner Decision Required:** Yes — owner must evaluate and finalize authentication provider configuration (with professional advice for compliance aspects per specification §27 examples).

---

### 8. Numerical SLO Targets

**Options:**
- Define measurement methods first, then establish SLO targets based on data
- Defer SLO target-setting to later phase with data collection
- Adopt industry-standard SLOs as provisional targets (with awareness they are provisional)
- Define SLOs per Service Level Indicator (SLI) measurement methodology only

**Dependencies:**
- Reliability metrics (Division 20 — observability, reliability and business continuity)
- Performance data collection (not yet implemented in Phase 001)
- Customer expectations (if client-facing interfaces exist — which they do not in Phase 001)
- Cost constraints ( §3.4 free-first infrastructure, §24 — cost control)

**Risks:**
- Arbitrary targets without data basis, leading to misaligned expectations
- SLOs that are too aggressive or too lenient
- Difficulty changing targets once established
- Gaming of SLOs without actual reliability improvement
- Resource expenditure collecting data that could be used elsewhere

**Evidence Needed:**
- Current reliability baseline data (available metrics, historical data)
- Measurement methodology documentation
- Industry benchmark data (if available and relevant)
- Reliability goal alignment with business objectives
- Resource analysis for data collection and SLO maintenance
- Stakeholder alignment on goal setting approach

**Owner Decision Required:** Yes — owner must decide on SLO target-setting approach (define methodology first vs adopt provisional targets vs defer). **Critical:** Per specification §24, "Where numerical targets cannot yet be justified, record the measurement method and decision required instead of inventing arbitrary targets."

---

### 9. Actual Budget Limits

**Options:**
- Conduct professional financial analysis and set budget limits based on analysis
- Defer budget limit setting to later phase with data collection
- Establish provisional budget limits based on current knowledge with review cycle
- Use free-first infrastructure assumptions to minimize budget requirements

**Dependencies:**
- Cost analysis ( §3.4 free-first infrastructure, §24 — cost control)
- Cash-flow projections (Division 18 — financial operations)
- Investment capacity (owner resources)
- Growth projections (Phase expansion plans)

**Risks:**
- Under-funding critical system components
- Overspending without proper limits or exceeding approved amounts
- Financial instability from improper budget allocation
- Inability to fund required expansions or maintenance
- Budget constraints limiting system capabilities

**Evidence Needed:**
- Professional financial analysis reports
- Cash-flow projections with scenarios (optimistic, realistic, pessimistic)
- Investment capacity documentation (owner resources available)
- Growth projections with timelines and cost implications
- Cost analysis for current and planned infrastructure
- ROI analysis for critical system components

**Owner Decision Required:** Yes — owner must engage professional financial advice and set budget limits based on analysis. Per specification §27 examples: "Actual budget limits" requires professional financial advice.

---

### 10. Legal and Accounting Requirements Requiring Professional Advice

**Options:**
- Engage professional legal counsel for compliance review
- Engage professional accounting counsel for tax and financial reporting review
- Engage both legal and accounting counsel together (recommended for integrated systems)
- Postpone professional advice engagement to later phase

**Dependencies:**
- Compliance mapping (Division 21 — governance, risk and controlled evolution)
- Financial reporting requirements (Division 18 — commercial, financial and marketplace systems)
- Tax requirements based on jurisdiction (Division 18 — §18 professional verification per specification)
- Legal structure requirements (Division 18 — company legal form, obligations)
- Data protection requirements (GDPR, CCPA, or applicable jurisdiction — Division 5, Division 3)

**Risks:**
- Non-compliance with applicable regulations
- Legal liability from improper claims of compliance
- Financial penalties from tax misreporting or non-compliance
- Reputational damage from compliance failures
- System limitations from unaddressed legal requirements

**Evidence Needed:**
- Legal counsel opinion letters on system compliance
- Accounting counsel reports on financial reporting compliance
- Tax compliance verification for applicable jurisdictions
- Regulatory requirement analysis for applicable jurisdictions
- Risk assessment for non-compliance consequences
- Mitigation planning for identified legal/accounting gaps

**Owner Decision Required:** Yes — owner must engage professional legal and accounting counsel. Per specification §27 examples: "Legal and accounting requirements requiring professional advice" — owner must engage professional advice. Specification §18 also states: "Tax and legal functions must not claim professional compliance without appropriate verification."