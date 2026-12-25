# SYSTEM OVERVIEW

## System Identity
- **Name:** Blackline Digital
- **Version:** Phase 001 — Master System Requirements, Architecture and Governance Foundation
- **Type:** Private company operating system
- **Scope:** Integrated coordination of company operations, workforce (human and AI), development environments, infrastructure, customer delivery, business operations, research, security, and governance

## System Architecture Philosophy
- **Approach:** Documentation-first, architecture-first, backend-first
- **Implementation:** Collection of interconnected, independently governable components
- **Deployment:** Private company environment, not public SaaS
- **Evolution:** Designed to grow with the company

## Core Directives
1. Backend architecture and engineering must complete before frontend design begins
2. Frontend security must be architected in Phase 001, even if implementation is deferred
3. Free-first infrastructure preference with explicit cost and quota documentation
4. No unsupported claims — every capability must be implemented and verified before assertion
5. Owner is ultimate authority — no component may act independently to grant itself additional permissions

## Internal/External Boundaries
- **Internal:** All company operations, workforce records, AI agent management, infrastructure, security controls, governance functions
- **External:** Client-facing interfaces, architecturally separated from internal systems
- **Client access:** Never automatic; never includes internal records, agents, source code, credentials, or financial administration

## Operating Modes (to be documented in detail in Phase 001)
1. Automation Mode — No authorised human workers besides owner
2. Workforce Mode — Authorised human workers present
3. Hybrid Mode — Collaboration between workers and AI agents

## Authority Model
- Owner holds ultimate authority
- No AI agent, worker, or component may independently:
  - Grant itself additional authority
  - Change owner permissions
  - Disable security controls
  - Bypass approval requirements
  - Access restricted production credentials
  - Alter or erase audit evidence
  - Approve its own restricted actions
  - Deploy unverified production changes
  - Authorise unapproved spending

## System Boundaries (see SYSTEM_BOUNDARIES.md for detailed map)
- Internal company systems completely separated from client-facing interfaces
- AI agent identities and execution strictly controlled
- Identity, role, and permission checks required for every protected action

---
*System overview established for Phase 001*