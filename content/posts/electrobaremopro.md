---
title: "ElectroBaremoPro: price schedules, tariffs and electrical quotes in a PWA that works with no coverage"
date: 2026-12-15T08:00:00Z
image: https://opengraph.githubassets.com/1/reivajpg/ElectroBaremoPro
categories: ["technical office", "PWA", "electricity"]
featured: false
draft: false
---

[Versión en español →](/posts/electrobaremopro-es)

Quoting a low-voltage electrical installation seems simple until you get down to the details: installation times per item, the manufacturer's current tariff, your distributor's trade discount and the applicable collective agreement. In the technical office and on site, that information is usually scattered across PDFs, spreadsheets and each person's memory. And when you are in a basement or a meter room with no coverage, no cloud tool will save you.

## What ElectroBaremoPro does

ElectroBaremoPro is a web application that can be installed as a PWA on Android and iOS, designed for electrical installers and engineering firms. It brings together in a single tool the official CETIB installation-time tables (chapters E1 to E12), references to the Catalan metal-industry collective agreements, Schneider Electric's modular switchgear tariff and distributor trade discounts.

The database includes thousands of part numbers with a smart technical search: you can search by concepts such as "Dif 4P 300mA" or "Int 40A C 4P" and reach the right part number without knowing its exact code. On top of that foundation, the materials calculator and the quoting module let you put together a quote with consistent times and prices, and save favourites for the items you use every week.

## Designed for real site work

The key design decision was a fully offline mode. With the service worker, the database, the calculator and the quotes work 100% without a connection, installed like any other app on your phone. It is the same criterion I apply to an electrical panel: it has to work under real conditions of use, not just on the test bench.

I also take care with data traceability: the official tariff spreadsheet is kept in the repository for auditing, so any price can be checked against its source. In quoting, being able to justify a number is worth as much as the number itself.

## Sister tool

Alongside ElectroBaremoPro I maintain [VoltMetericPro](https://github.com/reivajpg/VoltMetericPro), another web tool focused on calculations for low-voltage installations for technical-office work. Both come from the same idea: turning the regulatory and tariff knowledge I use every day into fast, verifiable tools that are available in your pocket.

ElectroBaremoPro code: [github.com/reivajpg/ElectroBaremoPro](https://github.com/reivajpg/ElectroBaremoPro).

The project keeps evolving with each new tariff and each new table. Keeping the data up to date is part of technical-office work, and having it in a tool of your own, auditable and available offline, makes a difference day to day.
