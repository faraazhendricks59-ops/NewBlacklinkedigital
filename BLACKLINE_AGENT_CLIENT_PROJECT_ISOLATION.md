# BLACKLINE AGENT CLIENT AND PROJECT ISOLATION

## 1. Purpose

This document defines client and project isolation for Blackline Digital's Agent Operating System.

Specification definition only; no isolation enforcement is claimed as implemented unless separately verified.

## 2. Client Assignment Rules

| Rule | Description |
|------|-------------|
| Explicit client scoping | Client work must be associated with explicit client and project boundaries |
| Authorised client resources | Agents working on a client assignment must only access client data, documents, deliverables, and project resources explicitly authorised for that assignment |
| Backend enforcement | Client work must not grant access to internal command centres, employee records, private agent conversations, company secrets, source code, infrastructure controls, internal financial records, internal agent conversations, or private company documentation |
| No automatic internal agent identity | No client request may automatically create an unrestricted internal agent identity or administrative workflow |
| Explicit assignment scope | Client work requires explicit assignment scope and permitted deliverable boundaries |

## 3. What is NOT done in this phase

- No client isolation system is deployed
- No client project isolation is configured

---
*Agent Client and Project Isolation established for Phase 009*