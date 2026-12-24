---
title: "Automatic Vending Machine on a PLC"
summary: "Designed the discrete-event logic of a vending machine (payment, change, product dispensing with sensor confirmation) and implemented it in ladder logic on a Kinco PLC."
date: "2022-05-01"
period: "Spring 2022"
context: "Course: Industrial Control · team project"
category: "Industrial Automation"
order: 7
tags: ["PLC", "Discrete-event control", "Ladder logic", "Kinco Builder", "Sensors"]
cover: "../../assets/projects/vending-machine.png"
coverAlt: "Ladder-logic networks of the vending-machine PLC program"
gallery:
  - { src: "../../assets/projects/vending-machine-flowchart.png", alt: "Control flowchart (Persian labels): change calculation, motor command and product-drop check" }
links:
  - { label: "GitHub", url: "https://github.com/Sajad-Ghadiri/Analysis-simulation-and-control-of-an-automatic-vending-machine" }
---

- Studied the hardware of a real vending machine: **coin and note acceptors**, card reader, **proximity and optical sensors**, spiral motors with encoders and the cooling system. Then defined the machine's inputs, outputs and states.
- Designed the **discrete controller** as a flowchart: the user selects a product and pays, the controller computes the change and returns it, drives the selected **spiral motor**, and waits for the **optical drop sensor** to confirm the product has fallen; if not, it keeps turning.
- Mapped every input, output and memory bit to PLC addresses and programmed a **Kinco K209EA-50DX PLC** in **ladder logic** (set/reset latches per product, interlocks), then simulated the full vending cycle.

Team project with Mohammad Barabadi.
