---
title: "Quadruped Robot with On-board Vision"
summary: "Designed, 3D-printed and programmed a 12-DoF quadruped that sees colours, edges and obstacles with an ESP32-CAM and walks around them."
date: "2023-08-01"
period: "2022 – 2023"
context: "B.Sc. thesis · Advisor: Dr. M. A. Khosravi"
category: "Robotics"
order: 1
featured: true
tags: ["Legged robots", "SolidWorks", "3D printing", "STM32", "ESP32-CAM", "OpenCV", "Path planning"]
cover: "../../assets/projects/quadruped.jpg"
coverAlt: "Twelve-servo quadruped robot with an ESP32-CAM board on its chassis"
gallery:
  - { src: "../../assets/projects/quadruped-2872.jpg", alt: "Quadruped robot on a lab balcony with the city behind" }
  - { src: "../../assets/projects/quadruped-2875.jpg", alt: "Quadruped robot in front of plants, side view" }
  - { src: "../../assets/projects/quadruped-2868.jpg", alt: "Quadruped robot on a lab desk" }
  - { src: "../../assets/projects/quadruped-2876.jpg", alt: "Quadruped robot, front view among plants" }
links:
  - { label: "GitHub", url: "https://github.com/Sajad-Ghadiri/Quadruped-Spider-Robots" }
---

## The problem

Wheeled robots stop at the first step or pile of debris. Legged robots can cross that terrain, but they are expensive and hard to build. For my B.Sc. thesis, together with **Mohammad Barabadi**, I set out to build a low-cost quadruped from scratch and give it enough vision to find its own way.

## What I built

- **Mechanics:** four legs with **3 degrees of freedom** each (12 servos), designed in **SolidWorks** and **3D-printed** in our lab.
- **Electronics:** an **STM32F** microcontroller drives the servos and gait; an **ESP32-CAM** streams images.
- **Software:** **Python + OpenCV** for colour detection, edge detection and obstacle detection, feeding a path-planning algorithm that steers the robot around obstacles.

## Results

<!-- TODO: add one or two numbers here — walking speed, max obstacle height, detection accuracy, cost in €, battery life. Numbers make this page 3× stronger. -->

The robot walks, detects coloured targets and obstacles in real time, and replans its path to avoid them.

## What I learned

<!-- TODO: one honest paragraph — what broke, what you would redo (e.g. servo torque limits, gait tuning, latency of the camera link). -->
