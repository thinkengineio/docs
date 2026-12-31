---
title: Sentinel sensor data flows
description: Component-level sensor inputs, evaluation and outputs.
---

# Sentinel sensor data flows

> **Engineering documentation.** Parts of the underlying work were released as open source or transitioned into separate development initiatives. As a result, the independent platforms and software offerings have been discontinued. This documentation remains as a record of their engineering architecture and design. No hosted SaaS, managed security agents, EDR/XDR service, sensor distribution, public downloads, or public software offering remains available. The implementation of the independent projects is retained privately.

## Host sensor model

Each module observes a particular host surface. Module inputs, transformations and output records differ; aggregation must preserve context rather than treating the sensors as a uniform pass/fail checklist.

<p className="architecture-caption"><a href="/img/architecture/te-sentinel-sensors.svg" target="_blank" rel="noopener noreferrer">Open full-size diagram (SVG)</a>. On narrow screens, scroll the diagram horizontally.</p>

<div className="architecture-diagram" tabIndex={0} role="region" aria-label="Scrollable architecture diagram">
  <img src="/img/architecture/te-sentinel-sensors.svg" alt="Sensor matrix of host and process, authentication, file integrity, container, vulnerability, network and synthetic evidence sources, transformations and outputs" />
</div>


## Low-level designs

| Module / sensor | Input | Transformation | Output |
| --- | --- | --- | --- |
| Runtime telemetry | OS host and runtime interfaces | Sample CPU, memory, disk, runtime context and other health measurements | Structured health snapshot |
| Process and network context | Process tables, connection state and supported DNS observations | Collect process identity/context, process tree, connection and name-resolution evidence | Typed process, connection and DNS observations |
| Network security sensor | Supported host networking information | Inspect and classify network evidence | Network module events/findings |
| Authentication | Supported OS authentication log events | Parse structured context and evaluate authentication patterns | Authentication event or anomalous-authentication finding |
| File integrity | Filesystem baseline and observed changes | Compare hashes and file state against baseline; watcher reports changes on supported OS | File integrity baseline and change events |
| Host inventory | Host packages, users, services, and system metadata where supported | Normalize inventory for host context | Structured inventory evidence |
| Host hardening | Supported OS configuration and benchmark checks | Evaluate check state without equating collection failure to compliance | Check status and supporting evidence |
| Container monitoring | Supported local runtime metadata | Inspect container state and metadata | Container inventory and related findings |
| Vulnerability assessment | Host/software inventory and scanner results | Match software evidence against vulnerability sources and normalize supported scanner findings | Vulnerability findings |
| Secret assessment | Authorized local file/content scan | Evaluate pattern and entropy signals; module supports masking | Secret-scan findings; do not publish discovered secret material |
| Threat detection | Process, network and host indicators | Evaluate supported threat signals | Threat-module findings |
| Synthetic validation | Explicitly initiated controlled test | Track test status and generate module/test evidence | Synthetic test results, not proof of a real compromise |

## Aggregation and data semantics

The telemetry layer collects base host metrics and converts relevant per-module output to typed events. Consumers need host, time, module and supporting evidence context to interpret each observation. Locally persisted state includes selected telemetry, file integrity and synthetic-test evidence. Historical remote forwarding was an optional connected path, not a prerequisite for local collection.

Some modules are Linux-specific and other platforms may provide stubs or different native collectors. An empty result therefore cannot establish that a host is free from a particular risk. Synthetic test evidence should be kept distinct from naturally occurring host events. A detected indicator is a finding to evaluate, not automatically a verified incident.

Sensitive logs, file paths, identities, process arguments, customer data and actual source or secret values are intentionally excluded from these examples.
