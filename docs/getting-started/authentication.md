---
title: Historical authentication architecture
description: Former hosted identity and access boundaries.
---

# Historical authentication architecture

> **Engineering documentation.** Historical design only. The hosted platform and software offerings are discontinued; this is not an installation or operational guide.

The former hosted interface distinguished user-facing authentication, organization-scoped application authorization, and agent/service credentials. A host credential was different from an operator session; identity did not itself confer authority to make a host change. The local MCP adapter likewise depended on local OS privileges rather than hosted user identity.

The retired authentication endpoint does not issue tokens and this documentation does not provide credential or setup instructions. See [system boundaries](/getting-started/architecture), [fleet ingestion](/sentinel/fleet-architecture), and [MCP trust boundaries](/sentinel/mcp-architecture).
