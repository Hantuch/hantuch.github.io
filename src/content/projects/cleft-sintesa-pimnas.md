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

Cleft Sintesa was a student applied-technology project (PKM-T, Program Kreativitas Mahasiswa - Penerapan Teknologi) developed in collaboration with the Cleft and Craniofacial Center (CCC) unit at RSCM-FKUI, Jakarta, with dr. Prasetyanugraheni Kreshanti, SpBP-RE(KKF) as our clinical partner. It was a 5-person multidisciplinary team at the University of Indonesia advised by Dr.Eng. Radon Dhelika, B.Eng., M.Eng. Rendi Chevi (Electrical Engineering, Biomedical) led the vision and technical direction, Refanka Nabil Assalam (Electrical Engineering, Telecommunications) and Yolanda Natalia (Industrial Engineering) handled pitching and coordination, Nurchalis Rasyid (Medicine / FKUI) bridged the clinical side, and I (Electrical Engineering, Biomedical) worked as the hardware and technical guy for prototyping, design, and fabrication.

### Clinical Problem

Cleft lip surgery is technically demanding with a high learning curve, so surgeons use a cleft lip simulator (a physical replica cast in silicone rubber) for surgical training and education before operating on real patients. Creating the physical molding for these simulators currently relies on:

- **CT-Scan and MRI**, which are expensive and expose patients to irradiation.
- **Double-impression technique**, an obtrusive non-imaging method where impression material is applied directly to the patient's facial, lip, and palate region during the beginning of the intraoperative phase.
- **Commercial 3D cameras** (such as VECTRA H1), which avoid CT irradiation but still require expensive imaging equipment and specialized software.

### What We Built

We proposed a low-cost 3D face reconstruction method for cleft lip simulator molding in 3 main steps:

1. **Multiple-view Image Acquisition:** Capturing the patient's whole face topology across at least 5 viewpoints (front, left/right side, and left/right sideway) circularly around the head using a standard smartphone camera (OnePlus One). To track camera orientation in degrees relative to the front view, I built a small orientation tracker using an MPU-6050 3-axis gyroscope sensor, Arduino Nano, and OLED display housed in a 3D-printed enclosure mounted to the smartphone and tripod.
2. **Edge Modelling:** Setting up each captured photo as a 2D reference plane in Blender rotated to its tracked orientation angle, then building a quad-based facial topology (eyes, nose, cheeks, forehead, and a separate custom topology for the cleft lip) by iteratively fitting vertex depths across viewpoints.
3. **Post-processing & 3D Printing:** Refining the low-resolution mesh with surface subdivision (Catmull-Clark) for a smoother, higher-resolution model ready to be 3D-printed as a cleft lip simulator molding.

<figure>
  <img src="/images/projects/cleft-sintesa/hardware-setup.jpg" alt="3D-printed orientation tracker device mounted on a smartphone and tripod" />
  <figcaption>Orientation tracker device (MPU-6050, Arduino Nano, OLED) mounted with the smartphone camera on a tripod.</figcaption>
</figure>

<figure>
  <img src="/images/projects/cleft-sintesa/multiview-blender.jpg" alt="Multi-view photo reference planes arranged around a 3D wireframe head mesh in Blender" />
  <figcaption>3D coordinate space setup in Blender with multi-view reference planes for edge modelling.</figcaption>
</figure>

### Validation & Outcome

- Tested on a topologically normal adult face first, then on a real infant patient with a unilateral cleft lip at CCC RSCM (with parental consent).
- 3D-printed the unilateral cleft lip model and molding as an initial prototype; qualitative evaluation by plastic surgeons at CCC yielded a favorable response and demand for follow-up R&D.
- Awarded Kemenristekdikti PKM-T grant funding and selected as a **National Finalist at PIMNAS 2019**.
- Unpublished manuscript: *"3D Face and Cleft Lip Reconstruction with Edge Modelling Method: An Initial Prototype"* (Rendi Chevi, Hanif Rachmadani, Refanka Nabil Assalam, Yolanda Natalia, Nurchalis Rasyid, and Radon Dhelika).

<figure>
  <img src="/images/projects/cleft-sintesa/cleft-3d-reconstruction.jpg" alt="Side, front, and three-quarter renders of the reconstructed unilateral cleft lip 3D model" />
  <figcaption>Final 3D model of a unilateral cleft lip patient (side, front, and three-quarter views).</figcaption>
</figure>
