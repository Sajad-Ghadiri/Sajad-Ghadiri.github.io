---
title: "Industrial Cold-Storage Facility: MIMO Control on a PLC"
summary: "Modelled a cold-storage refrigeration plant as a MIMO system, decoupled it, added feed-forward rejection of the heat load, and programmed it on a Kinco PLC."
date: "2022-06-01"
period: "Spring 2022"
context: "Course: Industrial Control · team project"
category: "Industrial Automation"
order: 7
tags: ["PLC", "Kinco K209EA", "MIMO", "Decoupling", "Feed-forward", "Simulink", "Ladder logic"]
cover: "../../assets/projects/cold-storage.png"
coverAlt: "Simulink MIMO model: compressor frequency and heat load driving evaporator temperature, condenser temperature and power"
gallery:
  - { src: "../../assets/projects/cold-storage-cycle.png", alt: "Refrigeration cycle of the facility: compressor, condenser, receiver, expansion valve and evaporator" }
  - { src: "../../assets/projects/cold-storage-feedforward.png", alt: "Feed-forward + feedback control loop in Simulink" }
  - { src: "../../assets/projects/cold-storage-response.png", alt: "Simulated closed-loop response with feed-forward + feedback control" }
  - { src: "../../assets/projects/cold-storage-ladder.png", alt: "Part of the PLC ladder program (timers and set/reset latches)" }
links:
  - { label: "GitHub", url: "https://github.com/Sajad-Ghadiri/Industrial-cold-storage-facility" }
---

## The plant

An industrial cold store keeps temperature and humidity in range with a refrigeration cycle (compressor, condenser, expansion valve, evaporator). We modelled it as a **MIMO process**: two inputs, the **compressor frequency** and the **heat load** (a disturbance), drive three outputs, the **evaporator temperature**, the **condenser temperature** and the **power** drawn. Each channel is a **first-order-plus-dead-time** model, for example −0.63 / (916 s + 1) from frequency to evaporator temperature.

## What I did

- Identified inputs and outputs and derived the **transfer functions** of every channel.
- **Decoupled** the MIMO system into SISO loops and tuned a PID controller on the main loop.
- Designed a **feed-forward controller**, G<sub>ff</sub>(s) = 0.38 (967 s + 1) / (799 s + 1), that cancels the effect of the measured heat load before it reaches the temperature, and compared feedback-only with feedback + feed-forward in **Simulink**.
- Drew the operating flowcharts, defined the PLC I/O map (start/stop, compressor, valves, fans, alarms) and programmed a **Kinco K209EA-50DX PLC** in ladder logic with timers and set/reset latches. Then simulated the storage process end to end.

Team project with Mohammad Barabadi.
