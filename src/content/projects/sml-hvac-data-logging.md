---
title: "SML HVAC Chiller Data Logging Pilot"
year: 2022
summary: "Modbus RTU + single-board computer telemetry pipeline for commercial HVAC chillers with cloud API access."
role: "Software / Hardware Engineer"
org: "PT. Powerbrain Automasi Energi (for PT Sinarmas Land)"
tags: ["Modbus RTU", "HVAC", "SBC", "API", "IoT"]
featured: false
order: 4
---

Built a pilot custom data logging system installed at Sinarmas Land's Green Office Park 6 building in BSD City, Tangerang.

### Architecture & Approach
- Interfaced a single-board computer with building HVAC chillers over **Modbus RTU** to capture operational telemetry.
- Streamed acquired metrics to Powerbrain's cloud server, exposing structured endpoints via APIs for remote retrieval and energy auditing.

### Outcome
Deployed as a pilot proof-of-concept and ran unattended for roughly 2 to 3 years, automating chiller telemetry collection over Modbus RTU before the project wound down without scaling further.
