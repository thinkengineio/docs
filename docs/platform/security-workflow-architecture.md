---
title: Security analytics and workflow architecture
description: From normalized observations to findings and operator workflows.
---

# Security analytics and workflow architecture

> **Engineering documentation.** Parts of the underlying work were released as open source or transitioned into separate development initiatives. As a result, the independent platforms and software offerings have been discontinued. This documentation remains as a record of their engineering architecture and design. No hosted SaaS, managed security agents, EDR/XDR service, sensor distribution, public downloads, or public software offering remains available. The implementation of the independent projects is retained privately.

## High-level design

The hosted platform consolidated selected host-security observations, scan submissions and integrations into organization-scoped security records. This design did not make raw observations equivalent to confirmed compromise. Security analytics, workflow routing and analyst/manager decisions were separate stages.

<p className="architecture-caption"><a href="/img/architecture/te-security-workflows.svg" target="_blank" rel="noopener noreferrer">Open full-size diagram (SVG)</a>. On narrow screens, scroll the diagram horizontally.</p>

<div className="architecture-diagram" tabIndex={0} role="region" aria-label="Scrollable architecture diagram">
  <img src="/img/architecture/te-security-workflows.svg" alt="Finding normalization, correlation, triage and historical code-security workflow" />
</div>


## Low-level design

This logical record model is not a physical database schema. Evidence, a deduplicated finding, workflow disposition and related records serve distinct purposes.

<p className="architecture-caption"><a href="/img/architecture/te-security-records.svg" target="_blank" rel="noopener noreferrer">Open full-size diagram (SVG)</a>. On narrow screens, scroll the diagram horizontally.</p>

<div className="architecture-diagram" tabIndex={0} role="region" aria-label="Scrollable architecture diagram">
  <img src="/img/architecture/te-security-records.svg" alt="Logical record map showing observations, deduplicated findings, correlations, workflow records, and conditional incident/compliance records" />
</div>


| Component | Role |
| --- | --- |
| Fleet evidence intake | Receive typed Sentinel observations with organization context |
| Dynamic scanning intake | Receive connected application scan and finding records |
| Cloud integrations | Historically poll configured provider sources and normalize selected observations |
| Code-security integration | Historical authorized source-control integration and scanner results |
| Security analytics | Apply enabled cross-module correlation logic to evidence |
| Finding/workflow records | Normalize, track repetition, record triage, assignment, status and configured actions |
| Incident and GRC records | Generate related records for supported threat or compliance workflows |
| Notifications / integrations | Route selected new findings and workflow updates to configured destinations |

## Data flow and record semantics

1. Incoming records carry source and organization context. Security-relevant observations are normalized into finding categories.
2. Deduplication retains the occurrence count and temporal context of repeated findings. Correlation can combine evidence across enabled modules.
3. Workflow processing ingests finding records, considers configured priority/triage and status, and routes actions or notifications.
4. Supported hardening and vulnerability handling can produce compliance nonconformance records; threat findings can lead to incident records. Not every finding is an incident.
5. Analyst/operator disposition records the interpretation and status. The platform can support follow-up, but neither automation nor categorization proves the underlying event was malicious.

The security workflow differs from SleuthGraph's investigation-oriented case and lead model. A separate system has its own evidence and case semantics. Historical hosted scanners, integration routes, data stores and notifications are retired.
