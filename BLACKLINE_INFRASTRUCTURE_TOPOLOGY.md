# BLACKLINE INFRASTRUCTURE TOPOLOGY

## 1. Purpose

This document establishes the logical infrastructure topology for Blackline Digital's Universal Integration Platform.

Diagram definition only; no live infrastructure is deployed or modified.

## 2. Internal service to integration platform (Mermaid)

```mermaid
flowchart TD
    subgraph Internal["Internal Services (Division 07, 10-18)"]
        App1[Application Service A]
        App2[Application Service B]
        Agent[AI Agent]
    end

    subgraph Platform["Integration Platform (Division 08)"]
        Registry[Provider Registry]
        Gateway[API Gateway / Integration Gateway]
        Adapter[Provider Adapters]
        Webhook[Webhook Ingestion]
        EventBus[Event Normalisation]
    end

    subgraph Providers["External Providers"]
        Prov1[Provider A]
        Prov2[Provider B]
        AI[AI Provider]
    end

    App1 --> Gateway
    App2 --> Gateway
    Agent --> Gateway
    Gateway --> Registry
    Registry --> Adapter
    Adapter --> Prov1
    Adapter --> Prov2
    Adapter --> AI
    Webhook --> EventBus
```

## 3. Internal service to external provider communication

```mermaid
flowchart LR
    subgraph Blackline["Blackline Platform"]
        Service[Internal Service]
        GW[API Gateway]
        Adapter[Provider Adapter]
        Audit[Audit & Audit Logging]
    end

    subgraph Provider["External Provider"]
        API[Provider API]
        Webhook[Webhook Endpoint]
    end

    Service --> GW
    GW --> Adapter
    Adapter --> API
    Adapter --> Webhook
    GW --> Audit
    Adapter --> Audit
```

## 4. Webhook ingestion flow

```mermaid
flowchart TD
    subgraph Provider["External Provider"]
        Event[Provider Event]
    end

    subgraph Platform["Integration Platform"]
        Endpoint[Webhook Endpoint]
        Verify[Signature Verification]
        Normalise[Event Normalisation]
        Dispatch[Asynchronous Dispatch]
    end

    subgraph Consumer["Internal Consumer"]
        Service[Consumer Service]
    end

    Event --> Endpoint
    Endpoint --> Verify
    Verify --> Normalise
    Normalise --> Dispatch
    Dispatch --> Service
```

## 5. What is NOT done in this phase

- No infrastructure is deployed
- No live connections are established
- No diagrams reflect live deployed infrastructure

---
*Infrastructure Topology established for Phase 008*