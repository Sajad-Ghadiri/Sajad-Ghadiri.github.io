---
title: "Fuzzy PID Controller for a Wind Turbine"
summary: "Designed a fuzzy-PID controller for a wind turbine in MATLAB & Simulink: zero overshoot and about half the settling time of a classic PID."
date: "2023-01-01"
period: "Fall 2022"
context: "Course: Computational Intelligence · team project"
category: "Control"
order: 4
tags: ["Fuzzy logic", "PID", "Laplace", "Stability", "MATLAB", "Simulink"]
cover: "../../assets/projects/wind-turbine.png"
coverAlt: "Simulink models of the wind turbine under different scenarios: open loop, classic PID and fuzzy PID"
gallery:
  - { src: "../../assets/projects/wind-turbine-results.png", alt: "Time-domain comparison: no controller vs PID vs fuzzy PID" }
  - { src: "../../assets/projects/wind-turbine-kp-rules.png", alt: "Fuzzy rule table for the proportional gain Kp (error vs change of error)" }
links:
  - { label: "GitHub", url: "https://github.com/Sajad-Ghadiri/Wind-Turbine-PID-Fuzzy-Controller" }
---

- Derived the dynamic equations and the **transfer functions** via the Laplace transform.
- Analysed stability and designed a **fuzzy-PID controller**: a fuzzy inference system tunes **Kp, Ki and Kd** online from the error and its rate of change, using three 7×7 rule tables (NB … PB).
- Simulated the open loop, a classic PID and the fuzzy PID side by side in **Simulink**, and validated them **in the presence of disturbance and measurement noise**.

## Results

| Time-domain metric | No controller | Classic PID | Fuzzy PID |
|---|---|---|---|
| Delay time | 8 s | 6 s | **2 s** |
| Settling time | 42 s | 37 s | **20.5 s** |
| Peak overshoot | 33.8 % | 21.3 % | **0 %** |
| Steady-state error | 0.75 | 0 | **0** |

The fuzzy PID trades a slower rise (7.5 s vs 4.2 s) for **no overshoot** and **45 % shorter settling time** than the classic PID.

Team project with Mohammad Barabadi.
