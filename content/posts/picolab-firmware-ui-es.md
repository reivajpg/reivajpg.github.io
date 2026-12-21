---
unlisted: true
title: "Contribuyendo a PicoLab: firmware y Web UI para una multitool embebida con RP2350"
date: 2026-12-14T08:00:00Z
image: https://raw.githubusercontent.com/CoretechR/PicoLab/HEAD/images/picolab.jpg
categories: ["RP2040", "firmware", "open source"]
featured: false
draft: false
---

[English version →](/posts/picolab-firmware-ui)
PicoLab es una multitool embebida de código abierto construida sobre el RP2350 de Raspberry Pi: osciloscopio de 4 canales, analizador lógico de 8 canales, fuente ajustable, control GPIO, registrador de datos y maestros de bus UART, SPI e I2C. Todo se maneja desde una interfaz web servida por el propio dispositivo a través del enlace USB, sin instalar software en el ordenador. Es exactamente el tipo de instrumento que me gusta tener en el banco: pequeño, abierto y hackeable.

## Qué aporté

Trabajé sobre un fork y preparé un conjunto amplio de mejoras de firmware y Web UI, que presenté al proyecto en el [PR #4](https://github.com/CoretechR/PicoLab/pull/4). Entre ellas:

- Un **Servo Tester** para probar servos directamente desde la interfaz.
- **Curvas PWM con duty en coma flotante**, para un control más fino que el entero clásico.
- **Optimizaciones de RAM y Flash**, críticas en un microcontrolador donde la propia interfaz web vive en memoria.
- **Mediciones en vivo** y mejoras en osciloscopio, analizador lógico y terminal UART.
- **Server-Sent Events multitab**, para que varias pestañas del navegador compartan el estado sin pisarse.
- Integración continua (CI) para compilar y verificar el firmware en cada cambio.

## Lo que aprendí del proceso

Contribuir a un proyecto ajeno obliga a otra disciplina: no basta con que funcione en tu banco, tiene que encajar con el estilo visual y las decisiones del mantenedor. Max, el autor de PicoLab, agradeció el trabajo y se tomó tiempo para revisar y retocar la interfaz nueva buscando consistencia. Esa conversación es parte del open source sano: código, revisión y paciencia.

También confirmé algo que aplico en automatización industrial: en sistemas embebidos, cada kilobyte cuenta. Servir una interfaz web completa desde un RP2350 exige medir, optimizar y renunciar a lo accesorio, igual que al dimensionar un cuadro o un programa de PLC.

El PR sigue abierto a la espera de revisión, y mi fork con todo el trabajo está en [github.com/reivajpg/PicoLab](https://github.com/reivajpg/PicoLab). Si te gusta la electrónica de banco, PicoLab merece un vistazo: es una herramienta real, construida en abierto.

Para mí, además, es una forma de devolver a la comunidad lo que uso cada semana: ESPHome, LibreTiny, PlatformIO y tantas librerías abiertas que hacen posible mi trabajo. Contribuir código es también una forma de aprender en público.
