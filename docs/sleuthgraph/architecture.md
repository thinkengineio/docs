---
sidebar_position: 2
title: System and Component Architecture
description: SleuthGraph high-level design, low-level components, and case data model
---

# System and component architecture

> **Engineering documentation.** Parts of the underlying work were released as open source or transitioned into separate development initiatives. As a result, the independent platforms and software offerings have been discontinued. This documentation remains as a record of their engineering architecture and design. No hosted SaaS, managed security agents, EDR/XDR service, sensor distribution, public downloads, or public software offering remains available. The implementation of the independent projects is retained privately.

This page describes the implemented application at logical-system and component granularity. The retired hosted topology, concrete environment addresses, account identifiers, secrets, source distribution links, and deployment instructions are intentionally omitted.

## High-level design

### 1. System context (C4 Level 1)

<p className="architecture-caption"><a href="/img/sleuthgraph/system-context.svg" target="_blank" rel="noopener noreferrer">Open full-size system context (SVG)</a>. On narrow screens, scroll the diagram horizontally.</p>

<div className="architecture-diagram sg-diagram" tabIndex={0} role="region" aria-label="Scrollable system context diagram">
  <img src="/img/sleuthgraph/system-context.svg" alt="C4 system context: an investigator works with SleuthGraph, which optionally uses an identity provider and queries authorized data providers." />
</div>

The outer boundary defines the workbench in relation to its user and independent systems. The data-provider boundary carries source observations; no provider response establishes an identity or conclusion by itself.

### 2. Runtime architecture (C4 Level 2)

<p className="architecture-caption"><a href="/img/sleuthgraph/system-architecture.svg" target="_blank" rel="noopener noreferrer">Open full-size diagram (SVG)</a>. On narrow screens, scroll the diagram horizontally.</p>

<div className="architecture-diagram sg-diagram" tabIndex={0} role="region" aria-label="Scrollable architecture diagram">
  <img src="/img/sleuthgraph/system-architecture.svg" alt="High-level SleuthGraph system architecture showing investigator use of a browser frontend and application API, a worker and external data adapters, and relational, graph, object and queue storage." />
</div>

The investigator uses a browser-based workspace. The frontend renders cases, entities, relationships, evidence, and plugin runs. A separate application API authenticates requests, enforces the relevant case scope, manages persisted records, and dispatches enrichment. A background worker handles queued adapter execution using the same runner abstraction. Adapters connect to supported external sources; external responses are treated as inputs, not as authoritative conclusions.

### Runtime components

| Component | Technology | Primary responsibility |
|---|---|---|
| Browser workspace | Next.js, Mantine, Cytoscape.js | Case forms, entity and evidence tables, relationship editing and graph visualization |
| Application API | FastAPI, Python, SQLAlchemy | Authentication, validation, case-scoped API operations, execution dispatch, graph/evidence queries |
| Adapter runner and registry | Python adapter interfaces | Input-type validation, authorized provider calls, normalization, proposal resolution, evidence capture and run auditing |
| Background worker | arq | Out-of-band execution of adapters marked for asynchronous processing |
| Relational store | PostgreSQL | Cases, entities, relationships, evidence metadata, users, sessions, credentials, and run state |
| Graph projection | Apache AGE extension within PostgreSQL | Mirrors typed relational vertices and edges for graph-oriented representation |
| Evidence object storage | S3-compatible storage such as MinIO | Content-addressed evidence payloads, reads and temporary authorized download links |
| Dispatch queue | Redis | Background job queue used by the worker |

The graph projection is not the only data store. The relational records are the source of truth; vertex/edge changes are mirrored to AGE in the same database transaction. The current visual graph view reads a case-scoped snapshot from relational records and converts it into browser graph data; it is not a general-purpose arbitrary Cypher interface.

## Low-level design (C4 Level 3)

<p className="architecture-caption"><a href="/img/sleuthgraph/component-architecture.svg" target="_blank" rel="noopener noreferrer">Open full-size diagram (SVG)</a>. On narrow screens, scroll the diagram horizontally.</p>

<div className="architecture-diagram sg-diagram" tabIndex={0} role="region" aria-label="Scrollable architecture diagram">
  <img src="/img/sleuthgraph/component-architecture.svg" alt="Low-level SleuthGraph design showing API routing and authentication, case graph services, plugin dispatch and execution, the relational repositories, graph projection, and evidence storage adapter." />
</div>

| Subsystem | Inputs | Output and state |
|---|---|---|
| Session and identity | Password sign-in or optional OIDC flow | Application session tied to an authenticated user |
| Case service | Case name and tags, status updates | Case record owned by user; list/read/update/soft-delete |
| Entity service | Typed label, attributes, confidence | Case-scoped entity plus corresponding graph vertex |
| Relationship service | Two entities from the same case, relation type, provenance | Directional edge plus graph projection; existing matching relationship reused by adapter flow |
| Graph service | Authenticated case selection | Bounded snapshot of live nodes and edges; marks truncation when relevant |
| Plugin dispatcher | Selected case, seed entity, adapter | Run audit record and direct result or queue handoff |
| Plugin runner | Adapter input, source response, optional caller-specific credentials | Entity/relationship/evidence proposals resolved and stored; run outcome |
| Evidence repository | Source metadata and binary payload | Append-only evidence record, content digest and object reference |
| Evidence read/export | Authorized case request | Metadata, temporary blob retrieval link, integrity comparison or CSV/JSON ledger |

For adapter runs, entity proposals are resolved before relationships, because relationships may reference other proposals. The runner persists the case-scoped batch in a database transaction and records the execution outcome. External blob writes are a separate storage operation, not part of a distributed transaction; a database failure after a successful upload can leave an unreferenced blob.

## Case-centered data model (logical ERD)

<p className="architecture-caption"><a href="/img/sleuthgraph/case-data-model.svg" target="_blank" rel="noopener noreferrer">Open full-size diagram (SVG)</a>. On narrow screens, scroll the diagram horizontally.</p>

<div className="architecture-diagram sg-diagram" tabIndex={0} role="region" aria-label="Scrollable architecture diagram">
  <img src="/img/sleuthgraph/case-data-model.svg" alt="Conceptual SleuthGraph entity-relationship model, including case ownership, case-scoped entity and relationship endpoints, run records, credentials, and evidence records with separate payload bytes." />
</div>

| Record | Important logical fields | Association |
|---|---|---|
| User | Identity and active status | Owns cases, may have sessions and adapter credentials |
| Case | Name, tags, active/archived state, timestamps | Top-level investigation scope linked to an owner |
| Entity | Type, label, attributes, confidence, creator | Exactly one case; represented as a graph vertex |
| Relationship | Source entity, destination entity, relation type, confidence, attributes, source adapter | Both endpoints in the same case; represented as a directed graph edge |
| Plugin run | Case, input entity, adapter identity/version, status and created-record counts | Observability and audit state for an enrichment |
| Evidence | Case, optional entity, source, query, timestamp, response digest, size, media type and reproducibility metadata | An evidence ledger row points at stored payload bytes |
| Credential | User, adapter, encrypted key metadata | User-scoped and used by an adapter when necessary |

### Supported graph semantics

- Entity types: person, organization, domain, IP address, email, phone, URL, and cryptocurrency address.
- Relationship types include ownership, employment, registration, hosting, resolution, association, communication, mention, and subdomain relations.
- Labels and relationship types provide structured observations, not confirmed real-world identity. Confidence is a stored value supplied by the application or adapter; it is not a calibrated probability or independent validation.
- The case is the working authorization scope. Current reviewed implementation does not provide a separate first-class Lead entity, project-wide cross-case identity resolution, or automatic promotion of an external signal into a case.

## Implementation scope

This is a sanitized architecture of the reviewed implementation, not a deployment topology. See [investigation and data flow](/sleuthgraph/data-flow) for the operational sequence and [security and evidence controls](/sleuthgraph/controls) for the trust boundaries and limitations.
