---
title: Sentinel MCP design overview
description: Local structured tool adapter.
---

# Sentinel MCP design overview

> **Engineering documentation.** Historical design only. The hosted platform and software offerings are discontinued; this is not an installation or operational guide.

The independent MCP bridge adapted structured tool requests to a local Sentinel process and returned parsed diagnostics or action results. Some actions crossed the local OS privilege boundary. Model requests themselves were not authorization. The separately implemented remote remediation service has been retired.

See [MCP architecture and trust boundaries](/sentinel/mcp-architecture).
