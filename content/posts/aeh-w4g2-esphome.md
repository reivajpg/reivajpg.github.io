---
title: "Local ESPHome control of the Hisense/Daitsu AEH-W4G2 Wi-Fi module, with no cloud"
date: 2026-12-18T08:00:00Z
image: https://raw.githubusercontent.com/reivajpg/AEH-W4G2-ESPHome/HEAD/docs/images/aeh-w4g2-pcb-front-case.jpg
categories: ["ESPHome", "Home Assistant", "hardware"]
featured: true
draft: false
---

[Versión en español →](/posts/aeh-w4g2-esphome-es)

Many Hisense and Daitsu split units come with an AEH-W4G2 Wi-Fi dongle that only works through the manufacturer's cloud (ConnectLife). If the server goes down, if they change the app, or if you simply don't want your air conditioner to depend on the internet, you lose remote control. My goal was the opposite: 100% local control from Home Assistant, without touching the unit's main board.

## What I found when I opened it

The module is built around an RTL8710BL SoC (AmebaZ family) with 1 MiB of flash. Before flashing anything, I did what I always do in the technical office: a complete backup. With `ltchiptool` I dumped the entire flash and the 256 bytes of eFuse, so the original firmware can always be restored.

The dump of the stock firmware (`S1798.6.03.08.CM`) let me reverse-engineer it without guessing: I confirmed the exact UART and RS-485 pins (`TX=PA23`, `RX=PA18`, `DE/RE=PA14`, 9600 8N1) and extracted the complete table of the Hisense `F4 F5 ... F4 FB` protocol, with its 55 fields. That table is what defines modes, setpoints, fan speeds and sensor readings.

## The problem I wasn't expecting

When I moved to ESPHome with LibreTiny, the unit transmitted but did not receive: UART0 TX worked and RX was completely silent. After days of diagnosis, I traced the root cause to a regression in LibreTiny v1.13/v1.14, where the initialization order leaves RX disabled. I documented it in issue [libretiny#470](https://github.com/libretiny-eu/libretiny/issues/470) and, in the meantime, included the fix inside my own component so the project works today, without waiting for anyone.

I also solved two practical flashing details: reliably entering download mode (`TX2` to GND on power-up) and a `ltchiptool` tweak for CH340 adapters that eliminates the `Timeout in read(1024)` error.

## Result

The repository contains the complete flashing guide, the analysis of the original firmware and a self-contained external ESPHome component. The result is bidirectional local control in Home Assistant, encrypted OTA updates and zero modifications to the air conditioner's board. It has been tested end to end on a real Daitsu DS-12KKD WIFI, including electrical calibration against a smart switch with metering.

If you have a Hisense or Daitsu with this dongle, you can replicate it by following the step-by-step guide: [github.com/reivajpg/AEH-W4G2-ESPHome](https://github.com/reivajpg/AEH-W4G2-ESPHome).

A note on safety: the process is reversible because the original dump is saved before touching anything. That is the difference between experimenting and doing engineering: there is always a documented way back.

## Running in Home Assistant

This is the Daitsu DS-12KKD WIFI unit it was tested on, and how the device looks once ESPHome exposes it in Home Assistant: climate control with modes, fan speeds and presets (boost, eco, sleep, quiet, +8 °C), plus sensors and configuration entities.

![Daitsu DS-12KKD WIFI indoor unit label](/images/post/aeh-w4g2-esphome/daitsu-ds12kkd-label.jpg)
*Daitsu DS-12KKD WIFI indoor unit.*

![Home Assistant climate card for the Daitsu AC](/images/post/aeh-w4g2-esphome/ha-climate.jpg)
*Climate card: setpoint, current temperature, mode and preset.*

![Fan modes in Home Assistant](/images/post/aeh-w4g2-esphome/ha-fan-modes.jpg)
*Fan modes: auto, low, medium, high, quiet and turbo.*

![Presets in Home Assistant](/images/post/aeh-w4g2-esphome/ha-presets.jpg)
*Presets: boost, eco, sleep, quiet and +8 °C.*

![Device entities in Home Assistant](/images/post/aeh-w4g2-esphome/ha-device-entities.jpg)
*Controls, sensors and configuration entities exposed by ESPHome.*
