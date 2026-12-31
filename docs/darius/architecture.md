---
title: Darius scanner architecture
description: Local dynamic application assessment, finding aggregation, and optional historical connectivity.
---

# Darius scanner architecture

> **Engineering documentation.** Parts of the underlying work were released as open source or transitioned into separate development initiatives. As a result, the independent platforms and software offerings have been discontinued. This documentation remains as a record of their engineering architecture and design. No hosted SaaS, managed security agents, EDR/XDR service, sensor distribution, public downloads, or public software offering remains available. The implementation of the independent projects is retained privately.

## High-level design

Darius is a dynamic application security testing CLI and scan coordinator. It runs independent scanning engines against authorized targets and combines heterogeneous engine results into normalized findings. Local/standalone scanning and optional historical hosted submission are distinct modes.

<p className="architecture-caption"><a href="/img/architecture/te-darius.svg" target="_blank" rel="noopener noreferrer">Open full-size diagram (SVG)</a>. On narrow screens, scroll the diagram horizontally.</p>

<div className="architecture-diagram" tabIndex={0} role="region" aria-label="Scrollable architecture diagram">
  <img src="/img/architecture/te-darius.svg" alt="Darius engine execution, deduplication, result generation, and historical connected path" />
</div>


## Low-level components

| Component | Responsibility |
| --- | --- |
| CLI and scan configuration | Establish authorized target, edition/profile and scan context |
| Scan coordinator | Manage execution lifecycle and overall timeout |
| Template-driven engine | Execute supported detection templates |
| Optional browser engine | Assess supported browser-driven application behavior |
| Optional API specification engine | Assess supported API descriptions and operations |
| Finding aggregator | Canonicalize, deduplicate and retain stronger-confidence findings for equivalent keys |
| Output layer | Render scan status and findings; report and local-history capabilities vary by edition |
| Historical connected adapter | Optional scan registration, result signing and upload when configured |

## Data flow

The execution status decision complements the component-level aggregation diagram. A completed scan may still have coverage limits; completion is not a security guarantee.

<p className="architecture-caption"><a href="/img/architecture/te-darius-status.svg" target="_blank" rel="noopener noreferrer">Open full-size diagram (SVG)</a>. On narrow screens, scroll the diagram horizontally.</p>

<div className="architecture-diagram" tabIndex={0} role="region" aria-label="Scrollable architecture diagram">
  <img src="/img/architecture/te-darius-status.svg" alt="Decision model of scan result status distinguishing all-engine failure without findings, partial failures and completion" />
</div>


1. A scan starts with configured scope and options. Only systems the operator is authorized to assess belong in that scope.
2. The coordinator runs the template-driven engine first, then the optional browser engine if enabled, then the optional API-specification engine if specified. Each attempted engine produces source-specific findings or an error; optional skipped engines are not failed engines.
3. Aggregation compares canonical rule, target and parameter identity, removes equivalent duplicate findings and favors the higher-confidence observation. Results are returned in stable order.
4. Final status distinguishes total engine failure with no findings from completed results with warnings due to partial engine failure.
5. The CLI returns the normalized results. Some editions have HTML reporting and SQLite local history. The connected edition historically supported optional registration and signed result submission; local fallback existed for failed registration.

Community and Pro mode logic runs without registration or hosted upload. Here "offline" means no dependence on the historical control plane for scan registration and results; it does not mean that a dynamic scan never sends network requests to the authorized target. No public binary distribution or supported hosted service is represented by these architectural diagrams.

Findings are evidence for triage, not proof of exploitability in every case; engine failures or untested surfaces are coverage gaps, not clean results.
