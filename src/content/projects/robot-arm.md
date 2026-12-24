---
title: "Robot Arm: Kinematics, Simulation & a 3-DoF Pick-and-Place Build"
summary: "Modelled a 6-DoF Stäubli TX2-40 (DH table, inverse kinematics, Jacobian, singularities) and built a 3-DoF pick-and-place arm."
date: "2023-06-01"
period: "Spring 2023"
context: "Course: Introduction to Robotics"
category: "Robotics"
order: 2
featured: true
tags: ["Kinematics", "Denavit–Hartenberg", "Inverse kinematics", "Jacobian", "SolidWorks", "MATLAB"]
cover: "../../assets/projects/robot-arm.jpg"
coverAlt: "White 3D-printed robot arm on a rotating base"
gallery:
  - { src: "../../assets/projects/robot-arm-2.jpg", alt: "Robot arm on a lab desk" }
  - { src: "../../assets/projects/robot-arm-cad.png", alt: "SolidWorks model of the 6-DoF arm used for simulation" }
  - { src: "../../assets/projects/robot-arm-dh.png", alt: "Denavit–Hartenberg parameter table of the 6-DoF arm" }
  - { src: "../../assets/projects/robot-arm-ik.png", alt: "Hand derivation of the inverse kinematics with the frame assignment" }
links:
  - { label: "GitHub", url: "https://github.com/Sajad-Ghadiri/Analysis-simulation-and-control-of-a-6-DOF-robot" }
---

<!-- TODO: confirm — are the 6-DoF Stäubli analysis and the 3-DoF physical arm the same course project? -->

## Analysis of a 6-DoF industrial robot

- Modelled the **Stäubli TX2-40** in **SolidWorks** and extracted the inertia of each link.
- Drew the kinematic diagram, built the **Denavit–Hartenberg** table and the transformation matrices.
- Solved **inverse kinematics** analytically and geometrically, derived the **Jacobian** and analysed **singularities**.
- Derived the **dynamic model** (inertia matrix D(q), Coriolis terms from Christoffel symbols, gravity vector G(q)) and implemented it in MATLAB, together with Euler-angle and **quaternion** orientation conversions.

## 3-DoF pick-and-place arm

In the same robotics course our group designed, built and programmed a 3-DoF pick-and-place arm.
<!-- TODO: actuators, controller board, what it picks, accuracy. -->
