---
title: "PJB Muara Karang Multi-Site Inverter Data Logging"
year: 2022
summary: "Centralized telemetry across 5 solar inverter sites engineered to coexist alongside existing third-party loggers."
role: "Project Manager & Systems Design"
org: "PT. Powerbrain Automasi Energi (for PT PLN Nusantara Power, formerly PJB)"
tags: ["Industrial IoT", "Solar", "Data Logging", "Embedded"]
featured: false
order: 3
---

Planned, designed, and deployed a multi-site inverter data acquisition system at Unit Pembangkitan Muara Karang (UPMKR), PT Pembangkitan Jawa-Bali (now PT PLN Nusantara Power), delivered with PT Powerbrain Automasi Energi under PT ASCO Prima Surya.

I worked on this project with my colleague [Nathaniel Nicholas](https://www.linkedin.com/in/nathaniel-nicholas/). I was the project manager, leading the system design (topology, design choices, and the passive RS-485 sniffing approach) and overseeing on-site installation and commissioning across the plant. Nathan was the software engineer and built the core Python logging software and PostgreSQL database, with me chipping in occasionally.

The system collects PV performance metrics (yield, AC/DC voltage and current, active/reactive power, internal temperature, and MPPT channels) from 10 Sungrow inverters spread across 5 sites (3 models: SG33CX, SG20RT, and SG40CX) into a single on-premise PostgreSQL database at the plant's main office over the plant's local network.

### Hardware & Coexistence

Each site already had third-party loggers (SolarLog and Sungrow WiFi / WiNet-S / EyeM4 dongles) attached to the inverters on the same RS-485 bus:

- A gateway logger (USR-N510) was installed in parallel with the inverter and existing SolarLog using an RS-485 junction connector (SPL-42), while the Sungrow dongle remained connected on the same RS-485 network.
- Rather than polling the inverters directly and colliding with the existing loggers, the logging submodule passively reads the RS-485 traffic between the Sungrow dongle and the inverter, parses the frames, and writes the decoded values to the database.

<figure>
  <img src="/images/projects/pjb-muara-karang/rs485-wiring.png" alt="General hardware wiring schematic showing gateway logger connected in parallel with SolarLog, inverter, and dongle over RS-485" />
  <figcaption>General RS-485 parallel tap wiring between the gateway logger, existing SolarLog, Sungrow inverter, and dongle.</figcaption>
</figure>

<figure>
  <img src="/images/projects/pjb-muara-karang/network-topology.png" alt="Sanitized multi-site network topology connecting 5 solar inverter sites via USR-N510 RS-485 gateways and plant LAN switches to an on-premise server" />
  <figcaption>Sanitized multi-site network topology across 5 PV sites (USR-N510 RS-485-to-Ethernet gateways over the plant LAN to the on-premise server).</figcaption>
</figure>

### Software & Database

- **Python 3.11 Logger:** Built by Nathan using minimal third-party libraries (`pymodbus`, `psycopg2`, `schedule`, `pendulum`), running periodic submodules automatically via Windows Task Scheduler.
- **Config-Driven:** Sites, devices, protocol handlers (`Modbus` / `EyeM4`), and services are configured via `config.ini` so new devices can be added without modifying the Python scripts.
- **PostgreSQL 14 + TimescaleDB:** Stores raw converted readings (`raw_log`), a read-only view (`sungrow_data`) covering 24 inverter parameters, and 10-minute daily/monthly power yield tables (`sungrow_power_yield`).

### Outcome

With this system, the client retained their own data sovereignty locally while keeping existing third-party loggers untouched, supporting their broader effort to integrate telemetry across their solar plants into a single unified control room at their HQ in Surabaya.
