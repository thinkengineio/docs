---
title: Sentinel MCP bridge architecture
description: Structured local host access and privilege boundaries.
---

# Sentinel MCP bridge architecture

> **Engineering documentation.** Parts of the underlying work were released as open source or transitioned into separate development initiatives. As a result, the independent platforms and software offerings have been discontinued. This documentation remains as a record of their engineering architecture and design. No hosted SaaS, managed security agents, EDR/XDR service, sensor distribution, public downloads, or public software offering remains available. The implementation of the independent projects is retained privately.

## High-level design

Sentinel MCP is a separate local adapter between a Model Context Protocol client and the Sentinel command-line runtime. It is not the same component as the retired fleet backend or its remote remediation path.

<p className="architecture-caption"><a href="/img/architecture/te-mcp-bridge.svg" target="_blank" rel="noopener noreferrer">Open full-size diagram (SVG)</a>. On narrow screens, scroll the diagram horizontally.</p>

<div className="architecture-diagram" tabIndex={0} role="region" aria-label="Scrollable architecture diagram">
  <img src="/img/architecture/te-mcp-bridge.svg" alt="MCP client, local sentinel execution, response parsing, and privilege boundary" />
</div>


## Low-level design and flow

The sequence shows validation and return paths. Validated parameters alone do not establish permission to modify host state.

<p className="architecture-caption"><a href="/img/architecture/te-mcp-sequence.svg" target="_blank" rel="noopener noreferrer">Open full-size diagram (SVG)</a>. On narrow screens, scroll the diagram horizontally.</p>

<div className="architecture-diagram" tabIndex={0} role="region" aria-label="Scrollable architecture diagram">
  <img src="/img/architecture/te-mcp-sequence.svg" alt="MCP request sequence with invalid-parameter error path and validated local subprocess path to OS and result return" />
</div>


1. The MCP client issues a structured request against a registered tool.
2. The server validates the parameters appropriate to that request and adapts them to the Sentinel CLI.
3. The bridge launches a local process and captures output/error state. Some capabilities cross the host OS privilege boundary.
4. The adapter extracts structured JSON where supported, formats tool results, and reports errors when validation or execution fails.
5. The client receives evidence or action outcome for presentation and assessment.

The source distinguishes diagnostic tools (such as health, top-process and update queries) from host-changing operations (such as process, firewall and service management) and optional telemetry forwarding. The latter require operator authorization and control of local OS privileges. The adapter's existence alone does not establish an independent human-approval or policy-enforcement mechanism.

## Trust boundaries

The model's request is not itself authorization to change a host. Deployment should enforce least privilege and explicit approval for state-changing tools; independently verify the resulting OS state before declaring a remediation successful. The bridge returns structured results, but a returned success message should not be conflated with independently measured change.

The historical remote remediation design separately included signed commands, freshness checks and agent scoping. That former service is retired; this local bridge does not imply restored remote management.
