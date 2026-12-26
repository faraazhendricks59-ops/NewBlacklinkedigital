# BLACKLINE VERCEL HOSTING TOPOLOGY

## 1. Purpose

This document establishes the Vercel application hosting topology for Blackline Digital.

Diagram definition only; no live infrastructure is deployed or modified. Diagrams reflect the proposed architecture rather than unverified deployed infrastructure.

## 2. Source repository to build (Mermaid)

```mermaid
flowchart TB
    subgraph Repo["Source Repository (GitHub)"]
        Code[Source Code]
        Config[Build Configuration]
        Env[Environment Configuration]
    end

    subgraph Build["Vercel Build"]
        Install[Dependency Installation]
        BuildCmd[Build Command Execution]
        Artifact[Build Artifacts]
        Prov[Build Provenance]
    end

    subgraph Preview["Preview Deployment"]
        PreviewEnv[Preview Environment]
        PreviewUrl[Preview URL]
        PrevCheck[Preview Validation]
    end

    subgraph Prod["Production Deployment"]
        ProdEnv[Production Environment]
        ProdUrl[Production URL]
        Rollback[Rollback Capability]
    end

    subgraph Control["Control Plane (Division 02)"]
        Reg[Service Registry]
        Policy[Policy Engine]
        Approval[Approval Gate]
    end

    Repo --> Build
    Build --> Preview
    Preview --> Prod
    Build --> Prov
    Control --> Build
    Control --> Prod
```

## 3. Build to preview deployment

```mermaid
flowchart LR
    subgraph Git["Git Repository"]
        Commit[Commit / Push]
        PR[Pull Request]
    end

    subgraph Vercel["Vercel Build Infrastructure"]
        Build[Build Execution]
        Artifact[Build Artifact]
    end

    subgraph Preview["Preview Environment"]
        Prev[Preview Deployment]
        Url[Preview URL]
    end

    Git --> Build
    Build --> Preview
    Preview --> Url
```

## 4. Preview validation to approval and release promotion

```mermaid
flowchart TD
    subgraph Preview["Preview Environment"]
        Preview[Preview Deployment]
    end

    subgraph Validation["Validation"]
        Tests[Validation Tests]
        Review[Review / Approval]
    end

    subgraph Production["Production Deployment"]
        Prod[Production Release]
        Promote[Promotion Gate]
    end

    Preview --> Validation
    Validation --> Promote
    Promote --> Prod
```

## 5. Cloudflare-to-Vercel request routing

```mermaid
flowchart LR
    subgraph Edge["Cloudflare Edge"]
        WAF[WAF / DDoS / Edge Filtering]
        Route[Edge Routing]
    end

    subgraph Vercel["Vercel Application Hosting"]
        App[Application API]
    end

    subgraph DB["Database Platform (Division 03)"]
        DB[(Transactional Database)]
    end

    Edge --> Route
    Route --> App
    App --> DB
```

## 6. Vercel-to-backend service communication

```mermaid
flowchart LR
    subgraph Vercel["Vercel Application"]
        App[Application Runtime]
    end

    subgraph Control["Control Plane (Division 02)"]
        Reg[Service Registry]
        CP[Configuration & Policy]
    end

    subgraph DB["Database Platform (Division 03)"]
        DB[(Transactional DB)]
    end

    subgraph Q["Queues (Division 06)"]
        Q[Cloudflare Queues]
    end

    App --> Reg
    App --> CP
    App --> DB
    App --> Q
```

## 7. Failed deployment and rollback behaviour

```mermaid
flowchart TD
    subgraph Deploy["Deployment"]
        NewDeploy[New Deployment]
        Fail[Deployment Failed]
    end

    subgraph Rollback["Rollback"]
        PrevVer[Previous Known-Good Version]
        Rollback[Rollback Execution]
        Health[Health Verification]
    end

    NewDeploy --> Fail
    Fail --> PrevVer
    PrevVer --> Rollback
    Rollback --> Health
```

## 8. What is NOT done in this phase

- No Vercel infrastructure is deployed.
- No live deployments are performed.
- No production routing is altered.
- No diagrams reflect live deployed infrastructure.

---
*Vercel Hosting Topology established for Phase 007*