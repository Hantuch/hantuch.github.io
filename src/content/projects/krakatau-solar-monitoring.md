---
title: "Krakatau Daya Listrik Solar Plant Monitoring"
year: 2023
summary: "Solar plant monitoring pipeline via Huawei FusionSolar OpenAPI, local database storage, and custom executive dashboard."
role: "Software Engineer"
org: "PT. Powerbrain Automasi Energi (for PT. Krakatau Chandra Energy)"
tags: ["Renewables", "Python", "OpenAPI", "PostgreSQL", "Grafana"]
featured: true
order: 1
---

Developed a solar plant monitoring system for PT. Krakatau Chandra Energy (formerly PT Krakatau Daya Listrik) across their solar plants in Cilegon, Banten.

### Architecture & Approach
- Integrated with **Huawei's FusionSolar OpenAPI** to pull plant generation statistics without duplicating on-site data acquisition hardware.
- Stored time-series metrics in a local database for reliable, low-latency access and historical retention.
- Built a custom monitoring dashboard displayed in the board's meeting room.

### Outcome
Delivered a cost-effective, streamlined monitoring workflow by leveraging the existing logging infrastructure rather than deploying parallel acquisition hardware.
