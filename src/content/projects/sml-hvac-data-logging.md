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

The first hurdle was that Trane's UC800 controller LINK port did not have Modbus RTU enabled by default. Reconfiguring it required Trane's proprietary Tracer TU Service Tool, so we worked on-site with Trane's control engineer to turn on Modbus RTU (`19200 baud, Even parity, 1 stop bit`) on a test chiller. From there we hooked up Powerbrain's USR-N510 logger, scanned the registers with CAS Modbus Scanner and a quick `pymodbus` script, and checked the values (chilled water setpoint, evaporator and condenser water temperatures, refrigerant pressures, and compressor parameters) against the chiller's AdaptiView display.

Once Modbus RTU was enabled, though, it interrupted the building BAS's automated on/off control. After a round of talks between Sinarmas Land, Trane, and the BAS vendor, we put our logger panel in the middle so it could handle both Modbus RTU data collection and forward commands for the BAS.

<figure>
  <img src="/images/projects/sml-hvac/deployment-diagram.png" alt="Deployment diagram connecting Trane UC800 chiller over RS-485 to Powerbrain panel, building router, cloud, and client JSON API" />
  <figcaption>Deployment diagram from the Trane UC800 chiller room over RS-485 to the Powerbrain panel, building network, cloud, and JSON API.</figcaption>
</figure>

### Deployment & Data Pipeline

For the final install, we mounted a sealed panel box with the USR-N510 RS-485 gateway, a MikroTik hAP lite router, and a single-board computer hooked into the building network. Telemetry was sent over MQTT to Powerbrain's cloud server and exposed via a JSON API.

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
