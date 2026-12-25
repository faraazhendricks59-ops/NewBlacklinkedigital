# COST AND RESOURCE POLICY

## Cost Control Principles

### Free-First Infrastructure (Per Specification §3.4)
- **Prefer free services and free API tiers** across all infrastructure components
- **Never assume a provider is unlimited or free simply because it has a free plan**
- **Architecture must support:** usage limits, quotas, resource budgets, cost attribution, provider limitations, pause-on-limit behaviour, provider substitution, no automatic paid upgrades, no unapproved spending

### Cost Attribution

#### Provider Cost Tracking
- **Cloudflare:** Track costs for DNS, WAF, Workers, Queues, Workflows (free-tier limitations documented)
- **Vercel:** Track costs for application hosting, builds, preview deployments, production deployment management (free-tier limitations documented)
- **AI providers:** Track costs for AI model usage, token consumption, provider-specific quotas (free-tier limitations documented)
- **Database providers:** Track costs for database operations, storage, queries (free-tier limitations documented)
- **Object storage:** Track costs for storage operations, data transfer, retrieval (free-tier limitations documented)
- **Durable queues:** Track costs for queue operations, message throughput (free-tier limitations documented)
- **Workflow execution:** Track costs for workflow runs, step counts (free-tier limitations documented)
- **Dedicated execution infrastructure:** Track costs for coding agents, terminals, build processes (free-tier or equivalent limitations documented)

#### Resource Cost Attribution
- **Project-level attribution:** Costs attributed to specific projects where applicable
- **Team-level attribution:** Costs attributed to teams or departments where applicable
- **Identity-level attribution:** Costs attributed to specific identities (owner, authorised workers, registered agents) where applicable
- **Department/division attribution:** Costs attributed to divisions per 22-division architecture (Division 1 through Division 22)

#### Cost Visibility
- **Cost visibility** across the organisation with appropriate access controls (per Division 4 identity and permission model)
- **Periodic cost reporting** to relevant stakeholders (owner, management, division leads)
- **Cost transparency** — no hidden costs; all cost categories documented and comprehensible

### Budget Management

#### Budget Limits
- **Explicit budget limits** defined per project, team, or division as appropriate
- **Owner override process:** Budget limit overrides require owner authorisation (per specification §3.2 owner authority)
- **Budget limit documentation:** All budget limits documented with rationale and override process
- **Budget review:** Budget limits reviewed per phase acceptance standard (specification §26.10)

#### Spending Monitoring
- **Ongoing monitoring** of spending against budgets
- **Spending alerts** when approaching budget limits (configuration-dependent, documented)
- **Spending reports** periodic (monthly, quarterly as appropriate)
- **Budget vs actual** comparison and analysis

#### Cost Optimisation
- **Regular cost optimisation reviews** (quarterly or as significant usage changes occur)
- **Free-tier maximisation:** Preference for free tiers with documented limitations (§3.4)
- **Provider substitution:** Evaluate provider costs and substitution options (architecture must support provider substitution per §3.4 and §24)
- **Resource right-sizing:** Adjust resource allocations based on usage patterns
- **Waste elimination:** Identify and eliminate unused resources

### Free-Tier Limitations Documentation

#### Required Documentation per Provider

**Cloudflare Free Tier:**
- DNS: Free (included)
- WAF: Free tier with limitations (document specific limitations)
- Workers: Free tier with limitations (document specific limitations)
- Queues: Free tier with limitations (document specific limitations)
- Workflows: Free tier with limitations (document specific limitations)

**Vercel Free Tier:**
- Application hosting: Free tier with limitations (document specific limitations)
- Builds: Free tier with limitations (document specific limitations)
- Preview deployments: Free tier with limitations (document specific limitations)
- Production deployment management: Free tier with limitations (document specific limitations)
- Hosting configuration: Free tier with limitations (document specific limitations)

**AI Provider Free Tiers:**
- Model usage: Free tier with limitations (document specific model, token limits, rate limits)
- Rate limits: Free tier rate limits documented
- Token limits: Free tier token limits documented
- Feature availability: Free tier feature restrictions documented

**Database Provider Free Tiers:**
- Storage limits: Free tier storage limits documented
- Query limits: Free tier query limits documented
- Feature availability: Free tier feature restrictions documented

**Object Storage Free Tiers:**
- Storage capacity: Free tier capacity limits documented
- Operations: Free tier operation limits (reads, writes) documented
- Data transfer: Free tier data transfer limits documented

**Durable Queue Free Tiers:**
- Message capacity: Free tier message capacity limits documented
- Throughput: Free tier throughput limits documented
- Retention: Free tier retention period limits documented

**Workflow Execution Free Tiers:**
- Workflow runs: Free tier run limits documented
- Step counts: Free tier step count limits documented
- Execution time: Free tier execution time limits documented

### No Automatic Paid Upgrades (Per Specification §3.4)

#### Prohibited Assumptions
- **No automatic paid upgrades:** No automatic paid upgrades without owner authorisation
- **No assumed unlimited:** No assumption that any service is unlimited or free indefinitely
- **No silent upgrades:** No service upgrades that incur costs without explicit approval

#### Upgrade Process
- **Cost increase request:** Any cost increase requires cost increase request
- **Owner approval:** Owner approval required for cost increases (per §3.2 owner authority)
- **Alternative evaluation:** Alternative providers/evaluated before cost increase approval
- **Gradual transition:** Transition to new provider gradual if substitution required (architecture supports this per §3.4)

### Resource Budget Policy (Per Agent Task Governance - Division 10)

#### Per-Task Resource Budget
- **Every task must have a declared resource budget** (Division 10, per-task governance — 11 required elements)
- **Budget components:** CPU time, memory, storage, network bandwidth as applicable
- **Budget enforcement:** System enforces budget limits — agent/task terminated when budget exceeded
- **Budget monitoring:** Ongoing monitoring of agent resource usage against declared budgets

#### Budget Violation Response
- **Agent terminated** when budget exceeded
- **Event logged** with identity, task, budget exceeded, and duration of operation
- **Budget review:** Budget review and adjustment if similar tasks repeatedly approach budget limits
- **No silent continuation:** Agent does not silently continue beyond budget — system enforcement

### Cost Forecasting (Per Specification §24)

#### Forecasting Methodology
- **Cost forecasting methodology** documented (not arbitrary numerical targets)
- **Current usage basis:** Forecasts based on current usage patterns
- **Growth projections:** Incorporates projected growth based on planned expansion
- **Provider change impact:** Forecasts include potential provider change costs (substitution support per §3.4)

#### Forecasting Limitations
- **Not arbitrary targets:** Forecasting documented with methodology, not invented numbers
- **Review frequency:** Forecasts reviewed per phase acceptance standard (specification §26.10)
- **Adjustment when conditions change:** Forecasts adjusted when usage patterns, provider costs, or scope change

### Cost Optimisation (Per Specification §24)

#### Optimisation Process
- **Regular cost optimisation reviews** documented (process, not arbitrary targets)
- **Free-tier evaluation:** All services evaluated for free-tier suitability and limitations
- **Resource right-sizing:** Adjust resource allocations based on actual usage
- **Waste elimination:** Identify and eliminate unused or underutilised resources
- **Provider substitution:** Evaluate provider costs and substitution options

#### Optimisation Documentation
- **Optimisation actions documented** with rationale and expected savings
- **Savings estimates** with methodology (not arbitrary numbers)
- **Implementation plan** for approved optimisation actions
- **Review cycle** documented (quarterly or as significant usage changes occur)

### Budget Documentation Requirements

Per specification §24 (Non-Functional Requirements — Cost Control):
- Where numerical targets cannot yet be justified, record the measurement method and decision required instead of inventing arbitrary targets
- All budget limits, cost attributions, and forecasting methodologies documented
- Free-tier limitations documented for all providers
- No unapproved spending without owner authorisation
- Cost optimisation process documented with review cycle