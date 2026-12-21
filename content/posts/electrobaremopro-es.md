---
unlisted: true
title: "ElectroBaremoPro: baremos, tarifas y presupuestos eléctricos en una PWA que funciona sin cobertura"
date: 2026-12-15T08:00:00Z
image: https://opengraph.githubassets.com/1/reivajpg/ElectroBaremoPro
categories: ["oficina técnica", "PWA", "electricidad"]
featured: false
draft: false
---

[English version →](/posts/electrobaremopro)
Presupuestar una instalación eléctrica de baja tensión parece sencillo hasta que bajas al detalle: tiempos de montaje por partida, tarifa vigente del fabricante, descuento profesional de tu distribuidor y convenio aplicable. En oficina técnica y en obra, esa información suele estar repartida entre PDFs, Excels y la memoria de cada uno. Y cuando estás en un sótano o un cuarto de contadores sin cobertura, ninguna herramienta en la nube te salva.

## Qué hace ElectroBaremoPro

ElectroBaremoPro es una aplicación web instalable como PWA en Android e iOS, pensada para instaladores electricistas e ingenierías. Reúne en una sola herramienta las tablas oficiales de tiempos de montaje del CETIB (capítulos E1 a E12), referencias a los convenios siderometalúrgicos de Cataluña, la tarifa de aparamenta modular de Schneider Electric y descuentos profesionales de distribuidor.

La base de datos incluye miles de referencias con buscador técnico inteligente: puedes buscar por conceptos como «Dif 4P 300mA» o «Int 40A C 4P» y llegar a la referencia correcta sin conocer su código exacto. Sobre esa base, la calculadora de materiales y el módulo de presupuestos permiten componer una oferta con tiempos y precios coherentes, y guardar favoritos para lo que usas cada semana.

## Pensada para la obra real

La decisión de diseño clave fue el modo offline completo. Con el service worker, la base de datos, la calculadora y los presupuestos funcionan al 100% sin conexión, instalada como una app más en el móvil. Es el mismo criterio que aplico a un cuadro eléctrico: tiene que funcionar en las condiciones reales de uso, no solo en el banco de pruebas.

También cuido la trazabilidad de los datos: el Excel oficial de tarifa se conserva en el repositorio para auditoría, de modo que cualquier precio se puede contrastar con su fuente. En presupuestos, poder justificar un número vale tanto como el número.

## Herramienta hermana

Junto a ElectroBaremoPro mantengo [VoltMetericPro](https://github.com/reivajpg/VoltMetericPro), otra herramienta web orientada al cálculo en instalaciones de baja tensión para el trabajo de oficina técnica. Ambas nacen de la misma idea: convertir el conocimiento normativo y de tarifas que uso a diario en herramientas rápidas, verificables y disponibles en el bolsillo.

Código de ElectroBaremoPro: [github.com/reivajpg/ElectroBaremoPro](https://github.com/reivajpg/ElectroBaremoPro).

El proyecto sigue evolucionando con cada tarifa y cada tabla nueva. Mantener los datos al día es parte del trabajo de oficina técnica, y tenerlos en una herramienta propia, auditable y sin conexión marca la diferencia en el día a día.
