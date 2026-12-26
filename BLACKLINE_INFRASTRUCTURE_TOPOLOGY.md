# BLACKLINE INFRASTRUCTURE TOPOLOGY

## 1. Purpose

This document establishes the complete logical infrastructure topology for Blackline Digital.

Diagram definition only; no live infrastructure is deployed or modified. Diagrams reflect the proposed architecture rather than invented deployed infrastructure.

## 2. Public request flow (Mermaid)

```mermaid
flowchart TB
    subgraph Public["Public Internet"]
        User[User / Client Browser]
        APIClient[External API Client]
        Bot[Automated Client / Bot]
    end

    subgraph Edge["Cloudflare Edge"]
        DNS[DNS Resolution]
        WAF[Web Application Firewall]
        DDoS[DDoS Protection]
        RateLimit[Rate Limiting]
        BotControl[Bot & Abuse Controls]
        EdgeRules[Edge Request Filtering]
    end

    subgraph Workers["Cloudflare Workers"]
        WorkerAPI[Edge Request Validation]
        WorkerAdapter[Internal API Adapter]
        WorkerWebhook[Webhook Ingestion]
        WorkerRouter[Request Routing]
    end

    subgraph Vercel["Vercel Application Hosting"]
        App[Application Services]
        Preview[Preview Environments]
        Build[Build Infrastructure]
    end

    subgraph ControlPlane["Control Plane (Division 02)"]
        Registry[Service Registry]
        Config[Configuration Service]
        Auth[Auth & Policy Engine]
    end

    subgraph DB["Database Platform (Division 03)"]
        DB[Authoritative Transactional Database]
    end

    subgraph Queues["Cloudflare Queues / Workflows"]
        Q[Queue / Workflow Processing]
    end

    subgraph Storage["Object Storage (R2)"]
        R2[R2 Buckets]
    end

    subgraph Dev["Isolated Execution (Division 13)"]
        DevEnv[Dev Spaces / Isolated Execution]
    end

    subgraph AI["AI Providers (External)"]
        AIModel[Model Inference]
    end

    subgraph Integrations["External Integrations"]
        Ext[External Service Connections]
    end

    subgraph Observability["Observability (Division 20)"]
        Mon[Monitoring & Telemetry]
    end

    Public --> Edge
    Edge --> Workers
    Workers --> App
    Workers --> ControlPlane
    Workers --> Queues
    Edge --> App
    App --> DB
    App --> Queues
    App --> R2
    App --> DevEnv
    App --> AIModel
    App --> Ext
    App --> Mon
    Edge -.->|TLS/HTTPS| App
    Edge -.->|Rate Limit| Bot
```

## 3. Internal service communication

```mermaid
flowchart LR
    subgraph Edge["Cloudflare Edge"]
        WAF[WAF]
        RateLimit[Rate Limiting]
    end

    subgraph Workers["Cloudflare Workers"]
        EdgeWorker[Edge Worker]
    end

    subgraph API["Vercel Application Hosting"]
        API[Application API]
    end

    subgraph Control["Control Plane (Div 02)"]
        Reg[Service Registry]
        CP[Configuration & Policy]
    end

    subgraph DB["Database (Div 03)"]
        DB[(Transactional DB)]
    end

    subgraph Q["Queues (Div 06)"]
        Q[Cloudflare Queues]
    end

    subgraph Dev["Isolated Execution (Div 13)"]
        DEV[Isolated Execution]
    end

    Edge --> Workers --> API
    API --> Reg
    API --> CP
    API --> DB
    API --> Q
    CP --> Reg
    Q --> DEV
```

## 4. Agent workload execution

```mermaid
flowchart TD
    subgraph Edge["Cloudflare Edge"]
        WF[Edge Worker]
    end

    subgraph Control["Control Plane (Div 02)"]
        AgentReg[Agent Registry]
        Policy[Policy Engine]
        Budget[Budget & Quota]
    end

    subgraph Isolated["Isolated Execution (Div 13)"]
        AgentExec[Isolated Execution Environment]
        Terminal[Persistent Terminal]
    end

    subgraph Q["Queues (Div 06)"]
        Q[Cloudflare Queues]
    end

    subgraph DB["Database (Div 03)"]
        DB[(Transactional DB)]
    end

    Edge --> Control
    Control --> AgentExec
    AgentExec --> Q
    AgentExec --> DB
    Policy --> AgentExec
    Budget --> AgentExec
```

## 5. Asynchronous processing

```mermaid
flowchart LR
    subgraph Edge["Cloudflare Edge"]
        Webhook[Webhook Ingestion]
    end

    subgraph Workers["Cloudflare Workers"]
        Worker[Edge Worker]
    end

    subgraph Q["Cloudflare Queues"]
        Q[Queue]
        DLQ[Dead-Letter Queue]
    end

    subgraph Workers2["Backend Workers"]
        Consumer[Consumer Worker]
    end

    subgraph DB["Database (Div 03)"]
        DB[(Transactional DB)]
    end

    Edge --> Workers --> Q
    Q --> Workers2
    Workers2 --> DB
    Q -.->|Failed after retries| DLQ
```

## 6. Database connectivity

```mermaid
flowchart LR
    subgraph Edge["Cloudflare Edge / Workers"]
        Worker[Edge Worker]
    end

    subgraph Control["Control Plane (Div 02)"]
        CP[Configuration & Policy]
    end

    subgraph API["Application API (Vercel)"]
        API[API Service]
    end

    subgraph Data["Data Access Layer (Div 03)"]
        DAL[Typed Data Access Layer]
    end

    subgraph DB["Database Platform (Div 03)"]
        DB[(Authoritative Transactional DB)]
    end

    Edge --> API
    API --> DAL
    DAL --> DB
    API --> CP
    CP -.->|Configuration| API
```

## 7. Environment separation

```mermaid
flowchart TB
    subgraph Prod["Production"]
        ProdApp[Production Application]
        ProdDB[Production Database]
        ProdQ[Production Queues]
    end

    subgraph Staging["Staging"]
        StagingApp[Staging Application]
        StagingDB[Staging Database]
        StagingQ[Staging Queues]
    end

    subgraph Dev["Development / Testing"]
        DevApp[Dev Application]
        DevDB[Dev Database]
        DevQ[Dev Queues]
    end

    subgraph Agent["Isolated Agent Execution"]
        AgentEnv[Isolated Agent Execution Environment]
    end

    Prod -.->|No direct access| Dev
    Staging -.->|No production credentials| Dev
    Agent -.->|Isolated| Prod
    Agent -.->|Isolated| Staging
```

## 8. Failure and recovery boundaries

```mermaid
flowchart TD
    subgraph Edge["Cloudflare Edge"]
        WAF[WAF]
        RateLimit[Rate Limiting]
    end

    subgraph Origin["Origin Services"]
        App[Application API]
        DB[(Database)]
    end

    subgraph Recovery["Recovery"]
        Rollback[Deployment Rollback]
        Restore[Backup Restore]
        Failover[Edge Failover]
    end

    Edge --> App
    App --> DB
    Failover -.->|DNS failover| Edge
    Rollback -.->|Previous version| App
    Restore -.->|Point-in-time| DB
    App -.->|Failure detected| Recovery
```

## 9. What is NOT done in this phase

- No diagrams reflect live deployed infrastructure.
- No production infrastructure is changed.
- No live Cloudflare resources are claimed.

---
*Infrastructure Topology established for Phase 006*