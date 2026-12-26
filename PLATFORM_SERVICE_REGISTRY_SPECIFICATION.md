# PLATFORM SERVICE REGISTRY SPECIFICATION

## 1. Purpose

This specification defines the service registry foundation for Blackline Digital's Core Platform. Every participating backend service must be able to register its identity and relevant metadata so that other services can discover and communicate with approved dependencies.

Specification and contract foundation only; no runtime service is claimed as implemented.

## 2. Service record

A service record contains the following fields:

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| serviceId | string (UUID) | Yes | Unique service identifier |
| serviceName | string | Yes | Human-readable service name |
| serviceType | string | Yes | Type of service (api, worker, scheduler, etc.) |
| description | string | No | Service description |
| owningDivision | string (01-22) | Yes | Division that owns the service |
| responsibleModule | string | Yes | Module responsible for the service |
| version | string | Yes | Service version |
| environment | string | Yes | Deployment environment |
| serviceIdentity | string | Yes | Verifiable service identity |
| supportedInterfaces | array[string] | Yes | Interfaces the service supports |
| registeredCapabilities | array[string] | No | Capabilities the service registers |
| dependencies | array[string] | No | Service IDs this service depends on |
| healthCheckReference | string | No | Reference to health-check endpoint |
| operationalStatus | string | Yes | Lifecycle state |
| registrationTimestamp | string (ISO 8601) | Yes | When registered |
| lastHeartbeat | string (ISO 8601) | No | Last heartbeat timestamp |
| metadataVersion | integer | Yes | Metadata schema version |
| lifecycleState | string | Yes | Current lifecycle state |

## 3. Service lifecycle states

| State | Description |
|-------|-------------|
| Registered | Service has registered but not yet verified |
| Pending verification | Service awaiting identity/trust verification |
| Active | Service is active and discoverable |
| Degraded | Service is operating with reduced capability |
| Unavailable | Service is temporarily unavailable |
| Suspended | Service has been suspended (administrative) |
| Deprecated | Service is deprecated; new dependencies should not use it |
| Retired | Service is retired; should not be discovered |

## 4. Operations

| Operation | Description | Authorisation |
|-----------|-------------|---------------|
| Register | Register a new service | Authenticated service identity |
| Update | Update service metadata | Authenticated service identity (owner) |
| Heartbeat | Report service liveness | Authenticated service identity |
| Suspend | Suspend a service | Authorised operator |
| Retire | Retire a service | Authorised operator |
| Discover | Look up a service | Authorised service |

## 5. Validation rules

- A service must not be able to impersonate another registered service (serviceId and serviceIdentity must match an authenticated principal).
- Duplicate service identities are rejected.
- Invalid service metadata is rejected with a descriptive error.
- Service registration requires elevated privileges enforced server-side.
- Anonymous or external-client service registration is prohibited.

## 6. JSON Schema

See `schemas/service-registry.schema.json`.

## 7. Relationship to discovery

Service registration is the write side; service discovery is the read side. A service must be registered (and verified) before it can be discovered by other authorised services.

---
*Platform Service Registry Specification established for Phase 002*