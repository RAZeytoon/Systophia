---
date: 2026-12-11
title: "Function and need: where design starts"
description: "Function is the service a system gives its reference system. Design starts from need, and if at least one side of a relation does not connect to a real need, the system falls into a vicious circle and misfunction."
translation: طراحی-و-طراحی-سیستم‌ها/جلسات-طراحی-سیستم/کارکرد-و-نیاز
lang: en
tags:
  - function
  - need
  - reference_system
  - system_design
---

> [!question] What are we looking at?
> What exactly is "function", where does it come from, and why do so many apparently well-designed systems end up serving nobody?

> [!info] Source
> My reading of the function sessions in Mr. Yaser's system-design series; how I chose the material is explained in [[design/system-design-series/index|System design sessions]].

# What is function?

Everyone talks about "performance" and "function" in planning, design and decision-making, but a clear definition is rare. Usually a substitute indicator is put in ("making money", "customer satisfaction") and few ask why that indicator.

A working definition: **function is the service a system gives to what lies outside itself, its reference system, beyond keeping itself alive.** In a fuller definition, function is the sum of outputs a phenomenon produces both for itself and for others. Design usually drops what the system produces for itself (its survival and growth), counts it as "cost", and calls the remainder function. That split is incomplete.

An example: a plant works for its own survival and spread. Beauty is not the plant's "function"; it is the reason of the person who bought it for beauty. Function is set by whoever put the thing to use (a building's column, the body's liver). In design, function is usually **assigned**, with little freedom; it only has to be assigned correctly. The same logic holds in human systems, with the difference that people's free will complicates it.

In general, the function of any system comes back to meeting two needs: **survival** and **growth**.

# Design starts from need

Design is a repeating four-step loop:

1. **The reference system's need.** The reference system (the superior or client) has a need that becomes a mission (or the system itself senses a need, in vision-driven systems).
2. **Function.** From that need, function is defined. It has three layers: **output**, **outcome** and **impact**.
3. **Structure and process.** From function, structure and processes take shape.
4. **Evaluation.** We measure whether structure and process met the need and correct in the next round.

The same loop governs strategic and security planning.

# Reference system and system

In any two-sided relation one side is the **reference system**: the one who confirms a specific need and can remove or replace the other. The side that accepts to meet that need so its own basic needs are met is the **system**. Employer and contractor, boss and employee, customer and seller have this shape.

A system's needs can be met directly (a servant working for room and board) or indirectly (money). The more intermediaries, the further and harder to see the need-meeting loops, as when barter turns into money.

**The curse of a displaced reference system:** if the reference system shifts, the system drifts from its true function. If parents, not students, decide a school's needs, or a superior replaces the people, the superior's need is answered, not the real one. This is where deviation and misfunction start.

# The closed need loop and the vicious circle

Systems usually sit in a closed need-meeting loop, like a forest ecosystem where each creature feeds another. In human systems, if the loop has no **exit** (a point of connection to a real need outside the loop), it becomes a vicious circle: for the whole system to grow, needs must grow; as needs grow, the whole system becomes needier; and it continues.

What complicates this is that in two-way need-meeting, **at least one side may not be direct.** In the doctor-patient relation the real need is on the patient's side. In many education systems both sides are indirect: the teacher teaches for a living and the student studies for a certificate, and the result is misfunction.

## Practical rule: at least one side connects to a real need

If at least one side of a relation is connected to a real need, it protests when unmet and the system snaps back. Example: buy a house from someone who built it for themselves, not from someone whose job is building to sell. The function of both seems identical, but the first is connected to a real need.

Notes on the rule:

- What matters is that the party **feels a real need** (is a direct consumer), not that the need is "honest". A false need that is real to its holder ("get rich in five minutes" class) is still connected to a real need for its seller.
- **Intermediaries** are not bad; the problem is chains of intermediaries with no direct need for one another that manufacture a fake need among themselves. Service platforms last while they connect two real needs (rider and driver).
- Every work has a need behind it. In design, at least check whether the two sides' needs are aligned. Sometimes the needs are opposite and the parties stay together parasitically.

## The "so what?" loop

To break the vicious circle, define at least one "so what?" loop for each side: if you reach the money or the certificate, **so what?** Answering this question repeatedly takes a person out of the chain of substitute needs and to the real one. A simple image: when too many browser tabs are open you either close them one by one or hit the window's X; this question plays that X.

# Function-centred versus tuition-centred pay

Two logics for supporting a system and its people:

- **Function-centred:** pay is in return for function. The assumption is that you cannot keep someone with money alone, so you convince them they also grow from the organisation's work. Everyone feels they take more than they give. In a competitive environment minimum pay keeps falling and people keep looking for better chances. Since governments cannot compete with the private sector there, two groups tend to stay in government: the low-capability whose function nobody pays more for, and those who can be corrupt.
- **Tuition-centred (need-based):** supporting a person by their **need**, not function, on the assumption that supporting them well leads them to do right (a full scholarship, a seminarian's stipend). The borderline question: the old, slow, caring carpenter or the young, precise one, who should get more? This approach has to be paired with checking that the work is *done properly* (not its result) so inefficiency does not settle in.

If you want a function-centred system it must be **coherent**: you cannot pay a professor high by function, then publish the payslip and speak of justice. Either you let the capable go or pay by performance; and where everyone is measured by function, low pay reads as low capability.

The danger of function-centring comes when **money (or any intermediary currency)** itself becomes the measure of function, even when the buyer can understand directly. Function-evaluation systems turn everything into the intermediary, and that pulls the system from its real need. In choosing people, past eras also looked at reliability and care; today's platforms (rating and hiring) measure almost only function. That is not necessarily bad (you pick a cabinet maker by quality and pay) but it has limits.

# The mission chain

When someone assigns another to meet a third person's need, the mission becomes a chain. At every link **the member's own survival and growth** come before the mission. An investor following a need with their own money is different from one who appoints someone to invest for them; that agent first thinks of their own growth. Questions to ask: **what need created this institute? Where is its reference system?** When the connection to real need is cut, everyone defines a need by their own lights, and not even function can evaluate it.

A rule: a system can have many beneficiaries but cannot have countless goals. Sometimes resources reach an organisation not for its function but for its "beauty" (the potted plant that gives leaves but is kept for looks).

**Growing the work does not necessarily need more layers.** Size and breadth are not complexity, and scaling sometimes makes work simpler and better. Adding a layer that only passes the mission on with a trivial change is wrong. And whatever you reward (the number of subordinates, the number of tenders), you get more of.

## Two actions when components first want their own survival

When every part pursues its own survival and growth before any mission, design must:

1. **Align individuals' growth path with the system's:** tune the system's path to the people's, or convince people that moving this way makes them grow. In a mission statement, instead of "we offer the best education", see that teachers, staff and a non-profit school also want their own growth.
2. **Cap uncontrolled growth:** wherever there is greed (unbounded money in the hands of those who run a headquarters), even in a fully function-centred system there must be both incentive for right function and a penalty for unruly growth.

# Reduce transfer functions and connect directly to need

Every intermediary is a **transfer function** between need and function. The longer the chain, the more the real need is lost. So reduce transfer functions, **not necessarily the number of layers**: you may need the same number of people but arranged so they sit closer to the real need.

Example: instead of a headquarters dividing work among organisations that each build provincial and city subsidiaries before work starts, a topic like "children's books" can be handed directly to one system, given indicators, and the system closest to the top breaks the work down (a flat model, versus many agencies). The further from need, the less the person who can break the work down reaches the need, and each intermediary brings its own need into the problem.

# Summary

- Function = service to the reference system + the system's own survival and growth; do not drop the second.
- Design starts from the reference system's need, not from structure.
- At least one side of every relation must connect to a **real need**.
- The "so what?" loop is the tool for escaping a vicious circle.
- Chain members want their own survival first: align their growth with the system and cap unruly growth.
- Reduce transfer functions and break the work so components stay close to need.

#function #need #reference_system #system_design

Related: [[design/system-design-series/structure|System structure]] and [[design/system-design-series/index|System design sessions]].
