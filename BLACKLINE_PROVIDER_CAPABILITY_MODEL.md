# BLACKLINE PROVIDER CAPABILITY MODEL

## 1. Purpose

This document creates a standard capability model for Blackline Digital's Universal Integration Platform.

Capability model definition only; no capability model is claimed as implemented unless separately verified.

## 2. Capability model

Capabilities must be declared explicitly rather than inferred from a provider's name.

## 3. Capability fields

| Field | Description |
|-------|-------------|
| Capability ID | Unique capability identifier |
| Provider ID | Provider identifier |
| Description | Capability description |
| Required permissions | Required permissions |
| Input schema | Input schema |
| Output schema | Output schema |
| Risk classification | Risk classification |
| Cost classification | Cost classification |
| Approval requirement | Approval requirement |
| Rate-limit requirements | Rate-limit requirements |
| Data classification | Data classification |
| Audit requirements | Audit requirements |
| Timeout and retry policy | Timeout and retry policy |

## 4. Capability examples

| Capability | Description | Required permissions |
|------------|-------------|---------------------|
| Read data | Read data from provider | Read data |
| Write data | Write data to provider | Write data |
| Send messages | Send messages via provider | Send messages |
| Receive events | Receive events from provider | Receive events |
| Upload files | Upload files to provider | Upload files |
| Retrieve files | Retrieve files from provider | Retrieve files |
| Create records | Create records in provider | Create records |
| Update records | Update records in provider | Update records |
| Execute approved operations | Execute approved operations via provider | Execute operations |
| Trigger workflows | Trigger workflows in provider | Trigger workflows |
| Retrieve analytics | Retrieve analytics from provider | Retrieve analytics |
| Perform model inference | Perform model inference via provider | Perform inference |
| Manage deployments | Manage deployments via provider | Manage deployments |
| Access development repositories | Access development repositories via provider | Access repositories |

## 5. Rules

- Every capability must be declared explicitly
- Capabilities are not inferred from a provider's name
- A provider must not automatically receive broad access because one capability is needed
- Each capability has its own required permissions
- Each capability has its own risk classification
- Each capability has its own audit requirements

## 6. What is NOT done in this phase

- No capabilities are registered
- No capability model is deployed

---
*Provider Capability Model established for Phase 008*