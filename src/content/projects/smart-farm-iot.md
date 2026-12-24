---
title: "Smart Farm: IoT Monitoring System with a Custom PCB"
summary: "Built a sensor network for a smart farm (temperature, humidity, soil moisture, water flow, light) with Arduino + ESP8266, a live web dashboard and ThingsBoard, and designed its PCB in Altium."
date: "2021-07-15"
period: "Spring 2021"
context: "Course: Instrumentation · team project"
category: "Embedded & IoT"
order: 8
tags: ["IoT", "Arduino", "ESP8266", "Altium Designer", "PCB design", "ThingsBoard", "Python", "Proteus"]
cover: "../../assets/projects/smart-farm.png"
coverAlt: "3D render of the round smart-farm PCB designed in Altium"
gallery:
  - { src: "../../assets/projects/smart-farm-pcb.png", alt: "Two-layer PCB layout in Altium Designer" }
  - { src: "../../assets/projects/smart-farm-schematic.png", alt: "Circuit schematic of the sensor board" }
  - { src: "../../assets/projects/smart-farm-web.jpg", alt: "Our web server page showing live sensor readings" }
  - { src: "../../assets/projects/smart-farm-thingsboard.png", alt: "ThingsBoard dashboard with light and temperature gauges" }
  - { src: "../../assets/projects/smart-farm-simulink.png", alt: "Simulink real-time data generator used to test the pipeline" }
links:
  - { label: "GitHub", url: "https://github.com/Sajad-Ghadiri/Instrumentation-projects" }
---

A smart-farming system that measures the growing conditions of a field and shows them live, from the sensors to the dashboard to a manufacturable circuit board.

- **Sensors:** LM35DZ and **DHT11** (temperature and humidity), **YL-69** (soil moisture), **YF-S201** (water flow) and **BH1750** (light intensity).
- **Embedded:** an **Arduino Mega**, chosen over the Uno for its four UARTs and extra pins, reads the sensors and sends them as **JSON over serial** to an **ESP8266** Wi-Fi module, which publishes them to ThingsBoard. The circuit was first simulated in **Proteus**.
- **Real-time test data:** before the hardware was ready, a **MATLAB/Simulink** model generated realistic sensor streams (encoded as UINT32) to test the whole pipeline.
- **Visualisation:** a **Python** web server with an HTML/CSS/JavaScript page shows live readings, and the data is also published to a **ThingsBoard** IoT dashboard.
- **Hardware:** drew the schematic and routed a round two-layer **PCB in Altium Designer**, ready for fabrication.

Team project with Mostafa Hamidifard, Mohammad Barabadi and MohammadMahdi Malverdi.
