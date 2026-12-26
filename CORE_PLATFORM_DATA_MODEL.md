# CORE PLATFORM DATA MODEL

## 1. Purpose

This document defines the logical data model for Blackline Digital's Core Platform.

Data model definition only; no database schema or migration is claimed as implemented. Coordination with Division 03 (Database and Data Architecture) is required before implementing database-specific schemas or migrations.

## 2. Platform entities

| Entity | Purpose | Identifier | Ownership | Classification |
|--------|---------|------------|-----------|----------------|
| PlatformService | A registered platform service | serviceId | Division 02 | Internal |
| ServiceVersion | A version of a service | versionId | Division 02 | Internal |
| ServiceRegistration | A service's registration record | registrationId | Division 02 | Internal |
| ServiceCapability | A capability registered by a service | capabilityId | Division 02 | Internal |
| ServiceDependency | A dependency between services | dependencyId | Division 02 | Internal |
| ServiceHealthObservation | A health check result | observationId | Division 02 | Internal |
| PlatformConfiguration | A configuration item | configKey | Division 02 | Internal/Confidential |
| ConfigurationVersion | A version of configuration | configVersionId | Division 02 | Internal |
| FeatureDefinition | A feature definition | featureId | Division 02 | Internal |
| CapabilityState | Activation state of a capability | stateId | Division 02 | Internal |
| PlatformEvent | An event definition | eventId | Division 02 | Internal/Confidential |
| EventSubscription | A subscription to events | subscriptionId | Division 02 | Internal |
| WorkflowDefinition | A workflow definition | workflowId | Division 02 | Internal |
| WorkflowExecution | A workflow execution | executionId | Division 02 | Internal |
| WorkflowStep | A workflow step | stepId | Division 02 | Internal |
| EnvironmentDefinition | An environment definition | environmentId | Division 02 | Internal |
| EmergencyControlRecord | An emergency control action | controlId | Division 02 | Confidential |

## 3. Entity fields (selected)

### PlatformService
- serviceId (UUID, PK)
- serviceName
- serviceType
- owningDivision (references division)
- version
- environment
- serviceIdentity
- operationalStatus
- registrationTimestamp
- lastHeartbeat
- metadataVersion

### ServiceCapability
- capabilityId (UUID, PK)
- serviceId (FK to PlatformService)
- capabilityName
- activationState
- environment
- activationHistory

### PlatformConfiguration
- configKey (PK)
- value
- category
- environment
- classification
- version
- changeHistory
- activationTimestamp

### EmergencyControlRecord
- controlId (UUID, PK)
- initiatingIdentity
- target
- reason
- scope
- timestamp
- result
- recoveryRequirements
- classification: Confidential

## 4. Data ownership

The Core Platform owns platform-level coordination data only. It must not duplicate authoritative identity, user, client, or financial records owned by other divisions. It uses references (foreign keys by logical identifier) and defined contracts when another division owns the data.

## 5. Data classification and retention

- Most platform data is Internal.
- Emergency control records and some configuration are Confidential.
- Retention is defined per classification (see Division 03 data retention policies).
- Access is restricted by classification and role.

## 6. Relationships

- ServiceRegistration → PlatformService (one registration per service version)
- ServiceCapability → PlatformService (a service registers capabilities)
- ServiceDependency → PlatformService (a service depends on services)
- ServiceHealthObservation → PlatformService (health belongs to a service)
- PlatformConfiguration → ConfigurationVersion (configuration is versioned)
- CapabilityState → FeatureDefinition (a capability state implements a feature)
- EventSubscription → PlatformEvent (a subscription targets an event)
- WorkflowExecution → WorkflowDefinition (an execution implements a definition)
- WorkflowStep → WorkflowExecution (steps belong to an execution)
- EmergencyControlRecord → PlatformService (a control targets a service)

---
*Core Platform Data Model established for Phase 002*