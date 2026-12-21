---
title: "Contributing to PicoLab: firmware and Web UI for an embedded multitool built on the RP2350"
date: 2026-12-14T08:00:00Z
image: https://raw.githubusercontent.com/CoretechR/PicoLab/HEAD/images/picolab.jpg
categories: ["RP2040", "firmware", "open source"]
featured: false
draft: false
---

[Versión en español →](/posts/picolab-firmware-ui-es)

PicoLab is an open-source embedded multitool built on Raspberry Pi's RP2350: a 4-channel oscilloscope, an 8-channel logic analyzer, an adjustable power supply, GPIO control, a data logger and UART, SPI and I2C bus masters. Everything is operated from a web interface served by the device itself over the USB link, with no software to install on the computer. It is exactly the kind of instrument I like to have on the bench: small, open and hackable.

## What I contributed

I worked on a fork and prepared a broad set of firmware and Web UI improvements, which I submitted to the project in [PR #4](https://github.com/CoretechR/PicoLab/pull/4). Among them:

- A **Servo Tester** for testing servos directly from the interface.
- **PWM curves with floating-point duty**, for finer control than the classic integer approach.
- **RAM and Flash optimizations**, critical on a microcontroller where the web interface itself lives in memory.
- **Live measurements** and improvements to the oscilloscope, logic analyzer and UART terminal.
- **Multi-tab Server-Sent Events**, so several browser tabs can share the state without stepping on each other.
- Continuous integration (CI) to build and verify the firmware on every change.

## What I learned from the process

Contributing to someone else's project demands a different discipline: it is not enough for it to work on your bench, it has to fit in with the maintainer's visual style and decisions. Max, PicoLab's author, appreciated the work and took the time to review and refine the new interface in search of consistency. That conversation is part of healthy open source: code, review and patience.

I also confirmed something I apply in industrial automation: in embedded systems, every kilobyte counts. Serving a complete web interface from an RP2350 means measuring, optimizing and giving up the non-essential, just as when sizing a panel or a PLC program.

The PR is still open awaiting review, and my fork with all the work is at [github.com/reivajpg/PicoLab](https://github.com/reivajpg/PicoLab). If you like bench electronics, PicoLab is worth a look: it is a real tool, built in the open.

For me, it is also a way of giving back to the community what I use every week: ESPHome, LibreTiny, PlatformIO and so many open libraries that make my work possible. Contributing code is also a way of learning in public.
