---
title: Agent orchestration architecture
description: Task planning, routing, worker execution, and state.
---

# Agent orchestration architecture

> **Engineering documentation.** Parts of the underlying work were released as open source or transitioned into separate development initiatives. As a result, the independent platforms and software offerings have been discontinued. This documentation remains as a record of their engineering architecture and design. No hosted SaaS, managed security agents, EDR/XDR service, sensor distribution, public downloads, or public software offering remains available. The implementation of the independent projects is retained privately.

## High-level design

ThinkEngine's historical orchestration technology routes tasks to specialized agents, manages task dependencies and evaluates execution results. Its interfaces include CLI intake and event-driven integration intake. The architecture separates model reasoning, tool execution and persisted workflow state.

<p className="architecture-caption"><a href="/img/architecture/te-orchestrator.svg" target="_blank" rel="noopener noreferrer">Open full-size diagram (SVG)</a>. On narrow screens, scroll the diagram horizontally.</p>

<div className="architecture-diagram" tabIndex={0} role="region" aria-label="Scrollable architecture diagram">
  <img src="/img/architecture/te-orchestrator.svg" alt="Manager and planner task routing, fix and plan workflows, and broker state" />
</div>


## Low-level design

The component view complements the two workflow dependency graphs and distinguishes task/result messaging from transient coordination and durable records.

<p className="architecture-caption"><a href="/img/architecture/te-orchestrator-components.svg" target="_blank" rel="noopener noreferrer">Open full-size diagram (SVG)</a>. On narrow screens, scroll the diagram horizontally.</p>

<div className="architecture-diagram" tabIndex={0} role="region" aria-label="Scrollable architecture diagram">
  <img src="/img/architecture/te-orchestrator-components.svg" alt="Component topology of integration events, manager, planning, RabbitMQ, specialized workers, tools, transient state and durable records" />
</div>


| Component | Responsibility |
| --- | --- |
| Manager | Coordinates task classification, workflow stages and execution |
| Project planner | Constructs tasks, dependencies and work plan |
| Specialized agents | Research, triage, planning, computer/tool execution, review and related roles |
| Model adapter | Abstracts available model-provider interfaces |
| Execution tools | Constrained interfaces for requested operations; sandbox boundary where configured |
| Event processor | Consumes integration events, submits work, records outcome and routes response |
| Message broker | Task, result and event exchanges; acknowledgment, retry and dead-letter handling |
| State services | Redis for transient coordination and PostgreSQL for durable application state |

The later implementation uses RabbitMQ for task and event messaging, while Redis remains a state/coordination service. Earlier documentation referring to Redis-stream queues describes a former implementation.

## Task flow

A fix-oriented workflow can parallelize triage and research, then prioritize and route the work, proceed through testing and implementation, and conclude with review and deliberation. A plan-oriented workflow begins with research and triage, constructs a dependent task plan, dispatches ready work in parallel where appropriate, and reviews outputs. Event intake is processed asynchronously; eligible results can be routed back to the originating channel. Failure paths include retry and dead-letter handling.

Execution results and proposed decisions are not equivalent to successful external effects. The degree of containment, authorization and independent verification depends on the actual tool execution environment; public architectural documentation makes no claim of universal enforcement. Historical hosted messaging, worker and state services are retired.
