---
date: 2026-12-10
title: "Two approaches to cognition in one example: urban traffic"
description: "The same urban traffic problem approached once with analytical cognition and once with structural cognition, to see where they differ."
translation: مبانی-تحلیل-سیستم/04-فصل-چهارم/22-دو-رویکرد-شناخت-در-یک-مثال---ترافیک-شهری
lang: en
tags:
  - cognition
  - systems_analysis
  - traffic
---

> [!question] What are we looking at?
> If we give the problem of traffic congestion to two analysts, one thinking analytically and the other structurally, what route does each follow?

In [[foundations/cognition-structural-and-behavioural|What is cognition?]] we introduced the two kinds of cognition. Here we test them on a concrete problem: congestion in a city.

# The analytical approach

This approach starts from the component, collects data and pulls causes out of the data.

1. **Define the problem.** State precisely what we are dealing with: peak-hour congestion, or a high accident rate at a few specific junctions.
2. **Collect data.** Traffic volume, congestion levels, accident records and road details, from sensors, GPS data, cameras and public reports.
3. **Analyse the data.** Look for patterns, trends and correlations using statistics, visualisation or machine learning.
4. **Identify contributing factors.** For example insufficient road capacity, badly timed signals, no public transport or poor flow management.
5. **Generate solutions.** If the analysis shows one junction causes most of the congestion, a solution may be to optimise signal timing or redesign the junction.
6. **Evaluate and implement.** Use simulation, flow analysis or cost-benefit analysis to choose the best solution, implement it and measure its effect.

# The structural approach

This approach starts from the whole and asks what structure the system has.

1. **Systems thinking.** See traffic as a complex, interconnected system: the road network, the flow of vehicles, transport modes and human behaviour.
2. **Map the system.** Draw a diagram of structure and relations: roads, junctions, signals, public transport routes, pedestrian routes.
3. **Identify system properties.** From the map, ask where the bottlenecks are, what the pattern of congestion is and how the flow behaves dynamically.
4. **Feedback loops.** For instance, whether improving a road increases demand.
5. **Leverage points.** Places where a small change has a large effect: key junctions, main highways, public transport hubs and the traffic management centre.
6. **Intervention strategies.** Adding lanes, intelligent transport systems, promoting alternative modes or synchronising signals.
7. **Implement and evaluate.** Implement in specific parts of the system, measure and adjust according to the result.

# Where do they differ?

In one sentence: the first approach asks **"which part has the problem?"** and the second asks **"where in the structure does this behaviour come from?"**

The analytical approach stresses components and their properties, and often goes deep into detail. The structural approach stresses relations, organisation and higher-level patterns. The second is holistic and the first reductionist. In practice we need both: data says *where*, structure says *why*.

#cognition #traffic #systems_thinking

Related: [[foundations/cognition-structural-and-behavioural|What is cognition?]] and [[foundations/hierarchy-and-decision-cascade|Hierarchy and the decision cascade]].
