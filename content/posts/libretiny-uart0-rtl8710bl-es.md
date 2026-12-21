---
unlisted: true
title: "Causa raíz de un UART mudo: la regresión RX de LibreTiny en el RTL8710BL"
date: 2026-12-19T08:00:00Z
image: https://opengraph.githubassets.com/1/libretiny-eu/libretiny
categories: ["firmware", "debugging", "RTL8710BL"]
featured: true
draft: false
---

[English version →](/posts/libretiny-uart0-rtl8710bl)
Hay fallos que se resisten porque todo parece correcto: el código compila, el puerto abre, transmites y el otro extremo responde… pero tú no recibes ni un byte. Eso me pasó llevando ESPHome al módulo Wi-Fi AEH-W4G2 de un aire acondicionado Daitsu: UART0 transmitía perfectamente y la recepción estaba completamente muerta.

## Descartando sospechosos

Lo primero fue separar hardware de software. El mismo módulo, con su firmware original, comunicaba sin problema por RS-485 con la placa del split, así que el transceptor y el cableado estaban bien. Con un analizador lógico confirmé que las tramas llegaban físicamente al pin RX del RTL8710BL. El problema estaba dentro: el periférico no entregaba los datos al firmware.

Después comparé versiones. Con LibreTiny 1.12 la recepción funcionaba; con 1.13 y 1.14, no. Eso acotaba el fallo a una regresión entre versiones, no a mi componente.

## La causa raíz

Revisando el código de inicialización de `realtek-ambz` encontré el orden incorrecto: `SerialClass::begin()` habilita la recepción de UART0 y la interrupción `RUART_IER_ERBI`, pero después llama a `UART_Init()`, que reinicializa el periférico y deja RX deshabilitado. El resultado es exactamente el síntoma observado: TX vivo, RX silencioso, sin errores visibles.

La corrección consiste en re-habilitar RX y la interrupción ERBI después de la inicialización, en el orden correcto. La verifiqué en hardware real: con el parche, el módulo volvió a recibir las tramas del split y el control bidireccional quedó funcionando.

## Confirmación independiente

Abrí el issue [libretiny#470](https://github.com/libretiny-eu/libretiny/issues/470) con el diagnóstico completo y el arreglo propuesto. Poco después, otro usuario confirmó el mismo fallo en un equipo Hitachi con el mismo SoC y validó tanto la causa como la solución. Esa confirmación en hardware distinto es la mejor prueba de que no era un caso particular de mi instalación.

Mientras el arreglo se integra aguas arriba, mi proyecto [AEH-W4G2-ESPHome](https://github.com/reivajpg/AEH-W4G2-ESPHome) incluye la corrección dentro del componente, así que quien lo use hoy no tropieza con el fallo.

La lección que me llevo, aplicable también a cuadros y automatización industrial: cuando un periférico «medio funciona», sospecha del orden de inicialización antes que del cableado. Y documenta la causa raíz con evidencia; un buen informe convierte un fallo de días en una corrección de líneas.

Si trabajas con la familia RTL8710B y tu UART transmite pero no recibe, empieza por ahí: revisa qué se inicializa después de habilitar la recepción. Te ahorrarás los días que a mí me costó acotar el fallo.
