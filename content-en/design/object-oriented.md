---
date: 2026-12-10
title: "Object-oriented thinking"
description: "What object orientation is, its four pillars, why it matters to a systems analyst, and where an object-oriented view misleads us."
translation: طراحی-و-طراحی-سیستم‌ها/شیءگرایی-(Object-Oriented)
lang: en
tags:
  - object_oriented
  - OOP
  - systems_design
---

> [!question] What are we looking at?
> Is object orientation only a style of programming, or a way of looking at the world? And what does a systems analyst gain from it?

# The main idea

In **object orientation** we see the world as a set of **objects**. Each object has two things: **data** (its state) and **behaviour** (what it can do). Objects exchange **messages**, and the system is built from these interactions.

Three basic terms:

- **Class:** the template. It defines what data and behaviour each object of this kind has.
- **Object:** an instance made from a class.
- **Message / method:** a request one object makes of another.

# The four pillars

1. **Abstraction.** We ignore detail and keep only the properties needed for our purpose. A "bank account" in the bank's system is not the same as a "bank account" in the customer's mind.
2. **Encapsulation.** We put data and behaviour together and hide the internal details behind an interface. The rest of the system knows only what the object *does*, not how.
3. **Inheritance.** A class can inherit the properties of another and add to them.
4. **Polymorphism.** Several objects of different kinds understand the same message, and each responds in its own way.

# Object orientation and systems analysis

Object orientation is very close to systems thinking:

| In a system | In object orientation |
|---|---|
| Part / subsystem | Object |
| Boundary and interface | Encapsulation and the public interface |
| Relation | Messages and dependencies between classes |
| Hierarchy | Inheritance and composition |

This is why object-oriented analysis and design (**OOA/OOD**) became common: in analysis we find the objects of the problem world (customer, order, invoice), and in design we turn them into software classes. Their shared language is **UML**, especially the class and sequence diagrams.

# Where does it mislead?

**Objects are not everything.** The object-oriented view sees relations as secondary and the object itself as primary. But in many systems relation and process matter more than the thing: workflow, feedback, emergent behaviour. For those, a process view or system dynamics fits better.

**Where does an object end?** The boundaries of objects in the real world are usually a convention. In an organisation, a "customer" is not an object with a clear boundary; it has roles, culture and history. If we treat it as a record, we lose things.

**Beyond technology:** the architect Christopher Alexander, in his well-known talk at the OOPSLA conference (object-oriented programming), warned programmers that they had taken the "pattern" only as separate pieces and left behind its moral dimension and its aliveness. Object orientation is a good tool, but it is not the goal.

# In practice

When I analyse, I use object orientation for two jobs: finding the **main concepts** of the domain (the nouns) and writing the **responsibilities** (the verbs). Then I go back and ask: *did the important relations and feedback loops get lost in these objects?*

#object_oriented #OOP #UML #systems_design

Related: [[foundations/ucd-and-uml|User-centred design and UML]] and [[foundations-of-knowledge/subject-and-object|Subject and object]] (where the word "object" comes from).
