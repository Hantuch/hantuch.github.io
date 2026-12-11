---
title: "PJB Muara Karang Multi-Site Inverter Data Logging"
year: 2022
summary: "Centralized telemetry across 5 solar inverter sites engineered to coexist alongside existing third-party loggers."
role: "Software Engineer"
org: "PT. Powerbrain Automasi Energi (for PT PLN Nusantara Power, formerly PJB)"
tags: ["Industrial IoT", "Solar", "Data Logging", "Embedded"]
featured: true
order: 3
---

Designed and deployed a multi-site inverter data logging system for PT Pembangkitan Jawa-Bali (now PT PLN Nusantara Power) at their Muara Karang facility in North Jakarta.

### Architecture & Approach
- Deployed field loggers across **5 solar inverter sites** feeding into a central on-premise server.
- Engineered the polling algorithm to **run safely alongside existing third-party loggers** attached to the same inverters without bus contention.
- Stored generation statistics locally inside PJB's own secure database while preserving compatibility with existing cloud platforms.

### Outcome
Gave the utility direct ownership of its solar generation telemetry in an internal database, reducing reliance on foreign third-party cloud platforms.
