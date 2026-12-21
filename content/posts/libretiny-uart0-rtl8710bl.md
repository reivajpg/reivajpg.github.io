---
title: "Root cause of a silent UART: the LibreTiny RX regression on the RTL8710BL"
date: 2026-12-19T08:00:00Z
image: https://opengraph.githubassets.com/1/libretiny-eu/libretiny
categories: ["firmware", "debugging", "RTL8710BL"]
featured: true
draft: false
---

[Versión en español →](/posts/libretiny-uart0-rtl8710bl-es)

Some faults are stubborn because everything looks right: the code compiles, the port opens, you transmit and the other end replies… but you don't receive a single byte. That is what happened to me while bringing ESPHome to the AEH-W4G2 Wi-Fi module of a Daitsu air conditioner: UART0 transmitted perfectly and reception was completely dead.

## Ruling out suspects

The first step was to separate hardware from software. The same module, running its original firmware, communicated without any problem over RS-485 with the split unit's board, so the transceiver and the wiring were fine. With a logic analyzer I confirmed that the frames were physically reaching the RTL8710BL's RX pin. The problem was inside: the peripheral was not delivering the data to the firmware.

Then I compared versions. With LibreTiny 1.12 reception worked; with 1.13 and 1.14, it did not. That narrowed the fault down to a regression between versions, not to my component.

## The root cause

Reviewing the `realtek-ambz` initialization code, I found the incorrect order: `SerialClass::begin()` enables UART0 reception and the `RUART_IER_ERBI` interrupt, but then calls `UART_Init()`, which reinitializes the peripheral and leaves RX disabled. The result is exactly the observed symptom: TX alive, RX silent, with no visible errors.

The fix is to re-enable RX and the ERBI interrupt after initialization, in the correct order. I verified it on real hardware: with the patch, the module started receiving the split unit's frames again and bidirectional control was working.

## Independent confirmation

I opened issue [libretiny#470](https://github.com/libretiny-eu/libretiny/issues/470) with the complete diagnosis and the proposed fix. Shortly afterwards, another user confirmed the same fault on a Hitachi unit with the same SoC and validated both the cause and the solution. That confirmation on different hardware is the best proof that it was not a quirk of my installation.

Until the fix is integrated upstream, my [AEH-W4G2-ESPHome](https://github.com/reivajpg/AEH-W4G2-ESPHome) project includes the correction inside the component, so anyone using it today won't run into the fault.

The lesson I take away, which also applies to electrical panels and industrial automation: when a peripheral "half works", suspect the initialization order before the wiring. And document the root cause with evidence; a good report turns a fault that took days into a fix of a few lines.

If you work with the RTL8710B family and your UART transmits but does not receive, start there: check what gets initialized after reception is enabled. You will save yourself the days it took me to narrow down the fault.
