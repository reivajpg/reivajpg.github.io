---
unlisted: true
title: "Control local con ESPHome del módulo Wi-Fi Hisense/Daitsu AEH-W4G2, sin nube"
date: 2026-12-18T08:00:00Z
image: https://raw.githubusercontent.com/reivajpg/AEH-W4G2-ESPHome/HEAD/docs/images/aeh-w4g2-pcb-front-case.jpg
categories: ["ESPHome", "Home Assistant", "hardware"]
featured: true
draft: false
---

[English version →](/posts/aeh-w4g2-esphome)
Muchos splits Hisense y Daitsu llevan un dongle Wi-Fi AEH-W4G2 que solo funciona a través de la nube del fabricante (ConnectLife). Si el servidor cae, si cambian la app o si simplemente no quieres que tu aire acondicionado dependa de internet, te quedas sin control remoto. Mi objetivo era el contrario: control 100% local desde Home Assistant, sin tocar la placa principal del equipo.

## Qué encontré al abrirlo

El módulo monta un SoC RTL8710BL (familia AmebaZ) con 1 MiB de flash. Antes de flashear nada hice lo que hago siempre en oficina técnica: copia de seguridad completa. Con `ltchiptool` volqué la flash entera y los 256 bytes de eFuse, de forma que el firmware original siempre se puede restaurar.

El volcado del firmware de serie (`S1798.6.03.08.CM`) me permitió hacer ingeniería inversa sin adivinar: confirmé los pines exactos de UART y RS-485 (`TX=PA23`, `RX=PA18`, `DE/RE=PA14`, 9600 8N1) y extraje la tabla completa del protocolo Hisense `F4 F5 ... F4 FB`, con sus 55 campos. Esa tabla es la que define modos, consignas, velocidades de ventilador y lecturas de sensores.

## El problema que no esperaba

Al pasar a ESPHome con LibreTiny, el equipo transmitía pero no recibía: UART0 TX funcionaba y RX estaba completamente mudo. Tras días de diagnóstico localicé la causa raíz en una regresión de LibreTiny v1.13/v1.14, donde el orden de inicialización deja RX deshabilitado. Lo documenté en el issue [libretiny#470](https://github.com/libretiny-eu/libretiny/issues/470) y, mientras tanto, incluí la corrección dentro de mi propio componente para que el proyecto funcione hoy, sin esperar a nadie.

También resolví dos detalles prácticos del flasheo: la entrada fiable en modo descarga (`TX2` a GND al alimentar) y un ajuste de `ltchiptool` con adaptadores CH340 que elimina el error `Timeout in read(1024)`.

## Resultado

El repositorio contiene la guía completa de flasheo, el análisis del firmware original y un componente externo de ESPHome autocontenido. El resultado es control local bidireccional en Home Assistant, actualizaciones OTA cifradas y cero modificaciones en la placa del aire acondicionado. Está probado de extremo a extremo en un Daitsu DS-12KKD WIFI real, incluida la calibración eléctrica contra un interruptor inteligente con medición.

Si tienes un Hisense o Daitsu con este dongle, puedes replicarlo siguiendo la guía paso a paso: [github.com/reivajpg/AEH-W4G2-ESPHome](https://github.com/reivajpg/AEH-W4G2-ESPHome).

Un apunte de seguridad: el proceso es reversible porque el volcado original queda guardado antes de tocar nada. Esa es la diferencia entre experimentar y hacer ingeniería: siempre existe un camino de vuelta documentado.

## Funcionando en Home Assistant

Esta es la unidad Daitsu DS-12KKD WIFI sobre la que está probado, y así se ve el dispositivo cuando ESPHome lo expone en Home Assistant: control de clima con modos, velocidades de ventilador y preestablecidos (refuerzo, eco, dormir, quiet, +8 °C), además de sensores y entidades de configuración.

![Etiqueta de la unidad interior Daitsu DS-12KKD WIFI](/images/post/aeh-w4g2-esphome/daitsu-ds12kkd-label.jpg)
*Unidad interior Daitsu DS-12KKD WIFI.*

![Tarjeta de clima de Home Assistant para el Daitsu](/images/post/aeh-w4g2-esphome/ha-climate.jpg)
*Tarjeta de clima: consigna, temperatura actual, modo y preestablecido.*

![Modos de ventilador en Home Assistant](/images/post/aeh-w4g2-esphome/ha-fan-modes.jpg)
*Modos de ventilador: auto, bajo, medio, alto, silencioso y turbo.*

![Preestablecidos en Home Assistant](/images/post/aeh-w4g2-esphome/ha-presets.jpg)
*Preestablecidos: refuerzo, eco, dormir, quiet y +8 °C.*

![Entidades del dispositivo en Home Assistant](/images/post/aeh-w4g2-esphome/ha-device-entities.jpg)
*Controles, sensores y entidades de configuración expuestas por ESPHome.*
