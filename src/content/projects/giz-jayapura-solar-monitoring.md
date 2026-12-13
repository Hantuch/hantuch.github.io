---
title: "Jayapura Dept. of Forestry - GIZ Hybrid Solar Monitoring"
year: 2023
summary: "End-to-end Modbus TCP monitoring system for a hybrid SMA solar plant in Papua with local storage and wireless TV dashboard."
role: "Systems & Monitoring Engineer"
org: "PT. Powerbrain Automasi Energi (for GIZ & Papua Dept. of Forestry)"
tags: ["Renewables", "Modbus TCP", "SMA", "Tailscale", "Grafana"]
featured: false
order: 2
---

Designed the monitoring topology, local data acquisition stack, and wireless TV dashboard for a hybrid solar PV and battery installation at the Department of Forestry and Environment of Papua Province (*Dinas Kehutanan dan Lingkungan Hidup Provinsi Papua*) in Jayapura, commissioned under GIZ (*Deutsche Gesellschaft für Internationale Zusammenarbeit*).

I handled the monitoring system and dashboard work remotely without going to Jayapura myself, and also ended up helping the on-site team remotely troubleshoot their ATS (Automatic Transfer Switch) panel wiring during commissioning.

### System & Monitoring Stack

The plant runs an 8 kW SMA Sunny Tripower Smart Energy hybrid inverter paired with an SMA Energy Meter and a 16.6 kWh BYD Battery-Box Premium HVM battery bank. Inside the solar plant building, an Intel NUC mini PC running Rocky Linux 9 polls the inverter over the local LAN via Python and Modbus TCP, storing telemetry locally in PostgreSQL 14 so logging stays resilient even if internet connectivity drops.

<figure>
  <img src="/images/projects/giz-jayapura/system-topology.jpg" alt="System topology connecting the battery, hybrid inverter, mini PC, and router in the solar plant building over internet to a Chromecast and TV display at the government office" />
  <figcaption>High-level topology between the solar plant building (inverter, mini PC, router) and the TV display at the main office.</figcaption>
</figure>

### Wireless TV Dashboard

Since the solar plant building and the main government office are separate, we linked the on-site mini PC and a Chromecast with Google TV at the main office over a Tailscale VPN mesh through a 4G router at the plant. The office TV runs a custom Grafana kiosk dashboard via the TV Bro browser, showing live generation (W), total energy produced (kWh), estimated CO2 reduction, and electricity cost savings.

<figure>
  <img src="/images/projects/giz-jayapura/tv-dashboard.jpg" alt="Mounted TV display at Dinas Kehutanan Jayapura showing the live PLTS Atap Grafana dashboard with power output, kWh, CO2 reduction, and cost savings" />
  <figcaption>Live Grafana TV dashboard installed at the Papua Department of Forestry office in Jayapura (June 2023).</figcaption>
</figure>
