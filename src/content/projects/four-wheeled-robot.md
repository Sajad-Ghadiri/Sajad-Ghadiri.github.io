---
title: "Non-holonomic 4-Wheeled Robot: Analysis & Control"
summary: "Linearised a non-holonomic mobile robot, analysed stability and minimal realisation, and designed state-feedback control with full- and reduced-order observers."
date: "2023-01-15"
period: "Fall 2022"
context: "Course: Modern Control · final project · team project"
category: "Control"
order: 3
featured: true
tags: ["State space", "Linearisation", "Kalman decomposition", "Observers", "MATLAB", "Simulink"]
cover: "../../assets/projects/four-wheeled.png"
coverAlt: "Model of a four-wheeled mobile robot"
gallery:
  - { src: "../../assets/projects/four-wheeled-diagram.png", alt: "Block diagram of the four-wheeled robot model" }
  - { src: "../../assets/projects/four-wheeled-full-observer.png", alt: "Simulink model: state feedback with a full-order observer" }
  - { src: "../../assets/projects/four-wheeled-reduced-observer.png", alt: "Simulink model: state feedback with a reduced-order observer" }
links:
  - { label: "GitHub", url: "https://github.com/Sajad-Ghadiri/Analysis-of-non-holonomic-4-wheeled-robot" }
---

- **Modelling:** derived and **linearised** the robot's nonlinear dynamics.
- **Analysis:** checked internal and BIBO stability, performed the **Kalman decomposition** and found a **minimal realisation**.
- **Control:** designed a **state-feedback controller**, **full-order and reduced-order observers**, and **static and dynamic pre-compensators** for reference tracking, all in MATLAB & Simulink.
