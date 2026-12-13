---
title: "Goblet Squat Biomechanics & OpenSim Automation Pipeline"
year: 2025
summary: "Within-subject Vicon motion capture and OpenSim musculoskeletal analysis of goblet squat depth and load, automated across 27 trials in Python."
role: "Coursework Project (BIOM9541)"
org: "UNSW Graduate School of Biomedical Engineering"
tags: ["Biomechanics", "OpenSim", "Vicon", "Python", "Motion Capture"]
featured: true
order: 0
---

Individual project for **BIOM9541 Mechanics of the Human Body** (Term 3, 2025) at UNSW: *"Depth and Load Effects on Goblet Squat Mechanics: A Within-Subject Analysis."*

The study looked at how squat depth and external load affect hip and knee joint moments and peak activation of the gluteus maximus, vastus, and biceps femoris during front-loaded goblet squats.

### Experiment & Data Collection

- **Design:** Single-subject repeated-trial setup across 3 depths (shallow: 0 to 90 deg, medium: 90 to 110 deg, deep: 110 to 135 deg knee flexion) and 3 dumbbell loads (2.5 kg, 5.0 kg, 7.5 kg), 3 repetitions each (27 trials total).
- **Capture:** Recorded with a Vicon Nexus system at 200 Hz (16 lower-limb + 3 torso Plug-in-Gait markers) and dual force plates at 1000 Hz, with one foot on each plate. Marker trajectories were inspected in Mokka before processing.

<figure>
  <img src="/images/projects/goblet-squat-opensim/mocap-calibration.jpg" alt="Static motion capture calibration trial with Plug-in-Gait markers in the Vicon lab" />
  <figcaption>Static calibration trial of a handsome subject with 19 Plug-in-Gait markers in the UNSW Vicon motion capture lab.</figcaption>
</figure>

### OpenSim Pipeline & Python Automation

Instead of running all 27 trials manually through the OpenSim GUI, I scaled a modified **Gait2345** model and built a Python/Jupyter batch pipeline (OpenSim API, SciPy, Pandas, Matplotlib) to automate the workflow:

- Gap-filling raw `.trc` marker trajectories with SciPy and running batch Inverse Kinematics (IK).
- Splitting continuous recordings into individual squat cycles and converting Mokka force-plate exports into synchronized OpenSim `.mot` and `.xml` files.
- Batch-running Inverse Dynamics (ID), Residual Reduction Algorithm (RRA), Computed Muscle Control (CMC), and muscle/joint analysis across all 27 trials.

<figure>
  <img src="/images/projects/goblet-squat-opensim/squat-opensim-comparison.jpg" alt="Side-by-side comparison of real goblet squat trials and OpenSim Gait2345 skeleton models across shallow, medium, and deep squats" />
  <figcaption>Real trial frames (left) paired with scaled OpenSim Gait2345 reconstructions (right) for shallow, medium, and deep goblet squats.</figcaption>
</figure>

### Key Takeaways

- Hip joint moments scaled strongly with load across all depths (`r = 0.95` to `0.998`), while knee moments showed weaker or inconsistent load scaling at these lighter weights.
- Gluteus maximus and vastus peak activations increased clearly with squat depth, whereas biceps femoris activation changed little across conditions.
- Full analysis notebooks, raw/processed data, plots, and the final report are on [GitHub (Hantuch/BIOM9541-final)](https://github.com/Hantuch/BIOM9541-final).
