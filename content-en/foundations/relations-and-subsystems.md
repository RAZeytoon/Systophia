---
date: 2026-12-10
title: "Relations between parts and knowing subsystems"
description: "Three kinds of relation (vital, synergistic, recurrent) and four methods of identifying subsystems: operation, flow, functional and state change."
translation: مبانی-تحلیل-سیستم/07-فصل-هفتم/30-روابط-بین-اجزا-و-شناخت-خرده‌سیستم‌ها
lang: en
tags:
  - systems_design
  - subsystem
  - relations
---

> [!question] What are we looking at?
> What kinds of relations do the parts of a system have with each other? And how do we find its subsystems?

# Three kinds of relation between parts

**Vital (logical) relations.** If they are absent, the parts cannot go on living. They are sometimes one-way (a parasite and its host plant) and sometimes two-way (the sales system and the production system).

**Synergistic (interactive) relations.** Functionally they are not necessary, but if they exist they have a notable effect on the system's performance. The effect is 2+2=5. The cooperation of team members is the famous example, and it is much used in human-resource management (motivation).

**Recurrent (periodic) relations.** Repeatable actions that can be automated and for which a loop or a relational base can be built.

# Subsystems

Subsystems are the components of a system and the basis of its analysis and design. We therefore need to know the principles that govern how a system is built from its subsystems. There are four methods for identifying subsystems:

**1. The operation-process method.** The operation process chart (OPC) shows the order of the executive operations of the system: operations, inspections and storage, in sequence, for all the components that go into a product or set.

**2. The flow-process method.** The same chart with more detail: movements, delays, material transfers and storage. Another difference is that besides the constituent materials, it can also show the flow of machinery and people. (Example: a production unit.)

**3. The functional method.** When we have no visible flow of an agent (as in social systems), we identify the functions in each system and follow their sequence.

**4. The state-change method.** Through simulation we change the values of internal and external variables, and from how the system reacts we learn the system and its flows.

# Other methods

There are other methods too: simplifying assumptions, clustering, separation tools, benchmarking and so on. None is complete, and a combination usually gives the best answer.

#subsystem #relations #systems_design

Related: [[foundations/open-closed-systems-and-inputs|Open and closed systems and kinds of input]] and [[foundations/ucd-and-uml|User-centred design and UML]].
