---
title: "Wireless ESP-32 EMG Signal Processing Board"
year: 2021
summary: "Bachelor thesis: modified 4-layer OpenBCI Cyton PCB with ESP-32 wireless breakout for surface EMG acquisition."
role: "B.Eng. Thesis"
org: "University of Indonesia, Electrical Engineering (Biomedical)"
tags: ["Biomedical", "EMG", "ESP32", "PCB", "Signal Processing"]
featured: true
order: 5
---

Bachelor of Engineering thesis at the Department of Electrical Engineering (Biomedical specialization), University of Indonesia, advised by Dr. Basari, S.T., M.Eng.: *"Design of Wireless ESP-32-Based Processing Board for EMG Signal Analysis."*

The thesis proposed a hardware modification to the open-source **OpenBCI Cyton** biosensing board (TI ADS1299 8-channel 24-bit ADC + PIC32MX250F128B MCU), replacing its discontinued RFDuino RFD22302 Bluetooth module with a widely available Espressif **ESP-32** module.

### PCB Modification & Fabrication

- **Modular ESP-32 Breakout:** Removed the RFD22302 module from the original 4-layer OpenBCI Cyton layout (`61.4 mm x 61.4 mm` octagon with star grounding) in **DesignSpark PCB 9.0** and routed a 2-pin power header (3.3V / GND) and 4-pin UART header (Rx/Tx) to connect an external Wemos D1 Mini ESP-32 breakout board.
- **Power & BOM Updates:** Replaced the 3.3V regulator (`MCP1754T-3302E/OT`, 150 mA max) with a `MIC5219-3.3YM5-TR` (500 mA max) to supply the ESP-32 consistently, and sourced drop-in Mouser substitutes for unavailable SMD components.
- **Fabrication:** Exported Gerbers and BOM (74 parts) for 4-layer PCB manufacturing and SMD assembly through **ALLPCB**.

<figure>
  <img src="/images/projects/esp32-emg-board/pcb-layers.png" alt="4-layer PCB layout of the modified OpenBCI Cyton V3 ESP32 board" />
  <figcaption>Modified 4-layer OpenBCI Cyton PCB layout in DesignSpark PCB (top, power plane, star-ground plane, and bottom layers).</figcaption>
</figure>

<figure>
  <img src="/images/projects/esp32-emg-board/pcb-fabricated.jpg" alt="Front and back photos of the fabricated and SMD-assembled V3 ESP32 biosensing PCB" />
  <figcaption>Fabricated and SMD-assembled 4-layer board (front and back) from ALLPCB.</figcaption>
</figure>

### Firmware & Signal Processing

- **PIC32 Side:** Flashed the chipKIT bootloader via **PICkit3** and modified the OpenBCI 32-bit library to forward raw 24-bit Channel 1 samples (250 Hz) over UART (115200 baud) to the ESP-32.
- **ESP-32 Side:** Converts incoming 24-bit signed integers from the ADS1299 to 32-bit counts and millivolts, removes the -174 mV DC offset using a 2nd-order Butterworth IIR high-pass filter (0.5 Hz) and low-pass filter (60 Hz), and streams the signal wirelessly via Bluetooth Classic Serial.

### Testing & Comparison

- Tested with 3 surface electrodes on the forearm (*Extensor Carpi Ulnaris*, reference on the elbow) across 2 iterations, eliminating baseline ripple in the second iteration by fully resting the forearm on the table during relaxation.
- Clearly captured ±1 mV muscle contraction bursts and compared the raw unrectified waveform qualitatively against a SparkFun **MyoWare** muscle sensor, showing matching contraction/relaxation patterns with only minor differences in idle ambient noise.

<figure>
  <img src="/images/projects/esp32-emg-board/emg-test-setup.jpg" alt="Forearm EMG test setup with 3 gel electrodes connected to the custom V3 ESP32 board and Wemos D1 Mini" />
  <figcaption>Surface EMG acquisition setup on the Extensor Carpi Ulnaris with the custom board, Wemos D1 Mini ESP-32, and LiPo battery.</figcaption>
</figure>

<figure>
  <img src="/images/projects/esp32-emg-board/emg-waveform.png" alt="Filtered wireless surface EMG waveform showing a roughly plus-minus 1 mV forearm contraction burst" />
  <figcaption>Filtered wireless surface EMG recording from the second test iteration showing a ~1 mV contraction burst.</figcaption>
</figure>
