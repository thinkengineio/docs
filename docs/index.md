---
slug: /
title: ThinkEngine Engineering Documentation
description: Engineering architecture and design of the former independent ThinkEngine and SleuthGraph technologies.
sidebar_label: Home
hide_table_of_contents: true
---

# ThinkEngine Engineering Documentation

The technical record of the independent ThinkEngine and SleuthGraph projects, including system design, component architecture, and data flows.

:::info Project status
Parts of the underlying work were released as open source or transitioned into separate development initiatives. As a result, the independent platforms and software offerings have been discontinued. This documentation remains as a record of their engineering architecture and design.

No hosted SaaS, managed security agents, EDR/XDR service, sensor distribution, public downloads, or public software offering remains available. The implementation of the independent projects is retained privately.
:::

## Architecture and design

| Technology | Engineering documentation |
| --- | --- |
| ThinkEngine | [System architecture](/getting-started/architecture) • [Security finding lifecycle](/platform/security-workflow-architecture) |
| Sentinel host technology | [Runtime architecture](/sentinel/architecture) • [Sensor data flows](/sentinel/sensor-data-flows) • [Historical fleet ingestion](/sentinel/fleet-architecture) |
| Sentinel MCP | [Local tool bridge architecture](/sentinel/mcp-architecture) |
| Agent orchestration | [Task planning and worker architecture](/platform/orchestration-architecture) |
| Operational observability | [Host log and metric aggregation](/platform/observability-architecture) |
| Darius | [Scanner architecture](/darius/architecture) |
| SleuthGraph | [Overview](/sleuthgraph/overview) • [System and component architecture](/sleuthgraph/architecture) • [Investigation and data flow](/sleuthgraph/data-flow) • [Evidence and controls](/sleuthgraph/controls) |

## Reading these documents

The architecture is presented through complementary diagram types. Each view answers a different engineering question.

| View | What it explains |
| --- | --- |
| System context | Actors, independent technologies, external systems and trust boundaries |
| Container and component design | Runtime boundaries, component responsibilities, interfaces and persistence |
| Data-flow diagram | What enters a system, how it is transformed or aggregated, and where resulting records go |
| Sequence and workflow | Order of interactions, asynchronous handoffs, status transitions and failure paths |
| Logical data model and provenance | How records relate, how evidence is retained and how results can be traced |

All diagrams can be opened as full-size SVGs; on narrow screens the diagram frame scrolls independently. Historical hosted components are documented for engineering context only; sensitive operational details and source distribution are omitted.
