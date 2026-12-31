---
title: ThinkEngine engineering overview
description: A historical independent security engineering design.
---

# ThinkEngine engineering overview

> **Engineering documentation.** Historical design only. The hosted platform and software offerings are discontinued; this is not an installation or operational guide.

ThinkEngine was designed as a modular environment for host measurement, security evidence processing, dynamic application scanning, analytical workflows and task orchestration.

:::info Project status
Parts of the underlying work were released as open source or transitioned into separate development initiatives. As a result, the independent platforms and software offerings have been discontinued. This documentation remains as a record of their engineering architecture and design.

No hosted SaaS, managed security agents, EDR/XDR service, sensor distribution, public downloads, or public software offering remains available. The implementation of the independent projects is retained privately.
:::

Its architecture combined local Sentinel host collectors, the separate Sentinel MCP bridge and Darius scanner with a historical multi-tenant processing and orchestration service. The independent control plane, its operational monitoring and hosted APIs have been retired.

## Technology map

- [System architecture](/getting-started/architecture)
- [Sentinel host runtime](/sentinel/architecture) and [individual sensor flows](/sentinel/sensor-data-flows)
- [Fleet ingestion and historical storage](/sentinel/fleet-architecture)
- [Local MCP bridge](/sentinel/mcp-architecture)
- [Agent orchestration](/platform/orchestration-architecture)
- [Host log aggregation](/platform/observability-architecture)
- [Security workflows](/platform/security-workflow-architecture)
- [Darius DAST](/darius/architecture)

These pages describe what was designed and implemented in the independent projects, not available services or supported distributions.
