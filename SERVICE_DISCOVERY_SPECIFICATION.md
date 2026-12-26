# SERVICE DISCOVERY SPECIFICATION

## 1. Purpose

This specification defines the service discovery architecture and implementation foundation for Blackline Digital's Core Platform. Services must be able to identify approved internal dependencies without hardcoding arbitrary infrastructure addresses throughout the codebase.

Specification and contract foundation only; no runtime discovery service is claimed as implemented.

## 2. Discovery capabilities

- Lookup by service identity
- Lookup by service name where unambiguous
- Environment-aware discovery
- Version compatibility
- Capability-based discovery
- Service lifecycle checks
- Dependency validation
- Health-aware routing information where supported
- Controlled discovery permissions

## 3. Behaviour on edge cases

| Condition | Behaviour |
|-----------|-----------|
| Service is unknown | Return "not found" error; do not guess |
| Service is unavailable | Return service with unavailable status; caller decides |
| Multiple incompatible versions | Return all matching versions with version info; caller selects |
| Service has been suspended | Return service with suspended status; discovery does not auto-reactivate |
| Dependency is unhealthy | Return health status alongside discovery result |
| Service has been retired | Return service with retired status; warn callers |
| Discovery information is stale | Return last-known heartbeat timestamp; caller evaluates freshness |

## 4. Discovery result

A discovery result contains:
- serviceId, serviceName, serviceType
- version, environment
- operationalStatus, lifecycleState
- supportedInterfaces
- healthCheckReference
- lastHeartbeat
- metadataVersion

## 5. Security

- Service discovery must reveal only the metadata required by the requesting authorised service.
- Secret credentials must never be returned as part of discovery results.
- Discovery permissions are controlled; not every principal may discover every service.

## 6. Relationship to registry

Discovery reads from the service registry. A service must be registered and in an Active (or otherwise discoverable) lifecycle state before it is returned by discovery.

---
*Service Discovery Specification established for Phase 002*