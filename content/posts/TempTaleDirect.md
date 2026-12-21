---
title: "Reusing the TempTale Ultra"
image: https://cdn.hackaday.io/images/resize/600x600/3520311687189928360.jpeg
Author: ReivaJPG
date: 2025-02-22
categories: ["mod", "Teardown", "flash", "ARM", "STM32"]
featured: true
---
[Versión en español →](/posts/TempTaleDirect-es)

![TempTale Ultra teardown](https://cdn.hackaday.io/images/resize/600x600/3520311687189928360.jpeg)
*TempTale Ultra and its PCB (STM32L152RC). Photo: [Hackaday project](https://hackaday.io/project/191592-free-devboard-from-a-used-up-temperature-logger).*

##What is TempTales
TempTale is a line of very handy temperature monitors. Drop one in wherever is sensitive just before shipping a critical product, and the recipient can quickly verify that the package temperature was maintained throughout the shipment, by opening a PDF file automatically generated on the device.
The device shows up as a USB mass storage device with a PDF file on board.




##Taking apart the TempTales
How it works 
Internally, it consists of an STM32 ARM microcontroller, an external serial flash memory, a coin cell battery with solder terminals, a few buttons, a high- and low-speed oscillator, and a bare LCD panel.

The LCD display is clean, as the static discharge from my fingers caused a flash of pixels when I first touched it. Also, pay attention to the front edge underneath: the glass has metal contacts that then touch thin metal foils embedded in the thick white foam strip at the front. The contact is held in place by the enclosure and the printed circuit board.


As for the software, only a few components are needed for something like this. [A USB mass storage driver](http://www.keil.com/download/docs/362.asp) , [a file system driver](http://www.st.com/content/ccc/resource/technical/document/user_manual/61/79/2b/96/c8/b4/48/19/DM00105259.pdf/files/DM00105259.pdf/jcr:content/translations/en.DM00105259.pdf) , [a PDF writer](https://github.com/libharu/libharu/) and some custom logic to wake the CPU from a low-power event, probably the RTC alarm, read the temperature, and store it in a circular buffer. Just before USB enumeration, write the circular buffer to a PDF file. Possible example components can be found in the links above.

They are very handy devices, and I hope they will be used more in the future for shipment validation. Sensitech even makes models with GPS and accelerometers.
