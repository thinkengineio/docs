---
title: Historical fleet ingestion architecture
description: Organization-scoped evidence handling and aggregation.
---

# Historical fleet ingestion architecture

> **Engineering documentation.** Parts of the underlying work were released as open source or transitioned into separate development initiatives. As a result, the independent platforms and software offerings have been discontinued. This documentation remains as a record of their engineering architecture and design. No hosted SaaS, managed security agents, EDR/XDR service, sensor distribution, public downloads, or public software offering remains available. The implementation of the independent projects is retained privately.

## High-level design

The former fleet service was responsible for receiving host snapshots and typed events, maintaining agent presence/current state, and routing security findings to analytics and workflow processing. Local Sentinel collection is independent of this service.

<p className="architecture-caption"><a href="/img/architecture/te-fleet-ingestion.svg" target="_blank" rel="noopener noreferrer">Open full-size diagram (SVG)</a>. On narrow screens, scroll the diagram horizontally.</p>

<div className="architecture-diagram" tabIndex={0} role="region" aria-label="Scrollable architecture diagram">
  <img src="/img/architecture/te-fleet-ingestion.svg" alt="Historical fleet event ingestion, current state, archive and finding paths" />
</div>


## Low-level flow

This sequence separates receipt from independently processed archive work. It does not claim atomic or exactly-once delivery across different storage and workflow operations.

<p className="architecture-caption"><a href="/img/architecture/te-fleet-sequence.svg" target="_blank" rel="noopener noreferrer">Open full-size diagram (SVG)</a>. On narrow screens, scroll the diagram horizontally.</p>

<div className="architecture-diagram" tabIndex={0} role="region" aria-label="Scrollable architecture diagram">
  <img src="/img/architecture/te-fleet-sequence.svg" alt="Sequence of historical ingestion, current-state and buffer operations, recent writes, finding path and asynchronous archive window" />
</div>


1. A configured agent serialized host context and batched module events before forwarding to the historical ingestion boundary.
2. The receiving service resolved organization and agent context, maintained last-seen state, and updated its current telemetry view. Incoming observations had host/agent, module, timestamp and data fields.
3. Event handling updated hot state in Redis, buffered events, and wrote selected recent evidence to PostgreSQL. These stores served different purposes, rather than a single authoritative transaction for every event.
4. Selected authentication, file-integrity, threat, vulnerability, container and network observations entered security finding logic. Repeated findings were deduplicated using host/category context and updated occurrence count and first/last-seen data. New findings could trigger workflows and configured notifications.
5. A periodic flusher grouped buffered telemetry by module and time, encrypted archive material under organization context, and historically wrote Parquet objects to cloud storage. Search logic could decrypt and filter relevant archived records in memory.
6. Hardening, vulnerability and threat handling could also generate typed compliance or incident records where supported. These were not equivalent to every incoming event.

## Storage and reliability semantics

| Layer | Intended role |
| --- | --- |
| Local agent store | Host-side evidence independent of fleet availability |
| Hot state and buffer | Latest snapshots/presence and pending event batches |
| Recent database | Structured recent evidence and workflow context |
| Historical object archive | Encrypted grouped telemetry for later queries |
| Finding records | Deduplicated security observations and analyst workflow state |

The design contains best-effort operations and asynchronous buffering; the source does not establish end-to-end exactly-once delivery. A current snapshot, a recent record and an archival record may have different freshness. The retired hosted ingestion, archive and search services are not currently available, and this documentation does not claim historical telemetry was retained or migrated.
