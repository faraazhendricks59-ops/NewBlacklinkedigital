# BLACKLINE PROJECT ORGANISATION STANDARD

## 1. Purpose

This document defines how Blackline applications should be organised in Vercel.

Organisation standard definition only; no Vercel projects are created or configured.

## 2. Application categories

| Category | Description | Example Use |
|----------|-------------|-------------|
| Internal command centre | Internal operational dashboard and tooling | Operator command centre |
| Client-facing application | Application accessible by external clients | Client portal |
| API application | API service where Vercel is suitable | Internal API gateway |
| Documentation and knowledge surfaces | Documentation and knowledge base | Technical documentation site |
| Administrative tools | Administrative and management tools | Admin console |
| Internal operational applications | Internal company operations applications | Workforce management |

## 3. Application project attributes

| Field | Description |
|-------|-------------|
| Application ID | Unique application identifier |
| Application purpose | Purpose of the application |
| Owning division | Division responsible (01-22) |
| Repository relationship | Associated source repository |
| Build configuration | Build configuration reference |
| Runtime requirements | Runtime requirements |
| Environment requirements | Environment requirements |
| Security classification | Data/security classification |
| Domain and routing requirements | Domain and routing requirements |
| Database dependencies | Database dependencies |
| Deployment permissions | Deployment permissions |
| Monitoring requirements | Monitoring requirements |

## 4. Application project register

| Application ID | Application purpose | Owning division | Environment | Security classification | Domain |
|----------------|--------------------|-----------------|-------------|------------------------|--------|
| APP-001 | Internal command centre | Division 16 | Production | Internal | app.blacklinedigitalgroup.us.com |
| APP-002 | Client-facing application | Division 17 | Production | Confidential | blacklinedigitalgroup.us.com |
| APP-003 | API application | Division 08 | Production | Internal | api.blacklinedigitalgroup.us.com |
| APP-004 | Documentation | Division 19 | Production | Public | docs.blacklinedigitalgroup.us.com |

## 4. Project organisation principles

- Applications are organised by purpose and owning division.
- Each application has a dedicated Vercel project where justified.
- Applications may share a project when they share deployment, configuration, and operational lifecycle.
- Separate projects are justified when applications have different security classifications, environments, owners, or release cadences.
- Applications must not share production environment configuration unless explicitly authorised.

## 5. What is NOT done in this phase

- No Vercel projects are created.
- No applications are deployed.
- No domains are created or modified.

---
*Project Organisation Standard established for Phase 007*