# ARCHITECTURE PRINCIPLES

## 3.1 Private Company System
- Blackline is a private company operating system, not a public SaaS platform
- Internal access restricted to owner, explicitly authorised human workers, and registered AI agents
- No unrestricted public registration, anonymous internal access, or shared staff accounts
- Client-facing interfaces architecturally separated from internal company systems
- Clients must never receive access to internal records, agents, source code, credentials, or financial administration

## 3.2 Owner Authority
- Owner is the ultimate authority
- No AI agent, worker, integration, workflow, or system component may independently:
  - Grant itself additional authority
  - Change owner permissions
  - Disable security controls
  - Bypass approval requirements
  - Access restricted production credentials
  - Alter or erase audit evidence
  - Approve its own restricted actions
  - Deploy unverified production changes
  - Authorise unapproved spending

## 3.3 Backend First
- Backend architecture and engineering must complete before frontend design begins
- Frontend security must be architected now, even if implementation is deferred
- Frontend visual design and implementation remain deferred until backend programme completes

## 3.4 Free-First Infrastructure
- Prefer free services and free API tiers
- Never assume a provider is unlimited or free simply because it has a free plan
- Architecture must support: usage limits, quotas, resource budgets, cost attribution, provider limitations, pause-on-limit behaviour, provider substitution, no automatic paid upgrades, no unapproved spending

## 3.5 No Unsupported Claims
- Do not claim a system, integration, security feature, provider connection, or capability exists unless actually implemented and verified
- Distinguish clearly between: Proposed, Approved, Architected, Implemented, Verified, Accepted

## 3.6 Backend-First Implementation
- All infrastructure, security, identity, and data architecture must be documented and approved before any frontend work
- Frontend visibility is never sufficient authorisation
- Every service must enforce authorisation server-side

## 3.7 Documentation-First Approach
- All architectural decisions must be recorded in the Architecture Decision Register
- All requirements must be in the Master Requirements Register before implementation
- No code written is proof of completion — documentation must be complete first

## 3.8 Separation of Concerns
- Control-plane responsibilities separated from workload execution
- Identity and access decisions separated from policy enforcement
- Internal company records separated from client data
- Agent identities separated from human worker identities

## 3.9 Defence in Depth
- Multiple layers of security controls
- Least privilege access model
- Deny by default
- Explicit scopes for every permission
- Separation of duties

## 3.10 Immutable Audit Evidence
- Audit records must be tamper-evident
- No component may alter or erase audit evidence
- All changes must be logged with immutable timestamps
- Recovery verification required after any incident

## 3.11 Cost Control and Attribution
- All infrastructure components must have cost attribution
- Free-tier limitations must be documented and respected
- Budget limits must be explicit and measurable
- No unapproved spending without owner authorisation

## 3.12 Provider Substitution
- Architecture must support provider substitution
- No deep integration that makes switching providers difficult
- All provider-specific dependencies must be documented
- Abstraction layers must exist for critical infrastructure