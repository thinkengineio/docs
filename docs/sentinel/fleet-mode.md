---
title: Historical fleet mode
description: Former connected telemetry ingestion and storage.
---

# Historical fleet mode

> **Engineering documentation.** Historical design only. The hosted platform and software offerings are discontinued; this is not an installation or operational guide.

A configured Sentinel runtime could historically forward structured telemetry and module events to a fleet ingestion boundary. The service resolved organizational context, updated current state and buffered selected evidence for database/archive processing. Deduplication and workflow processing were separate from the collection path. No fleet enrollment or endpoint is offered.

See [detailed ingestion and archive flow](/sentinel/fleet-architecture).
