---
date: 2026-12-10
title: "Change, dynamism and system dynamics"
description: "The difference between change and dynamism, parameter versus variable, event and trend, and why without system dynamics even a simple decision can turn into something unexpected in a loop."
translation: مبانی-تحلیل-سیستم/06-فصل-ششم/28-تغییر،-تحول-و-پویایی‌شناسی-سیستم
lang: en
tags:
  - system_dynamics
  - parameter
  - dynamism
---

> [!question] What are we looking at?
> Are "change" and "dynamism" the same? And why, without a dynamic view, can a simple decision turn into something else in a loop?

# What is a parameter?

A **parameter** is a property of a subject. If we throw away the detail and keep only the properties, we have written in parameters; "the average traffic of a city" is a parameter, for example. A parameter differs from a variable: a variable changes inside the model, while a parameter is the property that determines the shape of the model.

Parametric understanding means getting the relation between two subjects by looking at a few parameters. With four parameters, for example, we can compare Iran and Pakistan: population, income per head, the number of addicts and the average cost of a young person's marriage. With just these four numbers we get a very telling picture of the difference between the two societies.

# Change and dynamism

**Change** means the value of a parameter changes. The body temperature of a person is 37 degrees. If they get a fever or a chill the value goes up or down. This is the meaning of "a parameter is not fixed". **Dynamism** means the parameter itself changes. The general rule: if at least one **parameter** (not a variable) changes, dynamism has happened.

An interesting question: if we remove time from dynamism, does dynamism disappear? No, because **place** can change too. If we fix both time and place? Still no. There are three kinds of dynamism: **temporal, spatial** and (as I put it) **qualitative**, such as acidity, that is, a change in properties.

# Event and trend

A reminder: a system is parts, relations and a goal. Here two more things are added:

- **Event:** a specific, point-like occurrence.
- **Trend:** the repeating pattern of events over time.

**Events usually ride on trends.** A power cut in a region, for example, gets its meaning from the trend of power cuts in that region. And if the number of events grows, we should no longer answer them one by one; we must treat the trend. (This is discussed in Dr Mashayekhi's book on system dynamics.)

# Why system dynamics?

Real systems are dynamic in practice, but for modelling we try to look at them as static: like a snapshot from above. This is useful but carries a risk. If we do not know **system dynamics**, we do not understand the **reinforcing loop**. For example we make a definite decision (on a social issue) and do not know that, in a loop, it may turn into other things and even have the opposite effect.

System dynamics is exactly the tool for seeing such loops: stocks, flows and positive and negative feedback. We return to it in the topic of design.

#dynamism #parameter #system_dynamics

Related: [[foundations/general-control-and-adaptive-systems|Grading complexity: general, control and adaptive systems]] and [[foundations/open-closed-systems-and-inputs|Open and closed systems and kinds of input]].
