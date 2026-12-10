---
date: 2026-12-10
title: "Connectivity analysis"
description: "Connectivity analysis: when relations matter more than components, and why soft mathematics suits it."
translation: مبانی-تحلیل-سیستم/05-فصل-پنجم/24-تحلیل-پیوندی
lang: en
tags:
  - connectivity_analysis
  - systems_analysis
  - soft_mathematics
---

> [!question] What are we looking at?
> If we want to know how the parts of a subject are connected, and not only what the parts are, what tool do we use?

# A reminder: what was analysis?

In [[foundations/defining-vs-analysing|Defining versus analysing a system]] we saw that analysis means breaking a whole apart and knowing its parts and their relations. Connectivity analysis is the part of this work that puts its emphasis on the **relation**.

# What is connectivity analysis?

Connectivity analysis examines how the parts of a subject are linked and what these links say about the whole. The classical example is the work of Professor Atkin, who took this view to urban problems with matrices and sets; I wrote about it in [[analysis/q-analysis|the hidden geometry of "us": an introduction to Q-Analysis]]. The central idea is that if we write the parts and their connections in a matrix, we can reach conclusions from the structure of the links without having to know the exact inside of each part.

# Its tools

Three concepts come together:

- **Soft mathematics.** Mathematics that is not sensitive to "epsilons": if a number shifts slightly, the overall result does not change. This suits social and urban systems, which have no numerical precision.
- **Fuzzy logic.** Instead of "is or is not" it gives degrees of membership: a relation can hold "to some degree".
- **Relations and matrices.** We write the relation of each pair of parts into a cell of a matrix and use the properties of matrices to find clusters, bottlenecks and paths.

# An example: the city as a chessboard

The example I used in class: divide the city into squares like a chessboard and treat each square as a part. Then build a matrix showing which square is connected to which (in terms of traffic, adjacency or functional dependence). Without knowing what is inside each neighbourhood we can see which areas are knotted together and which are cut off.

Once we have such a matrix, questions that were qualitative (is this area important?) become computable. If removing one square splits the whole matrix into two pieces, that square is a critical point.

#connectivity_analysis #soft_mathematics #matrix

Related: [[foundations/large-scale-analysis|Large-scale analysis]] and [[foundations/cognition-structural-and-behavioural|What is cognition?]].
