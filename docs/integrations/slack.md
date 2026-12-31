---
title: Historical Slack integration
description: Former Slack event routing.
---

# Historical Slack integration

> **Engineering documentation.** Historical design only. The hosted platform and software offerings are discontinued; this is not an installation or operational guide.

The former system could route configured security or workflow notifications through Slack integration handling. Event processing and destination delivery were separate stages; notification delivery was not evidence of independent verification. No active endpoint, bot, credential onboarding, or configuration guide remains. In the historical design, chat events could also enter the orchestration task pipeline, with results routed back to the originating channel.

See [agent orchestration](/platform/orchestration-architecture) and [security workflow routing](/platform/security-workflow-architecture).
