---
title: ThinkEngine architecture
description: System boundaries, technology map and engineering data flows.
---

# ThinkEngine architecture

> **Engineering documentation.** Parts of the underlying work were released as open source or transitioned into separate development initiatives. As a result, the independent platforms and software offerings have been discontinued. This documentation remains as a record of their engineering architecture and design. No hosted SaaS, managed security agents, EDR/XDR service, sensor distribution, public downloads, or public software offering remains available. The implementation of the independent projects is retained privately.

## High-level system context

ThinkEngine combines several distinct technologies: a host-security agent, a local MCP bridge, a dynamic application security testing scanner, and a historical multi-tenant analysis and orchestration platform. The local tools collect or analyze evidence independently; the historical hosted platform received evidence, maintained organizational context and supported analyst workflows. These are separate execution boundaries, not a single web application.

<p className="architecture-caption"><a href="/img/architecture/te-system-context.svg" target="_blank" rel="noopener noreferrer">Open full-size diagram (SVG)</a>. On narrow screens, scroll the diagram horizontally.</p>

<div className="architecture-diagram" tabIndex={0} role="region" aria-label="Scrollable architecture diagram">
  <img src="/img/architecture/te-system-context.svg" alt="C4-style context map showing operator, separate local device and scanning boundaries, and historical hosted services" />
</div>


| Technology | Responsibility | Execution boundary |
| --- | --- | --- |
| Sentinel | Host measurement, security sensors and local evidence | Authorized host; optional historical fleet forwarding |
| Sentinel MCP | Structured tool interface to the local Sentinel runtime | MCP client/server and local OS privilege boundary |
| Darius | Dynamic web/application testing and normalized findings | Authorized target and local scanning process |
| Agent orchestration | Task planning, specialized worker execution and result handling | Historical control plane and execution tools |
| Fleet ingestion and security analytics | Organization-scoped telemetry, normalized findings and workflow records | Retired hosted control plane |
| Platform observability | Operational log and metric collection | Retired hosted monitoring stack |

## End-to-end data flow

Host state and OS events enter Sentinel's collectors. The agent emits typed telemetry and module findings and retains selected evidence locally. In the former connected design, batches reached a fleet ingestion service; current state, buffered events, recent records and historical archive were separate storage paths. Darius generated application-security findings independently and could submit results in connected editions. Security analytics and workflow processing transformed selected observations into deduplicated findings, incidents or compliance nonconformance records. Operator views and notifications consumed those records. Agent orchestration separately executed routed tasks and returned results through a defined tool boundary.

## Engineering design boundaries

- A raw event, an inferred finding and an operator disposition are different records; the presence of one does not establish correctness of the others.
- Local host privilege, remote organizational identity and model/tool authority are distinct boundaries.
- Operational logs and metrics describe system health; host security telemetry describes evidence and suspected security conditions.
- Historical connected components are included for architecture completeness. The current public documentation does not represent a running control plane.

## Architecture index

- [Sentinel runtime](/sentinel/architecture)
- [Sentinel sensors and data flows](/sentinel/sensor-data-flows)
- [Historical fleet ingestion](/sentinel/fleet-architecture)
- [Sentinel MCP bridge](/sentinel/mcp-architecture)
- [Agent orchestration](/platform/orchestration-architecture)
- [Operational observability and host log aggregation](/platform/observability-architecture)
- [Security analytics and workflow](/platform/security-workflow-architecture)
- [Darius scanner architecture](/darius/architecture)
