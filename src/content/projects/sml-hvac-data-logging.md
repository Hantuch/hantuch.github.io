---
title: "SML HVAC Chiller Data Logging Pilot"
year: 2022
summary: "Modbus RTU telemetry and BAS-bridging pilot for Trane UC800 commercial HVAC chillers with cloud JSON API."
role: "Hardware & Field Engineer"
org: "PT. Powerbrain Automasi Energi (for PT Sinarmas Land)"
tags: ["Modbus RTU", "HVAC", "Trane UC800", "API", "IoT"]
featured: false
order: 4
---

Built and deployed a pilot HVAC chiller telemetry system for PT Sinarmas Land at their Green Office Park 6 / MyRepublic Plaza building in BSD City, Tangerang. What started as a straightforward data logger install turned into a multi-visit integration project spanning August to October 2022 across the building team, Trane, and the building automation (BAS) vendor.

### Interfacing with Trane UC800 & BAS Coexistence

- **Locked Protocol Discovery:** Initial field attempts to read the **Trane Tracer UC800** chiller controller failed because Modbus RTU was not enabled on the LINK port by default and required Trane's proprietary **Tracer TU Service Tool** to reconfigure.
- **Validation with Trane:** Collaborated on-site with Trane's control engineer to enable Modbus RTU (`19200 baud, Even parity, 1 stop bit`) on a test chiller, interfaced Powerbrain's **USR-N510** gateway, scanned registers with CAS Modbus Scanner and `pymodbus`, and verified live readings (chilled water setpoint, evaporator/condenser water temperatures, refrigerant pressures, compressor currents, and operating modes) against the chiller's **AdaptiView** display.
- **BAS Command Bridging:** Enabling Modbus RTU on the UC800 disrupted the existing BAS automated start/stop link. Coordinated with Sinarmas Land and the BAS vendor so our gateway + SBC panel sat in the middle, handling continuous Modbus RTU telemetry acquisition while forwarding BAS control commands so building operations kept working normally.

<figure>
  <img src="/images/projects/sml-hvac/deployment-diagram.png" alt="Deployment diagram connecting Trane UC800 chiller over RS-485 to Powerbrain panel, building router, cloud, and client JSON API" />
  <figcaption>Deployment architecture from the Trane UC800 chiller room over RS-485 to the Powerbrain panel, building network, cloud, and JSON API.</figcaption>
</figure>

### Deployment & Data Pipeline

- Installed a sealed wall-mounted panel box housing the **USR-N510** RS-485 gateway, **MikroTik hAP lite** router, single-board computer, and DIN-rail power over the building's local network.
- Streamed structured chiller telemetry over MQTT to Powerbrain's cloud server and exposed a **JSON API** that Sinarmas Land's internal team used to build their own monitoring dashboard.

<figure>
  <img src="/images/projects/sml-hvac/panel-box.jpg" alt="Wall-mounted Powerbrain panel box with USR-N510 gateway, MikroTik hAP lite router, and single-board computer" />
  <figcaption>Installed wall-mounted panel box (USR-N510 RS-485 gateway, MikroTik hAP lite, and SBC) with Powerbrain seal.</figcaption>
</figure>

<figure>
  <img src="/images/projects/sml-hvac/mqtt-json-payload.jpg" alt="Live MQTT JSON payload showing condenser and evaporator temperatures, flow status, and refrigerant pressures" />
  <figcaption>Live MQTT JSON telemetry payload verified on-site during final commissioning (October 2022).</figcaption>
</figure>

### Outcome

Delivered the full telemetry and API pipeline end-to-end, with Sinarmas Land's team building a dashboard on top of the data. The panel ran unattended as a pilot for roughly 2 to 3 years before the project wound down without expanding commercially beyond the initial site.
