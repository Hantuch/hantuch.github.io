---
title: "Cleft Sintesa (PIMNAS 2019)"
year: 2019
summary: "Low-cost 3D face and cleft lip reconstruction pipeline for silicone surgical simulators, built with CCC RSCM-FKUI."
role: "Hardware Prototyping & Design"
org: "University of Indonesia × Cleft Craniofacial Center (CCC) RSCM-FKUI"
tags: ["Biomedical", "Hardware", "Prototyping", "PIMNAS"]
featured: false
order: 6
---

Cleft Sintesa was a student applied-technology project (PKM-T, Program Kreativitas Mahasiswa - Penerapan Teknologi) developed with the Cleft and Craniofacial Center (CCC) at RSCM-FKUI, Jakarta. Unlike pure lab prototypes, PKM-T requires building something directly for a real partner's workflow.

It was a 5-person multidisciplinary team at the University of Indonesia, advised by Dr.Eng. Radon Dhelika. Rendi Chevi led the vision and technical direction, Refanka Nabil Assalam and Yolanda Natalia handled the pitching and coordination, Nurchalis Rasyid bridged the clinical side from the Faculty of Medicine, and I worked as the hardware and technical guy on prototyping, mechanical design, and device packaging.

### The Clinical Problem

Plastic surgeons at CCC RSCM use physical silicone cleft lip simulators to practice reconstructive procedures before operating on infants. Producing accurate molds for those simulators was difficult with existing methods:

- **CT/MRI scans** are expensive, expose infants to unnecessary radiation, and require external engineering support to convert scans into printable models.
- **Double-impression casting** is obtrusive (applying impression material directly to an infant's face intraoperatively), has low precision, forces doctors to wait for surgical cases, and produces molds that wear out after around 20 uses.
- **Commercial 3D cameras** (such as VECTRA H1) avoid radiation but rely on expensive specialized hardware and proprietary software.

The project originally started in our 2018 proposal as a Raspberry Pi-based 3D facial age-progression concept, then pivoted into a practical, low-cost 3D reconstruction pipeline specifically for fabricating cleft lip surgical simulator molds.

### What We Built

We put together a 3-stage pipeline built around off-the-shelf components and open-source software:

1. **Multi-view Image Capture & Orientation Tracker:** Instead of a dedicated 3D scanner, we captured at least 5 viewpoints circularly around the patient's face at roughly 60 cm distance (-90°, -45°, 0°, +45°, and +90°) using a standard smartphone camera. To keep the capture angles accurate, I built a custom orientation tracker using an Arduino Nano, an MPU-6050 3-axis gyroscope/accelerometer, and a live OLED angle readout, housed in a 3D-printed enclosure mounted to the smartphone and tripod.
2. **3D Edge Modelling:** The multi-view photos were placed as angled 2D reference planes in Blender matching their tracked orientations. From there, the team constructed quad-based facial topology (edge loops for the eyes, nose, cheeks, and forehead, plus a separate custom mesh for the unilateral cleft lip region) by iteratively fitting vertex depths across views.
3. **Subdivision & 3D-Printed Mold:** The reconstructed mesh was refined using Catmull-Clark subdivision and 3D-printed into a physical cleft lip model and mold ready for silicone casting.

<figure>
  <img src="/images/projects/cleft-sintesa/hardware-setup.jpg" alt="3D-printed orientation tracker device mounted on a smartphone and tripod" />
  <figcaption>Custom 3D-printed orientation tracker (Arduino Nano, MPU-6050, OLED) mounted with the smartphone camera on a tripod.</figcaption>
</figure>

<figure>
  <img src="/images/projects/cleft-sintesa/multiview-blender.jpg" alt="Multi-view photo reference planes arranged around a 3D wireframe head mesh in Blender" />
  <figcaption>Multi-view reference planes positioned in Blender according to tracked capture angles for 3D edge modelling.</figcaption>
</figure>

### Validation & Outcome

- Tested first on an adult face, then on a real infant patient with a unilateral cleft lip at CCC RSCM (with parental consent).
- The 3D-printed prototype was evaluated qualitatively by plastic surgeons at CCC RSCM, who responded positively and requested follow-up work for surgical training and case planning.
- Awarded Kemenristekdikti PKM-T grant funding and selected as a **National Finalist at PIMNAS 2019**.
- Documented the pipeline in an unpublished manuscript: *"3D Face and Cleft Lip Reconstruction with Edge Modelling Method: An Initial Prototype"* (Rendi Chevi, Hanif Rachmadani, Refanka Nabil Assalam, Yolanda Natalia, Nurchalis Rasyid, and Radon Dhelika).

<figure>
  <img src="/images/projects/cleft-sintesa/cleft-3d-reconstruction.jpg" alt="Side, front, and three-quarter renders of the reconstructed unilateral cleft lip 3D model" />
  <figcaption>Reconstructed 3D model of a unilateral cleft lip case (side, front, and three-quarter views) ready for 3D printing and mold casting.</figcaption>
</figure>
