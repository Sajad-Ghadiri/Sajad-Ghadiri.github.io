---
title: "IoT Challenges: Power Optimisation & Packet Sniffing"
summary: "Polimi IoT course challenges: a duty-cycled ESP32 motion sensor with an energy budget, and network-traffic analysis by packet sniffing."
date: "2026-04-01"
period: "2026"
context: "Politecnico di Milano · Internet of Things"
category: "Embedded & IoT"
order: 10
tags: ["IoT", "ESP32", "ESP-NOW", "Deep sleep", "Wokwi", "Wireshark"]
links:
  - { label: "Challenge 1", url: "https://github.com/Sajad-Ghadiri/IoT-Challenge1-Optimization-Power-Consumption" }
  - { label: "Challenge 2", url: "https://github.com/Sajad-Ghadiri/IoT-Challenge2-Packet-Sniffing" }
---

## Challenge 1: a low-power smart-home motion sensor

- Built an **ESP32** sensor node in **Wokwi** that detects motion and measures illuminance, then reports to a sink node over **ESP-NOW** so the sink can switch the room lights.
- To save energy the node runs a **duty cycle**: it wakes up, senses, transmits and goes straight back to **deep sleep** (1.6 s).
- Estimated the energy of every state (deep sleep, sensing, idle, transmission at different power levels) from timings measured with `micros()`, computed the battery lifetime and proposed improvements.

## Challenge 2: packet sniffing

- Analysed captured **PCAP** traffic with **Wireshark** and our own Python and C++ scripts.

Team project with Fatemeh Kiani · Prof. Matteo Cesana.
<!-- TODO: battery lifetime result and Challenge 2 findings (which protocols: MQTT, CoAP?). -->
