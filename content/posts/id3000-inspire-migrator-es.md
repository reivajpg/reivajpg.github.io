---
unlisted: true
title: "Migrar centrales Notifier ID3000 a Inspire E10 sin perder dispositivos ni reglas Cause & Effect"
date: 2026-12-20T08:00:00Z
image: https://triplestarfireandsecurity.com/wp-content/uploads/2026/04/Notifier_Inspire_Panel_Front_Face_Close_Up-1.jpg
categories: ["PCI", "Notifier", "Python"]
featured: true
draft: false
---

[English version →](/posts/id3000-inspire-migrator)

![Notifier ID3000](https://www.notifier.es/media/zoo/images/ID3000_3f3559af7c8dce0b4eb82c5d434e5a05.jpg)
*Central Notifier ID3000.*

![Notifier Inspire E10](https://triplestarfireandsecurity.com/wp-content/uploads/2026/04/Notifier_Inspire_Panel_Front_Face_Close_Up-1.jpg)
*Central Notifier Inspire E10.*
En protección contra incendios hay instalaciones que funcionan desde hace años con centrales Notifier ID3000 e ID2000. Cuando toca modernizar a una Inspire E10, la migración no es solo cambiar la central: hay que conservar lazos, dispositivos, zonas, etiquetas y, lo más delicado, las reglas Cause & Effect que definen qué ocurre cuando salta cada detector. En un sistema PCI, perder una regla no es un inconveniente: es un problema de seguridad y de normativa.

## Dónde falla la migración estándar

La importación integrada de Honeywell deja flecos conocidos. Los lazos pueden quedarse en modo legacy CLIP en lugar de pasar a OPAL. Pulsadores manuales y módulos monitor se colapsan en módulos genéricos M710, perdiendo su identidad. Las sirenas de lazo se importan como salidas M701 sin canal de flash. Y algunas reglas Cause & Effect simplemente desaparecen en el proceso. Corregir eso a mano, dispositivo a dispositivo, en una instalación grande es lento y propenso a errores.

## Qué construí

ID3000_Inspire_Migrator es una herramienta de escritorio para Windows, escrita en Python con Tkinter y sin dependencias de terceros en tiempo de ejecución. Lee directamente la base de datos original de la ID3000 (`.mdb`, con alternativa `.XLS`), incluyendo instalaciones multipanel en red, y la cruza con el paquete OPAL exportado desde la CLSS Configuration Tool de Honeywell.

Con ese cruce, la herramienta automatiza la conversión a OPAL manteniendo la integridad referencial completa entre `configuration.xml`, `labels.xml`, la jerarquía lógica de zonas y `CauseAndEffect.json`. Distingue pulsadores reales (M700KAC) de módulos monitor (M710), genera el canal de flash para sirenas con flash NFXI-WSF/BSF con su UUID y perfiles de alarma, y permite revertir conversiones sin dejar referencias huérfanas. Las reglas de mapeo son editables mediante un JSON, porque cada instalación tiene sus particularidades.

## Resultado

El objetivo es que el técnico de PCI dedique su tiempo a verificar la instalación, no a reconstruir a mano lo que la migración perdió. La herramienta tiene CI que compila el ejecutable de Windows y está publicada con licencia MIT.

Este proyecto conecta directamente con mi trabajo en oficina técnica y con la normativa de sistemas de protección contra incendios (RIPCI): la tecnología solo es útil si respeta la lógica de seguridad que ya estaba programada.

Código y descargas: [github.com/reivajpg/ID3000_Inspire_Migrator](https://github.com/reivajpg/ID3000_Inspire_Migrator).

La herramienta no sustituye la verificación en campo ni la puesta en marcha reglamentaria: automatiza la conversión de datos para que el técnico pueda concentrarse exactamente en esa verificación, con la configuración íntegra y trazable.
