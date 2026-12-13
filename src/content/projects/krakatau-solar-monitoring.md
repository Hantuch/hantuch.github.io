---
title: "Krakatau Daya Listrik Solar Plant Monitoring"
year: 2023
summary: "Multi-site solar plant monitoring via Huawei FusionSolar OpenAPI, two remote pyranometer nodes, and a central Grafana TV dashboard."
role: "Software & Systems Engineer"
org: "PT. Powerbrain Automasi Energi (for PT. Krakatau Chandra Energy)"
tags: ["Renewables", "Python", "OpenAPI", "Modbus", "Grafana"]
featured: false
order: 1
---

Developed a multi-site solar plant monitoring system and central TV dashboard for PT Krakatau Chandra Energy (formerly PT Krakatau Daya Listrik) across their solar installations in Cilegon, Banten. The architecture is similar to the Jayapura GIZ monitoring setup, scaled up to combine telemetry from 12 solar sites and 2 remote pyranometer stations into a single central display.

### Data Acquisition & Remote Nodes

Rather than duplicating inverter logging hardware across all 12 sites, a Python logger running on a `systemd` timer pulls plant and device generation metrics directly from Huawei's FusionSolar OpenAPI and stores them in a local database on a central Intel NUC.

For live solar irradiance (`W/m²`), two remote field panels were deployed at separate plant sites, each containing an Orange Pi mini PC, a USR-N510 RS-485 gateway, and a Tenda 4G router inside a DIN-rail housing. Each remote node polls its pyranometer on a `systemd` schedule and feeds irradiance data back to the central NUC.

### Central TV Dashboard

The central Intel NUC drives a wall-mounted TV in the office running two Grafana dashboards: an overall summary view (daily and cumulative MWh yield, estimated CO2 reduction, cost savings, monthly and yearly yield charts, plus live irradiance from both pyranometers) and a per-site view breaking down live active power and yields across all 12 PV sites.

<figure>
  <img src="/images/projects/krakatau-solar/dashboard-overview.jpg" alt="KDL Solar Power Plant Grafana TV dashboard showing total yield, CO2 reduction, cost savings, monthly and yearly charts, and live irradiance from two pyranometers" />
  <figcaption>Plant-wide Grafana summary dashboard with cumulative yield, CO2 reduction, cost savings, and live irradiance from both remote pyranometers.</figcaption>
</figure>

<figure>
  <img src="/images/projects/krakatau-solar/dashboard-sites.jpg" alt="KDL Solar Power Plant Grafana TV dashboard showing live active power, daily yield, and total yield across 12 solar plant sites" />
  <figcaption>Per-site Grafana dashboard breaking down live active power, daily yield, and total yield across all 12 solar sites.</figcaption>
</figure>
