---
title: Historical Sentinel monitoring design
description: Host metrics, network and process context.
---

# Historical Sentinel monitoring design

> **Engineering documentation.** Historical design only. The hosted platform and software offerings are discontinued; this is not an installation or operational guide.

Base collectors sampled process, connection and host health observations, including CPU, memory and runtime context through supported platform APIs. Watcher-driven modules emitted events independently. Local evidence, current snapshots and historical archived data had different freshness and storage characteristics.

See [runtime architecture](/sentinel/architecture), [sensor data flows](/sentinel/sensor-data-flows) and [operational observability](/platform/observability-architecture).
