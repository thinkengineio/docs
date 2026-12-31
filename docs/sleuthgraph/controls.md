---
sidebar_position: 4
title: Security Boundaries and Evidence Controls
description: Authentication, case authorization, provider credentials, evidence integrity and verified limitations
---

# Security boundaries and evidence controls

> **Engineering documentation.** Parts of the underlying work were released as open source or transitioned into separate development initiatives. As a result, the independent platforms and software offerings have been discontinued. This documentation remains as a record of their engineering architecture and design. No hosted SaaS, managed security agents, EDR/XDR service, sensor distribution, public downloads, or public software offering remains available. The implementation of the independent projects is retained privately.

The implementation separates authenticated user access, case authorization, external provider calls, stored credential material, evidence metadata and evidence payloads. This page documents observed control designs without presenting internal infrastructure identifiers or confidential configuration.

## Trust boundaries

| Boundary | Implemented control design |
|---|---|
| Browser to API | Server-side session validation; account and authentication routes; cookie-backed session handling |
| API to case | Request checks authenticated ownership before scoped case, graph, enrichment, and evidence operations |
| Case to entity/relationship | Records are scoped to the case; relationship endpoints must be valid entities of that case |
| Runner to external provider | Adapter-specific validation, timeouts, result bounds and optional credentials; responses remain untrusted observations |
| Runner to credential store | User-and-adapter-scoped encrypted credential records; only necessary credential material is resolved for an adapter |
| Evidence metadata to payload store | Content digest and case-scoped address bind the ledger reference to expected payload bytes |
| Evidence download | API first checks authorized case access; then issues a short-lived signed retrieval URL |

### Identity and session design

The authentication layer supports local email/password account flows and optional OpenID Connect. The OIDC flow uses authorization code exchange with PKCE, state and nonce validation, signed identity-token validation, and verified-email rules for provisioning/linking. Sessions are represented in the database and can be revoked instead of requiring a self-contained token to expire. Sign-in and account-recovery routes include rate limiting; production configuration is intended to require HTTPS-protected cookies.

These are implementation properties, not assurance that every future deployment is configured correctly. A new deployment must independently validate access policy, transport protection, credential rotation, and recovery behavior.

### Provider credential handling

Credentialed adapters can use authorized, per-user provider keys. Stored values are encrypted using a purpose-derived key; listing credentials is designed to expose metadata rather than secret values. The adapter runner resolves credential material when required. Public architecture diagrams omit keys, key derivation contexts, real endpoint URLs, and operational account details.

## Evidence integrity architecture

<p className="architecture-caption"><a href="/img/sleuthgraph/evidence-integrity.svg" target="_blank" rel="noopener noreferrer">Open full-size diagram (SVG)</a>. On narrow screens, scroll the diagram horizontally.</p>

<div className="architecture-diagram sg-diagram" tabIndex={0} role="region" aria-label="Scrollable architecture diagram">
  <img src="/img/sleuthgraph/evidence-integrity.svg" alt="SleuthGraph evidence flow showing capture, SHA-256 digest calculation, write of payload bytes, append-only metadata ledger, authorized export/download and independent re-read verification." />
</div>

1. Capture a source response or permitted manual evidence upload.
2. Validate case access and evidence metadata, then compute a SHA-256 content digest.
3. Persist binary content via the case-scoped, content-addressed object-storage interface.
4. Append an evidence record containing source, query, digest, payload reference and size, content type, timestamp, creator and available reproducibility metadata.
5. For a later verification request, the application re-reads the stored bytes, computes a new digest and compares it with the value recorded in the ledger.

The evidence ledger has no ordinary update/delete API. Cases are soft-deleted by default; administrative hard deletion and storage access remain outside this application-level append-only property. Storage retention, independent backups and object locking are not asserted as deployment guarantees.

### Export and interpretation

Authorized investigators can export ledger metadata in JSON or CSV and retrieve linked blobs through temporary authorized download links. The CSV path includes formula-injection neutralization for user-controlled text. Export bounds and the current caller's case permissions still apply.

A matching SHA-256 digest establishes that the bytes read match the recorded digest. It does not establish source truth, identity, attribution, legal admissibility or absence of administrative tampering. Independent evidentiary procedures, original source validation, and custody records remain necessary.

## Implementation and assurance limitations

- This is a source-derived design description of the retired application. It does not attest to any currently operating environment, active mail/SSO integration, or live external-provider service.
- The authorization model is case-owner based in the reviewed implementation; an organization-wide RBAC or multitenant isolation certification is not implied.
- PostgreSQL and Apache AGE changes use the relational transaction boundary. Evidence object writes use a separate service, so a crash or later transaction failure can leave an unreferenced object. A distributed transaction or fully immutable storage is not claimed.
- The reviewed lightweight graph export is bounded and indicates truncation. It is not a guarantee of complete graph retrieval for unbounded cases.
- Provider results, confidence labels, and proposed relationships are observations requiring investigator review; missing results do not prove absence.
- No first-class lead service, automatic lead promotion, automatic case generation, or independent external audit is claimed.

For how information reaches the case and how graph records are aggregated, see [investigation and data flow](/sleuthgraph/data-flow).
