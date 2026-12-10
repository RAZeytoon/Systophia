---
date: 2026-12-10
title: "User-centred design and UML"
description: "Why design should start from the user's point of view (UCD), and what UML is and is not."
translation: مبانی-تحلیل-سیستم/07-فصل-هفتم/31-طراحی-کاربرمحور-و-UML
lang: en
tags:
  - UCD
  - UML
  - systems_design
---

> [!question] What are we looking at?
> For whom are we designing what? And in what language do we communicate the design to others?

# User-centred design (UCD)

In **User-Centered Design** the first question is: *for whom are we designing what?* If we look at the problem this way we put the user in the highest position and design from their point of view, not that of the builder or the technology. It is the old lesson "the right problem first" which also appears in [[design/index|Design and systems design]].

In practice UCD means involving the user at every stage: understanding the need (interviews, observation), building a prototype, testing with real users and iterating. What we saw in [[foundations/elicitation-techniques|Techniques for gathering requirements]] reaches design here.

# UML

**UML** stands for **Unified Modeling Language**. Its main aim is to define a standard way of **visualising** the path of system design. An important point: UML **is not a programming language**; it is a visual language. We draw diagrams with it, not code.

Some commonly used diagrams:

- **Use Case**, for what the system does for whom (which we saw in [[foundations/use-case-modelling|Modelling requirements with use cases]]).
- **Class**, for the structure of objects and their relations (I explain this in [[design/object-oriented|Object-oriented thinking]]).
- **Sequence**, for the order of messages between parts over time.
- **Activity**, for workflow.
- **State**, for the states of an object and the transitions between them.

The main benefit of UML is that analyst, designer and programmer can sit down in a shared language. Its limit is that it takes only the part that can be formalised, structural and behavioural; what comes from people and culture does not fit in a diagram.

#UCD #UML #systems_design

Related: [[foundations/relations-and-subsystems|Relations between parts and knowing subsystems]] and [[foundations/futures-studies-and-micmac|Futures studies and the MicMac matrix]].
