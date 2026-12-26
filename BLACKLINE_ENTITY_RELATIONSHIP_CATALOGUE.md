# BLACKLINE ENTITY RELATIONSHIP CATALOGUE

## 1. Purpose

This document catalogues the canonical entities, their attributes, relationships, and integrity constraints for Blackline Digital's data architecture.

Entity catalogue definition only; no database schema is claimed as implemented.

## 2. Entity conventions

All entities follow BLACKLINE_CANONICAL_DATA_MODEL.md:
- UUID primary keys (`<entity>_id`).
- `created_at`, `updated_at` timestamps.
- `version` for optimistic locking.
- `deleted_at` for soft deletion.
- `owning_division` for ownership.
- Classification per data classification standard.

## 3. Core platform entities (Division 02)

| Entity | Key attributes | Relationships |
|--------|---------------|---------------|
| PlatformService | serviceId, serviceName, serviceType, owningDivision, version, environment, serviceIdentity, lifecycleState | Owns ServiceCapability, ServiceDependency, ServiceHealthObservation |
| ServiceCapability | capabilityId, serviceId, capabilityName, activationState, environment | Belongs to PlatformService |
| ServiceDependency | dependencyId, serviceId, dependsOnServiceId | References PlatformService (both sides) |
| ServiceHealthObservation | observationId, serviceId, status, timestamp | Belongs to PlatformService |
| PlatformConfiguration | configKey, value, category, environment, classification, version | — |
| FeatureDefinition | featureId, featureName, description, version | Has CapabilityState |
| CapabilityState | stateId, featureId, environment, scope, active | Belongs to FeatureDefinition |
| PlatformEvent | eventId, eventName, schemaVersion, producerIdentity, timestamp, environment, payload | Published by services |
| EventSubscription | subscriptionId, eventName, consumerIdentity, environment | Subscribes to PlatformEvent |
| WorkflowDefinition | workflowId, workflowName, version, environment | Has WorkflowExecution |
| WorkflowExecution | executionId, workflowId, state, startedAt, completedAt | Has WorkflowStep |
| WorkflowStep | stepId, executionId, stepName, state | Belongs to WorkflowExecution |
| EnvironmentDefinition | environmentId, name, dataClassification | — |
| EmergencyControlRecord | controlId, initiatingIdentity, target, reason, scope, timestamp, result | Classification: Confidential |

## 4. Organisation entities (Division 01 / 16)

| Entity | Key attributes | Relationships |
|--------|---------------|---------------|
| Organisation | organisationId, name, legalName, country, established | Owns Department, Team, Policy |
| Department | departmentId, organisationId, name, parentDepartmentId | Hierarchical (self-referencing) |
| Team | teamId, departmentId, name | Belongs to Department |
| Policy | policyId, organisationId, title, content, version | Classification: Confidential |

## 5. Workforce entities (Division 04)

| Entity | Key attributes | Relationships |
|--------|---------------|---------------|
| Worker | workerId, organisationId, email, status, departmentId, roleId, supervisorId | Belongs to Department, Role; references Supervisor (Worker) |
| WorkerProfile | profileId, workerId, ... | Belongs to Worker |
| Role | roleId, name, permissions | — |
| WorkerAssignment | assignmentId, workerId, projectId, taskId | References Worker, Project, Task |

## 6. AI workforce entities (Division 10)

| Entity | Key attributes | Relationships |
|--------|---------------|---------------|
| Agent | agentId, name, type, status, lifecycleState, budgetId | References Worker-like identity (separate from human) |
| AgentCapability | capabilityId, agentId, capabilityName | Belongs to Agent |
| AgentExecution | executionId, agentId, taskId, status, startedAt | References Agent, Task |
| AgentBudget | budgetId, agentId, limit, consumed | Belongs to Agent |

## 7. Client entities (Division 17)

| Entity | Key attributes | Relationships |
|--------|---------------|---------------|
| Client | clientId, organisationId, name, externalIdentityReference | Classification: Confidential |
| ClientContact | contactId, clientId, name, email, role | Belongs to Client |
| Enquiry | enquiryId, clientId, status, createdAt | Belongs to Client |
| Opportunity | opportunityId, clientId, value, status | Belongs to Client |
| Agreement | agreementId, clientId, projectId, terms | References Client, Project |

## 8. Project entities (Division 17)

| Entity | Key attributes | Relationships |
|--------|---------------|---------------|
| Project | projectId, clientId, name, status, typeId | References Client, ProjectType |
| ProjectType | typeId, name | — |
| Milestone | milestoneId, projectId, name, dueDate | Belongs to Project |
| Task | taskId, projectId, milestoneId, assigneeId, status | References Project, Milestone, Worker |
| Deliverable | deliverableId, taskId, name, status | Belongs to Task |
| Approval | approvalId, deliverableId, approverId, status | References Deliverable, Worker |

## 9. Commercial and financial entities (Division 18)

| Entity | Key attributes | Relationships |
|--------|---------------|---------------|
| ServiceCatalogue | catalogueId, name, description, price | — |
| Package | packageId, catalogueId, name, price | Belongs to ServiceCatalogue |
| Quote | quoteId, clientId, packageId, amount, status | References Client, Package |
| Order | orderId, clientId, quoteId, status | References Client, Quote |
| Invoice | invoiceId, orderId, amount, status, dueDate | References Order |
| PaymentRecord | paymentId, invoiceId, amount, status | References Invoice (payment disabled until authorised) |
| Refund | refundId, paymentId, amount, reason | References PaymentRecord |
| Expense | expenseId, category, amount, date | — |
| RevenueRecord | revenueId, source, amount, period | — |
| Budget | budgetId, divisionId, amount, period | References Division |

## 10. Knowledge entities (Division 19)

| Entity | Key attributes | Relationships |
|--------|---------------|---------------|
| KnowledgeDocument | documentId, title, content, source, version, classification | — |
| KnowledgeEntity | entityId, name, type, properties | — |
| KnowledgeRelationship | relationshipId, sourceEntityId, targetEntityId, type | References KnowledgeEntity (both sides) |
| ResearchRecord | recordId, title, findings, source | — |
| EvidenceReference | referenceId, source, confidence, verificationStatus | — |

## 11. Integrity constraints

| Constraint | Enforcement |
|------------|-------------|
| UUID primary keys | Database-level PRIMARY KEY |
| Foreign keys | Database-level FOREIGN KEY with ON DELETE RESTRICT (prevents orphaned records) |
| Unique constraints | Database-level UNIQUE where business uniqueness applies |
| Soft deletion | `deleted_at` NULL by default; excluded from standard queries |
| Versioning | `version` incremented on update; optimistic locking |
| Classification | Column-level classification metadata; access enforced at service layer |

## 12. Deletion behaviour

- Cascading deletion is avoided for financial, security, audit, or legally significant history.
- Soft deletion is the default for authoritative business records.
- Permanent deletion requires explicit, authorised operation and retention policy approval.
- Historical records are preserved (see BLACKLINE_DATA_VERSIONING_AND_HISTORY.md).

## 13. What is NOT done in this phase

- No database tables are created.
- No provider-specific syntax is assumed.
- No data is migrated or loaded.

---
*Entity Relationship Catalogue established for Phase 003*