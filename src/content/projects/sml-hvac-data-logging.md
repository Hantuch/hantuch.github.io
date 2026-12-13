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

We built and deployed a pilot HVAC chiller data acquisition system for PT Sinarmas Land at a commercial office building in BSD City, Tangerang. Originally it was only meant as a simple audit and an attempt to digitally interface with their chiller, however it turned into a multi-visit project spanning August to October 2022 involving the building manager, Trane, and the BAS vendor.

### Interfacing with Trane UC800 & BAS

- **Modbus RTU Setup:** Trane's UC800 controller LINK port was not configured with Modbus RTU by default and had to be enabled using Trane's proprietary Tracer TU Service Tool.
- **Validation with Trane:** Collaborated on-site with Trane's control engineer to enable Modbus RTU (`19200 baud, Even parity, 1 stop bit`) on a test chiller, interfaced Powerbrain's USR-N510 logger, and validated readings (chilled water setpoint, evaporator/condenser water temperatures, refrigerant pressures, and compressor parameters) using CAS Modbus Scanner and a custom `pymodbus` script against the chiller's AdaptiView display.
- **BAS Bridging:** Enabling Modbus RTU on the UC800 interrupted the building BAS automated on/off communication. Coordinated with Sinarmas Land and the BAS vendor so our logger panel handled both Modbus RTU telemetry collection and command forwarding for the BAS.

<figure>
  <img src="/images/projects/sml-hvac/deployment-diagram.png" alt="Deployment diagram connecting Trane UC800 chiller over RS-485 to Powerbrain panel, building router, cloud, and client JSON API" />
  <figcaption>Deployment diagram from the Trane UC800 chiller room over RS-485 to the Powerbrain panel, building network, cloud, and JSON API.</figcaption>
</figure>

### Deployment & Data Pipeline

- Installed a sealed wall-mounted panel box containing the USR-N510 RS-485 gateway, MikroTik hAP lite router, and single-board computer connected to the building network.
- Streamed chiller telemetry via MQTT to Powerbrain's cloud server and exposed it through a JSON API.

<figure>
  <img src="/images/projects/sml-hvac/panel-box.jpg" alt="Wall-mounted Powerbrain panel box with USR-N510 gateway, MikroTik hAP lite router, and single-board computer" />
  <figcaption>Installed wall-mounted panel box (USR-N510 RS-485 gateway, MikroTik hAP lite, and SBC) with Powerbrain seal.</figcaption>
</figure>

<figure>
  <img src="/images/projects/sml-hvac/mqtt-json-payload.jpg" alt="Live MQTT JSON payload showing condenser and evaporator temperatures, flow status, and refrigerant pressures" />
  <figcaption>Live MQTT JSON telemetry payload verified on-site during final commissioning (October 2022).</figcaption>
</figure>

### Outcome

We managed to deliver the needed telemetry to our client in the form of an API, with data validity confirmed by their team and used for a dashboard showcase. The pilot did not continue beyond the initial site, though the system was kept running unattended for roughly 2 to 3 years (current status unknown).
