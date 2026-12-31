---
title: Sentinel runtime architecture
description: Host agent lifecycle, local evidence, and boundaries.
---

# Sentinel runtime architecture

> **Engineering documentation.** Parts of the underlying work were released as open source or transitioned into separate development initiatives. As a result, the independent platforms and software offerings have been discontinued. This documentation remains as a record of their engineering architecture and design. No hosted SaaS, managed security agents, EDR/XDR service, sensor distribution, public downloads, or public software offering remains available. The implementation of the independent projects is retained privately.

## High-level architecture

Sentinel is a host-resident modular security agent. It gathers host health and security-relevant observations from supported OS interfaces and exposes structured results. The local runtime is distinct from the retired fleet backend.

<p className="architecture-caption"><a href="/img/architecture/te-sentinel-runtime.svg" target="_blank" rel="noopener noreferrer">Open full-size diagram (SVG)</a>. On narrow screens, scroll the diagram horizontally.</p>

<div className="architecture-diagram" tabIndex={0} role="region" aria-label="Scrollable architecture diagram">
  <img src="/img/architecture/te-sentinel-runtime.svg" alt="Sentinel host runtime and local evidence flows" />
</div>


## Low-level component design

| Component | Responsibility |
| --- | --- |
| OS adapters | Obtain platform-supported host, process and network state |
| Module lifecycle | Initialize collectors; collect snapshots; watch supported event sources; expose module capabilities |
| Agent runtime | Coordinate module collection and event processing |
| In-process event bus | Pass typed module events between collectors and consumers |
| Local store | Persist selected metrics, file integrity baselines and events, and synthetic-test runs in SQLite |
| Telemetry serializer | Assemble host context, typed event collections and snapshots |
| Local operator interface | Expose local results and authorized host actions |

## Data flow

The sequence distinguishes synchronous snapshots from watcher-produced events. It illustrates logical processing rather than asserting that every event is persisted or sent.

<p className="architecture-caption"><a href="/img/architecture/te-sentinel-lifecycle.svg" target="_blank" rel="noopener noreferrer">Open full-size diagram (SVG)</a>. On narrow screens, scroll the diagram horizontally.</p>

<div className="architecture-diagram" tabIndex={0} role="region" aria-label="Scrollable architecture diagram">
  <img src="/img/architecture/te-sentinel-lifecycle.svg" alt="Sequence diagram of Sentinel module initialization, snapshot collection, watcher events, local evidence and serializer" />
</div>


1. Platform adapters detect the runtime context and read available host APIs. Capability and support vary according to OS and module.
2. Snapshot collectors evaluate current state; watcher-based modules observe supported event sources.
3. Module results become typed records. Relevant evidence is delivered through the event bus and stored or returned locally according to its module.
4. The telemetry layer combines host metrics, process/network context and module events. In the prior connected mode it optionally forwarded serialized batches; this destination has been retired.
5. Local actions operate under OS privileges and their results are separate from observations. A reported result is not proof of an independently observed effect.

## Design constraints

Linux-specific collectors and non-Linux stubs coexist with cross-platform metrics and networking logic. Unsupported or unavailable sensors must not be treated as passing a security check. Missing evidence, incomplete collection, and local errors are distinct from a successful observation. Host evidence can contain sensitive data; public diagrams use only representative categories.

See [sensor data flows](/sentinel/sensor-data-flows), [historical fleet ingestion](/sentinel/fleet-architecture), and [MCP architecture](/sentinel/mcp-architecture).
