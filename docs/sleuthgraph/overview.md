---
sidebar_position: 1
title: SleuthGraph — Engineering Overview
description: Case-centered investigation architecture and public technical documentation
---

# SleuthGraph

SleuthGraph is a case-centered OSINT investigation workbench. It combines typed entity and relationship records, external-data adapters, and a reproducible evidence trail with an interactive graph. Its purpose is to help an investigator organize source observations and examine relationships; the system does not, by itself, establish identity, responsibility, or certainty.

:::note Project status
Parts of the underlying work were released as open source or transitioned into separate development initiatives. As a result, the independent platforms and software offerings have been discontinued. This documentation remains as a record of their engineering architecture and design.

No hosted SaaS, managed security agents, EDR/XDR service, sensor distribution, public downloads, or public software offering remains available. The implementation of the independent projects is retained privately.
:::

## Key design areas

| Area | What the implementation supports |
|---|---|
| Case workspace | Investigator-owned cases with active and archived states, tags, and soft deletion |
| Entity graph | Typed entities, directional relationships, attributes and confidence; interactive case graph visualization |
| Enrichment | Registered adapters that create typed entity, relationship and evidence proposals from external data |
| Aggregation | Case-scoped matching of entity and relationship proposals; source and provenance preservation |
| Evidence | Append-only evidence metadata, SHA-256 content digest, content-addressed object storage, verification, and ledger export |
| Processing | Synchronous adapter execution and queued background work, with recorded status and result counts |
| Security | Authentication, case-ownership checks, per-user adapter credential storage and authorized evidence retrieval |

## Documentation map

- [High- and low-level architecture](/sleuthgraph/architecture): system boundaries, runtime components, storage, and the case data model.
- [Investigation and data flow](/sleuthgraph/data-flow): ingestion, normalization, aggregation, case workflow and lead handling.
- [Security and evidence controls](/sleuthgraph/controls): design controls, trust boundaries, evidence integrity, and operational limitations.

## Quick Start

Public access now consists of this engineering documentation. This guide describes how the application is structured and how a case moves through the system; it does not provide an active service URL, account signup, executable download, or access to private source repositories.

If you are reviewing the project as a system design, start with the architecture diagram, follow the data flow from a case seed to an enrichment result, and then review the evidence and authorization controls. No installation is required to read those documents.

## Publication and licensing history

The earlier SleuthGraph public source release was distributed under the Apache License 2.0. Current source access is restricted; this change does not revoke rights previously granted under that license. The public documentation describes the design rather than redistributing source or deployment files.

See the [Apache License 2.0](https://www.apache.org/licenses/LICENSE-2.0) for the original license terms.

## Scope and limitations

This is engineering documentation derived from reviewed source components, not proof of a currently running hosted service or an independent security certification. Features described as proposed are not shipped claims. External data availability, credentials, and policy restrictions may vary.
