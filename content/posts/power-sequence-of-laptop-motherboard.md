---
title: "Laptop Motherboard Power-On Sequence"
date: 2023-05-31T10:00:00Z
image: /images/post/power-on-sequence-diagram.jpg
categories: ["laptop","motherboard","repair"]
featured: false
draft: false
---
[Versión en español →](/posts/power-sequence-of-laptop-motherboard-es)

## Laptop Motherboard Power-On Sequence

Understanding the power sequence of laptop motherboards is very important. First, the power sequence is the exchange of voltages and signals between the chips on the motherboard.

Second, this happens before anything appears on the screen.

The power sequence is the phase in which the motherboard prepares itself to operate. This phase consists of sending commands to different voltage generators from some integrated circuits. Second, receiving the confirmation ensures that the motherboard's main integrated circuits work.

The power sequence must take place in a specific order. Second, if a signal or confirmation is not sent or received, this phase stops there and, ultimately, nothing will work.

The power sequence is used to [troubleshoot laptop motherboard problems](https://displaymonk.com/laptop-chip-level-repair-career-guide/) by testing voltages, because the absence of some voltages indicates problems with some integrated circuits. Also, in some schematics, the power sequence is described, which makes troubleshooting easier.


### Steps to Check the Voltage and Signal Sequence for the Laptop Motherboard on the Bench
The steps are known as ladders for voltages and signals. These steps are given below.

1. ALWAYS VOLTAGE Checking:
    These voltages are generated before the power button is pressed. 3 volts are provided to the SIO and EC BIOS.

2. After Pressing The POWER BUTTON:
    Once the power button is pressed, the SIO ([Super I/O](https://en.wikipedia.org/wiki/Super_I/O)) informs the PCH and turns on the [buck converters](https://en.wikipedia.org/wiki/Buck_converter) one after another.

3. POWER ON VOLTAGES check:
    The voltages after power-on must be produced as indicated below:
        3.3 Volt
        5 Volt
        1.8 Volt
        1.5 Volt
        1.05 Volt
        CPU CORE
        0.9 GFX Core

4. POWER GOOD Signal Check:
    The PCH receives the confirmation signal from the SYS PWR OK signal, which says that all the power is OK.

5. RESET Signal Check:
    The PCH generates a PLTRST signal to clear the garbage values from the motherboard and reset the motherboard.

6. CLOCK Signal Check:
    The CLOCK starts generating different frequencies according to the requirements of the chips.

7. Starts Reading BIOS:
    In this step, the CPU starts reading the [BIOS](https://en.wikipedia.org/wiki/BIOS).

8. POST Checking By Motherboard:
    In this step, the motherboard tests all the chips and devices in this process, which is also called the 'Power-On Self-Test'.

##### Motherboard Power States for Understanding Laptop Motherboard Power in the Sequence Stages:

These are the states of the laptop based on its power consumption; you already know two states, which are:
        You turn on the laptop.
        The laptop is turned off by you.

The motherboard states are mentioned with the character 'Sx', where x is a number between 0 and 5.

S0 State:
    Working, the system is fully usable, all components have voltage.

S1, S2, S3 State:
    Suspend, the laptop appears to be off, the laptop consumes less power than in the S0 state, the RAM has its voltage and is kept refreshed. To wake the laptop from this suspend state, you only need to press a key on the keyboard or move the mouse.

S4 State:
    Hibernate, the system appears to be off and power consumption is reduced to the lowest level. An image of the RAM is kept on the disk because the RAM loses its voltages; to activate the laptop, you must press the power button.

S5 State:
    In this state, the laptop motherboard is off.



### Types of Voltages on the Motherboard for Power-On Sequence Stages:

There are four stages on the laptop motherboard, which are detailed below:

#### Always Supply Voltage Type (ALWS or AUX or AL):
        These voltages are always present even when the laptop is off, with one condition: the battery must be installed or the charger plugged in. These voltages are:

    5 volts DC
    3.3 volts DC
The 5 volts and the 3.3 volts come from voltage-generator integrated circuits on the motherboard.

#### Suspension Voltage Type (SUS ON)
        These voltages are present in suspend or sleep mode (S1, S2, S3):

    5 volts DC
    3.3 volts DC
    RAM voltage (for DDR1: 2.5 volts, for DDR2: 1.8 volts, for DDR3: 1.5 volts, for DDR4: 1.2 volts)
Note that the 5 Volt and the 3.3 Volt are not the same as the ALWS; there are other bucks that generate those 5 volts and 3.3 Volt.

#### Power On Voltage Type (RUN) (S0 State)
        All components now have their voltages. There is a 1.05 volt supply and 1.8 volts is also produced.

#### CPU Core Voltage Type
        The CPU requires core voltage, for example, a high current of approximately 20 amps to 30 amps. The graphics chip on the newer motherboard is also integrated into the CPU. Therefore, the graphics core voltage is also required. These voltages are GFX core voltages. These voltages are approximately:

    CPU Core = 0.8 volts to 1.5 volts / 20 amps to 30 amps.

    GFX Core = 0.8 volts to 1.5 volts / 10 amps to 20 amps.


#### Laptop Motherboard Input Voltages
        There are two power input sources on a laptop motherboard: one is the adapter input and the other is the battery input.

The adapter input and the battery charging section are called VIN (Voltage Injection) sections. This section decides what power should be sent inside. This section has another task, which is battery charging (Battery Charging), where various buck converters are used to fulfill this task.



### List Of Laptop Motherboard Power On Signals
The following are laptop motherboard power on signals:

| SIGNAL NAME        | DESCRIPTION                                                                |
|--------------------|----------------------------------------------------------------------------|
| VCC                | 3 Volt power to SIO and BIOS                                               |
| ECRST              | RESET to SIO                                                               |
| LID SWITCH         | The lid sensor should work                                                 |
| THERMTRIP          | The thermal trip should normal                                             |
| Clock SIO          | 32.7khz clock from either PCH                                              |
| EC BIOS            | EC BIOS should perfect                                                     |
| RTCRST             | RTC RESET and crystal 32khz should to PCH                                  |
| VCCDSW3_3          | Power to PCH                                                               |
| DPWROK             | Power OK Indication for the VccDSW3_3 voltage rail                         |
| PWRBTN (NBSON)     | Power switch 3 – 0 – 3 variation                                           |
| RSMRST             | SIO generates 3 Volt at this pin                                           |
| PM_PWRBTN          | Post power button to PCH 3 Volt variation.                                 |
| SLP_4 SLP_3        | PCH generates 3 Volts send to SIO giving confirmation to turn on the power |
| SYSON, SUSP, VR ON | All buck converters turn on one by one                                     |


### Signal Name And Description For Laptop Power On Signals
When power is connected either from the adapter or battery to the motherboard it passes from various stages.

Below mention a chart given signal name and their description.

| SIGNAL NAME              | DESCRIPTION                                                                                                                   |
|--------------------------|-------------------------------------------------------------------------------------------------------------------------------|
| VIN voltage              | Check the input voltage to this current sensing resistor                                                                      |
| VIN                      | VIN is 3 Volt and 5 Volt section input voltage to 3 Volt and 5 Volt chip                                                      |
| VREG3                    | 3 Volt linear output from 3 Volt and 5 Volt section which is going to SIO                                                     |
| VCC                      | SIO gets 3 Volt at its power input pin                                                                                        |
| ECRST                    | EC reset signal 3 Volt reset to SIO                                                                                           |
| THERMTRIP                | THERMTRIP thermal signal                                                                                                      |
| LID SW                   | LID SW is a magnetic lid sensor                                                                                               |
| BIOS                     | EC BIOS starts communicating with SIO                                                                                         |
| NBSWRON /PWRBTN          | The power switch when we press 3 Volt goes zero and then again comes to 3 Volt. Moreover, you can see their 3 Volt variation. |
| ECON                     | SIO generates an ECON signal and turns on always section 3.3 Volt and 5 Volt buck converter output.                           |
| 3.3 Volt ALW, 5 Volt ALW | 3.3 Volt and 5 Volt Buck converter output voltage.                                                                            |
| PCH_PWR EN               | SIO generates this signal and provides power to PCH                                                                           |
| VCCDSW3.3                | PCH power management section gets 3 Volt power                                                                                |
| DPWROK                   | This signal is confirmation to PCH power 3 Volt                                                                               |
| RTCRST                   | RTC reset signal 3 Volt                                                                                                       |
| SUSCLK                   | 32.7KHZ clock frequency to SIO                                                                                                |
| RSMRST                   | SIO sends a 3 Volt signal to PCH to reset and resume called RSMRST                                                            |
| DNBWORON PMBTN           | SIO sends post power button signal to PCH 3 Volt to zero and back                                                             |
| SLP_S4 (SUSB)            | 3 Volt power plane wake up signal to PCH to reset and resume called RSMRST                                                    |
| SPL_S3 (SUSC)            | 3 Volt power plan wake up signal from PCH to SIO                                                                              |
| SYSON, SUSP, VR ON       | SIO turn on all buck converter one by one                                                                                     |




### Power On Sequence Diagram For Laptop Power On Signals
Below are the diagrams for the laptop power-on signals.
![Power-on sequence diagram](/images/post/power-on-sequence-diagram.jpg)
*Power-on sequence diagram*


### Laptop Power On Signals For General Motherboards
Below is the power on signals for general Motherboards.


| SIGNAL NAME              | DESCRIPTION                                                                                                         |
|--------------------------|---------------------------------------------------------------------------------------------------------------------|
| CURRENT SENSING RESISTOR | Check here 18 Volt. Secondly, if not coming then check 1st or 2nd MOSFET or battery charging chip                   |
| VIN                      | DC Voltage input to always voltage chips at its VIN pin                                                             |
| VREG3                    | 3 Volt linear output from the chip                                                                                  |
| VCC                      | 3 Volt power to SIO and BIOS                                                                                        |
| ECRST                    | 3 Volt reset signal to SIO                                                                                          |
| AC OK                    | 3 Volt signal coming from battery charging chip indicating power coming from adapter.                               |
|                          | SIO start communicating with BIOS                                                                                   |
| NBSWRON                  | The power switch goes zero and comes back to 3 Volt                                                                 |
| S5_ENABLE                | After the power button is pressed SIO generates an S5_ENABLE signal to 3 Volt and turns on the 3 and 5 Volt section |
| VCCDSW3_3                | This 3 Volt power turn on PCH                                                                                       |
| DPWROK                   | Power ok to PCH 3 Volt                                                                                              |
| SUSCLK                   | 32.7KHZ clock frequency coming from PCH to SIO                                                                      |
| RSMRST                   | Resume Reset Signal                                                                                                 |
| DNBWRON PM_PWRON         | Post power button signal generate from SIO to PCH                                                                   |
| SLP_3 SLP_4              | Wake up signal generated by PCH send to SIO                                                                         |
| SUS ON SYSON             | Buck converter on signal                                                                                            |



 


![Source](https://displaymonk.com/power-sequence-of-laptop-motherboard/)
[Intel source](https://www.intel.com/content/dam/www/public/us/en/documents/white-papers/ia-adv-board-bring-up-paper.pdf)
