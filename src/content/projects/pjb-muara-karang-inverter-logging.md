---
title: "PJB Muara Karang Multi-Site Inverter Data Logging"
year: 2022
summary: "Centralized telemetry across 5 solar inverter sites engineered to coexist alongside existing third-party loggers."
role: "Systems Design & Project Lead"
org: "PT. Powerbrain Automasi Energi (for PT PLN Nusantara Power, formerly PJB)"
tags: ["Industrial IoT", "Solar", "Data Logging", "Embedded"]
featured: true
order: 3
---

Designed and deployed a multi-site inverter data acquisition system at Unit Pembangkitan Muara Karang (UPMKR), PT Pembangkitan Jawa-Bali (now PT PLN Nusantara Power), delivered with PT ASCO Prima Surya and PT Powerbrain Automasi Energi.

I worked on this with my colleague **Nathaniel Nicholas**: I designed the system topology and the passive RS-485 bus-sniffing approach, managed the project, and handled on-site installation and commissioning across the plant. Nathaniel built the core Python logging software and PostgreSQL database (with me chipping in occasionally on the software side).

The system collects PV performance telemetry (power yield, AC/DC voltages and currents, active/reactive power, internal temperature, and MPPT channels) from **10 Sungrow inverters across 5 sites** (SG33CX, SG20RT, and SG40CX) into an on-premise PostgreSQL database on the plant's local network.

### Hardware & Coexistence Approach

Each solar site already had third-party loggers (SolarLog and Sungrow WiFi / WiNet-S / EyeM4 dongles) connected to the inverters over RS-485. To avoid bus contention or disrupting the existing monitoring setup:

- Installed a gateway logger (USR-N510) in parallel with the inverter and existing SolarLog via an RS-485 junction connector (SPL-42), connected back to the plant's local network.
- Instead of competing for active Modbus master control, the logging service passively reads and decodes the RS-485 traffic exchanged between the existing Sungrow dongle and the inverter, translating raw frames into structured telemetry.

<figure>
  <img src="/images/projects/pjb-muara-karang/rs485-wiring.png" alt="General hardware wiring schematic showing gateway logger connected in parallel with SolarLog, inverter, and dongle over RS-485" />
  <figcaption>General RS-485 parallel tap wiring between the gateway logger, existing SolarLog, Sungrow inverter, and dongle.</figcaption>
</figure>

<figure>
  <img src="/images/projects/pjb-muara-karang/network-topology.png" alt="Sanitized multi-site network topology connecting 5 solar inverter sites via USR-N510 RS-485 gateways and plant LAN switches to an on-premise server" />
  <figcaption>Sanitized multi-site network topology across 5 PV sites (USR-N510 RS-485-to-Ethernet gateways over the plant LAN to the on-premise server).</figcaption>
</figure>

### Software & Database

- **Modular Python Service:** Built by Nathaniel Nicholas in Python 3.11 (`pymodbus`, `psycopg2`, `schedule`, `pendulum`), running as an automated background service via Windows Task Scheduler.
- **Config-Driven Setup:** Site definitions, device mappings, protocol handlers (Modbus / EyeM4), and service intervals are defined in `config.ini` so new inverters can be added without modifying code.
- **PostgreSQL 14 + TimescaleDB:** Stores raw converted readings (`raw_log`), a read-only view exposing 24 inverter parameters, and 10-minute aggregated daily/monthly power yield tables.

### Outcome

Gave the utility direct ownership of its solar generation telemetry in an internal on-premise database while keeping existing third-party loggers and cloud platforms running untouched.
