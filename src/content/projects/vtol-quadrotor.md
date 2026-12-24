---
title: "VTOL Quadrotor: Modelling & PID Attitude/Altitude Control"
summary: "Derived the nonlinear dynamics of a quadrotor, linearised them, and tuned PID loops for roll, pitch, yaw and altitude with root locus, then tested them against disturbance, noise and the full nonlinear model."
date: "2021-12-01"
period: "2021"
context: "Team project · Amirkabir University of Technology"
category: "Control"
order: 5
tags: ["Quadrotor", "PID", "Root locus", "Linearisation", "Routh–Hurwitz", "MATLAB", "Simulink"]
cover: "../../assets/projects/vtol.png"
coverAlt: "Simulink block diagram: four PID loops for roll, pitch, yaw and altitude"
gallery:
  - { src: "../../assets/projects/vtol-z-step.png", alt: "Tuned altitude (z) step response in the Simulink scope" }
  - { src: "../../assets/projects/vtol-noise.png", alt: "Closed-loop response under disturbance and measurement noise" }
  - { src: "../../assets/projects/vtol-nonlinear.png", alt: "Nonlinear quadrotor model controlled by the linearly tuned PIDs, including x and y" }
links:
  - { label: "GitHub", url: "https://github.com/Sajad-Ghadiri/VTOL" }
---

<!-- TODO: which course was this (Linear Control?), and confirm the period. -->

## Modelling

- Compared VTOL aircraft types and chose the **quadrotor** for its mechanical simplicity.
- Defined the body and inertial frames and the transformation between them, then derived the **translational and rotational equations of motion** (Newton–Euler) and wrote them in **state-space** form.
- **Linearised** the model around hover, comparing feedback linearisation with standard linearisation, and checked stability with the **Routh–Hurwitz** criterion.

## Control

- Designed separate **PID controllers** for **roll (φ), pitch (θ), yaw (ψ) and altitude (z)**, tuning each with the **root locus** and checking settling time and steady-state error on the step response.
- Tested robustness against **input disturbances** and **measurement noise** on every channel.
- Finally applied the linearly tuned controllers to the **full nonlinear model**, first without and then with the x–y dynamics, to check that they still hold outside the linearisation point.

Team project with MohammadMahdi Malverdi, Danesh Abdollahi and Mohammad Barabadi.
