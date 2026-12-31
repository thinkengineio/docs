---
sidebar_position: 3
title: Investigation, Aggregation and Data Flow
description: Source ingestion, proposal normalization, correlation, case workflow, and lead-model scope
---

# Investigation, aggregation and data flow

> **Engineering documentation.** Parts of the underlying work were released as open source or transitioned into separate development initiatives. As a result, the independent platforms and software offerings have been discontinued. This documentation remains as a record of their engineering architecture and design. No hosted SaaS, managed security agents, EDR/XDR service, sensor distribution, public downloads, or public software offering remains available. The implementation of the independent projects is retained privately.

The implemented flow is investigator-driven. A user creates or opens an owned case, selects a seed entity, and runs a compatible adapter. The result enriches the case with structured observations and evidence. The design avoids claiming autonomous case creation or a general-purpose event-ingestion pipeline.

## Source-to-case data flow (DFD)

<p className="architecture-caption"><a href="/img/sleuthgraph/investigation-data-flow.svg" target="_blank" rel="noopener noreferrer">Open full-size diagram (SVG)</a>. On narrow screens, scroll the diagram horizontally.</p>

<div className="architecture-diagram sg-diagram" tabIndex={0} role="region" aria-label="Scrollable architecture diagram">
  <img src="/img/sleuthgraph/investigation-data-flow.svg" alt="Source response normalization into separate entity, relationship and evidence proposal streams; case-local matching, persistence, analyst review and a clearly separated proposed lead service." />
</div>

## Execution sequence (synchronous and queued)

<p className="architecture-caption"><a href="/img/sleuthgraph/investigation-sequence.svg" target="_blank" rel="noopener noreferrer">Open full-size enrichment sequence (SVG)</a>. On narrow screens, scroll the diagram horizontally.</p>

<div className="architecture-diagram sg-diagram" tabIndex={0} role="region" aria-label="Scrollable enrichment sequence diagram">
  <img src="/img/sleuthgraph/investigation-sequence.svg" alt="Sequence diagram showing investigator requests, authorization and adapter selection, alternative synchronous or queued execution, provider response, persistence and graph refresh." />
</div>

The sequence illustrates the enrichment path; a manually entered observation or evidence upload follows the scoped case/evidence service independently. The queued path returns control before the worker completes. The UI later reads the persisted run and graph state rather than assuming a push-delivered result.

## 1. Create a case and seed the graph

1. An authenticated investigator creates a named case with optional tags, or chooses a case they own.
2. Create one or more entities using supported types and validated labels.
3. Add a relationship manually, or select a seed entity for adapter enrichment.
4. Select a compatible adapter; the backend checks that the seed belongs to the selected case.

Case records remain active until marked archived or soft-deleted. Soft deletion removes the case from normal queries but is not the same as purging all evidence and storage.

## 2. Ingestion and adapter selection

There are two principal input paths:

| Path | Input | Processing |
|---|---|---|
| Manual | Entity/relationship entries or evidence upload | Validate, scope to the case, persist and display |
| Enrichment | A chosen entity and adapter | Validate ownership/type, fetch from an authorized external source, normalize results into typed proposals |

The reviewed implementation registers eleven adapters. Eight are declared not to require user-supplied provider credentials: certificate transparency, DNS/WHOIS, web archive, corporate records, GitHub public records, sanctions records, Aleph/OCCRP, and URLhaus. Three are declared credentialed: VirusTotal, Shodan, and Have I Been Pwned. Provider access, terms and licensing can affect availability; registry presence is not a guarantee that a provider is operational, free, or enabled.

Depending on adapter dispatch mode, the API executes the request directly or creates a queued run and submits a background job. The worker reads that run and invokes the same runner; terminal states distinguish success and failure. The run tracks the adapter's name and version, the input entity, and output counts. A failed or unqueueable request is not interpreted as absence of external evidence.

## 3. Normalize into typed proposals

The adapter maps a provider response into logical proposal collections:

- **Entity proposals:** type, label, relevant attributes and confidence.
- **Relationship proposals:** typed edge between the selected input entity or a newly proposed entity, with confidence, source and attributes.
- **Evidence proposals:** captured response bytes, source query, content metadata and available reproducibility information.

The adapter performs collection and parsing; the central runner owns proposal resolution and persistence. Adapter results are bounded by configured limits and are not automatically interpreted as verified relationships.

## 4. Aggregate and correlate inside a case

| Operation | Implemented matching behavior |
|---|---|
| Entity reuse | Exact match by case, entity type and label among live records |
| Entity confidence | Existing confidence can increase to the maximum observed proposal value; no probabilistic fusion is implied |
| Relationship reuse | Exact match by case, source, destination and relation type; a matching edge is reused as-is |
| Relationship validation | Both endpoints are checked to belong to the corresponding case |
| Evidence association | Evidence row records the source adapter, query and case; an entity linkage can be present where appropriate |
| Payload deduplication | Case-scoped content address reuses identical payload bytes; multiple evidence records may refer to the same payload |

This is deterministic, case-local aggregation and typed graph construction. It does not infer person-level identity, merge different labels through fuzzy matching, reconcile contradictory sources automatically, or correlate across separate cases. An investigator evaluates observations, revisits queries and selects the next enrichment step.

### Example using synthetic labels

An investigator creates case **Example infrastructure review** with synthetic seed **example.test**. A compatible adapter may return an observed subdomain, e.g. **service.example.test**, and a proposed subdomain relationship. The runner reuses any matching live entity in the same case, records the edge if it is not already present, and persists the supporting response and provenance record. The graph shows the resulting observation. The investigator can inspect the evidence and decide whether to pursue another entity. This is an illustrative logical sequence, not a live query or a claim about a real domain.

## 5. Evidence capture and graph refresh

The application stores case metadata and graph records transactionally, together with evidence metadata from a successful proposal batch. Binary evidence bytes are written via a separate object-storage interface. A plugin run records success and creation counts only after its persistence flow completes.

The graph and case views query the application for updated records and transform them into visual nodes and edges. Evidence and plugin-run panels provide a way to inspect source data and execution status. See [security and evidence controls](/sleuthgraph/controls) for storage, integrity verification, and export details.

## 6. Lead handling: current behavior versus proposed design

**Implemented:** Analysts may treat an entity or observed relationship as an investigative lead and choose it for follow-up. The actual application schema stores cases, entities, relationships, evidence, and run records; no dedicated Lead record or automatic lead-to-case conversion was found in the reviewed implementation.

**Proposed documentation for a future lead service — not shipped:** If a separate lead lifecycle is added later, use an explicit record with a source/evidence reference, case association, triage status, notes, owner, and decision history. A proposed lifecycle could be new → triaged → adopted or rejected → closed. Promotion into a case or graph entity should be explicit, reviewable, and attached to the original evidence. The system should preserve both the source observation and the analyst decision rather than turning unvalidated source data directly into a conclusion.

## Integration scope

The retired ThinkEngine hosted dashboard is not a live dependency for the case workflow described here. No shipped automated endpoint-telemetry-to-case ingestion, cross-case correlation service, or automatic case/lead generation is asserted.
