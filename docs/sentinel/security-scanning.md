---
title: Historical host assessment design
description: Hardening, inventory, vulnerability and security indicators.
---

# Historical host assessment design

> **Engineering documentation.** Historical design only. The hosted platform and software offerings are discontinued; this is not an installation or operational guide.

The agent design isolated individual module responsibilities: host inventory, hardening checks, vulnerability assessment, file integrity, authentication, container inspection, secret assessment and threat indicators. Outputs were typed evidence or findings rather than a uniform binary assessment. Module support varied by operating system.

See [sensor-level evidence flow](/sentinel/sensor-data-flows).
