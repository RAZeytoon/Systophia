---
date: 2026-12-10
title: "Grading complexity: general, control and adaptive systems"
description: "How to tell that a subject is complex, and how three groups of systems (general, control, adaptive) relate to degrees of complexity."
translation: مبانی-تحلیل-سیستم/06-فصل-ششم/27-درجه‌بندی-پیچیدگی---سیستم‌های-عمومی،-کنترل-و-سازگار
lang: en
tags:
  - complexity
  - control_systems
  - adaptive_systems
---

> [!question] What are we looking at?
> When a subject is handed to us, how do we know it is complex? And if it is, how do we approach it?

# First, the complexity test

When someone gives me a subject, I first test whether it is complex. If it is not, it is a **structured** system and classical methods answer it. If it is, we have to turn to special tools.

A good exercise for understanding the meaning of complexity: name five subjects and **prove** that they are complex. When you have to prove it you see that "complex" is a big claim: you must show that knowing them, building them and controlling them are really difficult.

# The first step against unorganised complexity

The first thing we do against **unorganised** complexity is to **identify the parameters** and then **turn dynamics into statics**. That is, we take a snapshot of a subject that is changing and work with that. What a parameter is I explain in [[foundations/change-dynamism-and-system-dynamics|Change, dynamism and system dynamics]].

# Three groups of systems

We have graded complexity from the simplest systems (linear) up to degree nine ([[foundations/complexity-and-bouldings-nine-levels|Complexity and Boulding's nine levels]]). Beside that, we must know three groups of systems separately:

- **General (self-regulating) systems.** Systems that have goals of their own and drive their behaviour by them.
- **Control systems.** Systems that adjust the input by measuring the output and comparing it with the goal (Boulding's level three). Their basic concept is **feedback**.
- **Adaptive systems.** Systems that change their own structure or rule in response to changes in the environment. The difference from a control system is that control only adjusts the value, while adaptation may change the rule of adjustment itself.

As we move from general to control to adaptive, the systems ask us to look more at their **behaviour** and less at their fixed structure.

#complexity #control_systems #adaptation

Related: [[foundations/complexity-and-bouldings-nine-levels|Complexity and Boulding's nine levels]] and [[foundations/change-dynamism-and-system-dynamics|Change, dynamism and system dynamics]].
