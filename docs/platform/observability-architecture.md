---
title: Host log aggregation and operational observability
description: Separate logs, metrics and security evidence pipelines.
---

# Host log aggregation and operational observability

> **Engineering documentation.** Parts of the underlying work were released as open source or transitioned into separate development initiatives. As a result, the independent platforms and software offerings have been discontinued. This documentation remains as a record of their engineering architecture and design. No hosted SaaS, managed security agents, EDR/XDR service, sensor distribution, public downloads, or public software offering remains available. The implementation of the independent projects is retained privately.

## High-level design

Two distinct host-related data paths existed: operational logs/metrics for the former hosted platform and security evidence gathered by Sentinel on protected hosts. They serve different consumers and should not be confused.

<p className="architecture-caption"><a href="/img/architecture/te-log-observability.svg" target="_blank" rel="noopener noreferrer">Open full-size diagram (SVG)</a>. On narrow screens, scroll the diagram horizontally.</p>

<div className="architecture-diagram" tabIndex={0} role="region" aria-label="Scrollable architecture diagram">
  <img src="/img/architecture/te-log-observability.svg" alt="Operational log aggregation, metric collection and separate security telemetry flows" />
</div>


## Low-level operational log aggregation

The operational log sequence traces configured source discovery, shipping and a later query. Numeric metrics and security-module records follow separate paths.

<p className="architecture-caption"><a href="/img/architecture/te-log-sequence.svg" target="_blank" rel="noopener noreferrer">Open full-size diagram (SVG)</a>. On narrow screens, scroll the diagram horizontally.</p>

<div className="architecture-diagram" tabIndex={0} role="region" aria-label="Scrollable architecture diagram">
  <img src="/img/architecture/te-log-sequence.svg" alt="Sequence of configured stream discovery, cursor tracking, label and ship, Loki indexing and Grafana query" />
</div>


Historically, Promtail discovered configured container/service log streams, applied labels and retained a cursor/position for reading streams. It shipped records to Loki, which supported log indexing and query. Grafana supplied operator visualizations. A distinct Prometheus path scraped service and host/container exporters and retained numeric time series; Grafana could query those series independently of Loki logs.

| Technology | Input | Transformation | Output |
| --- | --- | --- | --- |
| Promtail | Configured container and service logs | Discovery, labeling, cursor tracking | Operational log streams |
| Loki | Shipped log streams | Log indexing and retention | Queryable logs |
| Exporters | Host/container/service metrics | Expose numerical observations | Scrape-compatible metric samples |
| Prometheus | Exporter and service scrapes | Collect and aggregate time series | Queryable monitoring metrics |
| Grafana | Log and metric queries | Visualize and explore query results | Dashboards |
| Sentinel auth sensor | Supported host authentication logs | Parse and evaluate auth events | Security events, not a general-purpose raw log archive |

This operational monitoring stack was part of the retired hosting installation. No live log aggregator/dashboard or continued log retention is implied. Sentinel's host sensor evidence path remains a separate technology; see [sensor data flows](/sentinel/sensor-data-flows) and [historical fleet ingestion](/sentinel/fleet-architecture).
