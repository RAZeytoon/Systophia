---
date: 2026-12-11
title: "What and how: plan, programme and the time factor"
description: "The difference between 'what should be' and 'how we get there', why the two blur in human systems, and why time is the hardest element of planning."
translation: طراحی-و-طراحی-سیستم‌ها/جلسات-طراحی-سیستم/چیستی-و-چگونگی-و-عامل-زمان
lang: en
tags:
  - how
  - planning
  - time
  - system_design
---

> [!question] What are we looking at?
> How do a plan and a programme differ? Why do "what" and "how" get mixed when people enter the picture? And why does time make planning so hard?

> [!info] Source
> My reading of the "how" section in Mr. Yaser's system-design series; see [[design/system-design-series/index|System design sessions]]. The discussion continues in [[design/system-design-series/from-plan-to-action|From plan to action]].

# What versus how

Between "what should be" (the desired state, the **what**) and "the way to get there" (the **how**) there is a distinction that forms the design-and-planning cycle. In many management methods, budgeting and strategy these two are tangled and nobody separates them. Where people matter less (industrial design, construction) the separation is clear: first comes the building plan, then the execution plan and project control that say how to build it. How many people build it and how does not matter at the design stage.

The closer we get to human systems, the more the separation fades, because people think part of what they must do themselves is done by others, and you cannot set a person's "what" aside from his "how" like a brick.

## Why separate them

Information systems separate "what must be" from "how"; the question is how to carry this to human systems. A common error is that in high-level documents "what" sits where "how" should and the reverse, which brings confusion. When we break a plan down, every level has a what and a how: **going from what to what** (plan to plan) drifts from reality, and **going from how to how** (programme to programme) multiplies ambiguity. The right way is a spiral: from plan to programme and back, in a cycle that is corrected and moves toward the core, not one-way and step by step downward.

# Six basic questions (5W1H)

Most design and planning frameworks revolve around six questions: **what, why, where, who, when, how.** "What" is the what; "how" is the how. In the common Western view, questions that do not fall in a sequence form the design framework, and those that do form the planning framework; once "when" is answered the sequence follows.

Another proposal drops "when" and "how" and calls the rest (role, where, what and **why**) the design part. "Why" (intention) is inside people; strategy tries to draw it out and align everyone on intention, as in the why-how-what loops of Simon Sinek's model. Nearly all good frameworks (from linear waterfall to organisational ones like Zachman) aim at **breaking down** until you reach one task and one person at one stage. If you want to design, reading them is fine, but beware of falling into the trap of technique.

# Put the plan on paper

Planning assumes a plan exists (in mind or on paper). The advice is to **always write the plan**, since mental contradictions surface when you write: you write page two and see it does not match page one. A mental picture tolerates two contradictory things; writing does not. Someone who cannot write down the plan in their head will probably not carry it out; that itself is a test of a designer. After writing, it helps to make a "mock-up" too: a model (not an architectural one) whose start and end are coherent, and at level zero shows what goes where.

# Coherence of how with what

**The first point of the how is coherence with the what.** What the how adds to design is the **path**, so beyond the destination you must know the origin. The rule: **analyse the current state through the same lens you drew the plan with.** If the plan was drawn with structural analysis, analyse the current state structurally; if processual, processually; if the plan was built on a metaphor (say, light and colour), derive the obstacles from the same viewpoint. You cannot take teachers' and students' behaviour as the starting analysis and then design the desired structure of the education system; these sit on two layers of the map and you cannot draw a route across two layers.

A warning for designers who do not intend to execute: since they do not have to walk the path they do not care about it and only produce pictures (like many think tanks). And someone who is both designer and executor is not automatically coherent, because people unconsciously look through the window they like. Most officials promise and, once seated, act like their predecessors: attitudes are "screen savers" that change at the slightest move. So for coherence you should set an **external indicator**, and one benefit of writing is exactly that.

# The time factor

Time is absent from the what but must be added in the how, and **adding time to a mental phenomenon is the hardest job.** When time comes in, other forces enter the plan. That you can easily separate plan from how in a brick is because time intervenes less in a brick than in a plant, less in a plant than in a person, and less in a person than in social systems.

Planning means bringing a job to a result with limited resources. But **time is not a resource.** Other resources (money, energy, people) can be injected; time cannot; we are enclosed in it and do not ride it, and it passes if we do nothing. If time were removed, the other resources would be almost unlimited. So the heart of the how is **placing tasks in time**, and money and energy are functions of time. That is why many promises that do not arrive on time, instead of being corrected, turn into a bigger, further promise (a glass, then a jug, then a full dinner set…). A similar case in strategy is the priority/urgency matrix: urgent work effectively counts as important.

# Two main approaches to planning

Planning methods want two things: **bring the future to the present** with an inverse of time's effect, and **turn the plan's uncontrollable variables into controllable ones in the current state** (through a causal system). The seed example: I plant today, six months later it is a sapling; so if my goal is an orchard I step back from the future until I reach what is in my hands today (digging, planting, watering). In architecture and lifeless things this back-stepping is relatively linear and simple. As things become alive, autonomy comes in, mutual influence becomes dynamic and conversion factors multiply.

1. **Fixed time (the common approach):** takes time as an uncontrollable variable and the plan as "horizon-based" (one-year, five-year, twenty-year), then estimates resources. Estimation errors are large here. A personal example: a person writes plans at peak energy ("in six months I'll take the TOEFL and finish French") and days later sees his average energy is one-seventeenth of the moment of planning.
2. **Direction instead of point:** the goal turns from a point to a direction and time is relaxed. The further the horizon, the more general the processes and the ideal point. In long-term planning you must sacrifice either **precision** (the right direction probably gives a good result) or **certainty**. Non-engineers want both and get neither.

## Travel approach: stable versus rolling

The driver example: in one case he says from the start "I'll arrive at a fixed place in two hours, eat breakfast after an hour." In the other, "I'll go to Mashhad via the northern road, trust the signs, rest when tired; arrival time doesn't matter."

- **Stable planning:** the endpoint is fixed and strategies are written for different conditions (recession, development, self-sufficiency), and the best-scoring one is executed.
- **Rolling planning:** the end is not necessarily exact; what is visible is broken down and the rest stays a vague whole. After reaching the first point the next stage is broken down (a PDCA cycle at each stage). This is very close to the second approach.

Tools for **uncertainty**: give each stage an alternative (stages fixed), or define plan A, B and C in the long term (the scenario changes). Robust planning and scenario planning combine these. A big criticism of many strategy methods: they state the current state, map the desired state and give some indicators, but **leave out the starting point and how to move**; the audience does not know where to start tomorrow. Most programmes also "order exit or expansion" without saying how to leave something.

## Thought exercise

When the time of an event is vague and the result must certainly happen, planning takes another form. Question: if the national entrance exam is held on a random day out of 365 each year (a daily lottery that draws "exam day" only once), how would you design a consultancy? The main problem of planning methods is that **they have no starting point**; methods that begin from where you are and go in a given direction are more realistic.

# Slowly changing phenomena versus human ones

For slowly changing, mindless phenomena (petrochemicals, refineries, buildings) result-centred and back-stepping methods work because change over time is small and computable. The more human the phenomenon, the harder, because change in a person is countless and grows daily (a father at forty hardly understands his ten-year-old's language). So the management literature for human systems keeps moving toward **advisory and people-centred** approaches, and organisations have moved from KPI (numerical, result-centred) to OKR (direction-giving). Warning: the apparent similarity of methods should not suggest that the foundations are one.

# The challenge: methods that become sects

When methods address the what, indicators and results instead of the how, they resemble a creed, and those who join develop belief-like dependence. Example: heavy industries (petrochemicals, steel) are result-centred and want performance indicators, but the startup ecosystem has its own principles (relationships, informal language, working hours, freedom of action) and it is often thought that results depend on observing these conventions. The common model: first put the result before a person and agree with them; once they have tasted it and given in, they must choose between their own rules and the new doctrine.

#how #planning #time #system_design

Related: [[design/system-design-series/from-plan-to-action|From plan to action]], [[design/system-design-series/function-and-need|Function and need]] and [[design/system-design-series/index|System design sessions]].
