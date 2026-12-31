---
title: Historical code-security architecture
description: Authorized source-control evidence and security finding workflow.
---

# Historical code-security architecture

> **Engineering documentation.** Historical design only. The hosted platform and software offerings are discontinued; this is not an installation or operational guide.

The former code-security subsystem integrated authorized source-control inputs with scanner results and the platform's normalized finding lifecycle. Historical scan categories included source analysis, dependency/software composition, secret-detection and infrastructure-as-code analysis. These results were candidate findings requiring review, not automatic verification of exploitability. The orchestration design could route selected work for implementation and review.

See [security workflow architecture](/platform/security-workflow-architecture) and [orchestration](/platform/orchestration-architecture).
