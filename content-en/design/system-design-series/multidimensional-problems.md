---
date: 2026-12-11
title: "Solving multidimensional problems: upstream rules and the limits of control"
description: "Complexity mostly comes from our ignorance and limits, not from the problem itself. Going up the rule layers reduces contradiction, and you must design on what is in your control."
translation: طراحی-و-طراحی-سیستم‌ها/جلسات-طراحی-سیستم/حل-مسائل-ذوابعاد
lang: en
tags:
  - complexity
  - upstream_rules
  - system_design
---

> [!question] What are we looking at?
> What is a "complex" problem and how should we handle it? Why does going up the rule layers simplify work, and why are most programmes written on variables that are not in our control at all?

> [!info] Source
> My reading of the "solving multidimensional problems" section in Mr. Yaser's system-design series; see [[design/system-design-series/index|System design sessions]]. I left out the religious arguments and political examples and kept only the analytical framework; where the text has a religious basis I wrote it as a working assumption ("if there is a rule above our understanding"). Related to [[design/system-design-series/abstraction-and-generalisation|Abstraction and generalisation]].

# Upstream is more coherent

Higher layers of rules are **more condensed, more comprehensive and more coherent**, until they reach a single point. It is we who have crowded the brief rules downstream. But since upstream is far from instances and application, a rule must first be correctly **abstracted** and then **generalised.** Upstream has few supporters because it seems out of our control and people cling to downstream, like someone who rejects ready, unplanned food at hand and wants lentils and onions because he knows the rules of planting and harvest.

Topics of management, thought and ideas are not very separable in meaning; humans specialised basic concepts in each subject (design, strategy, decision-making) and built separate rules. If you go **bottom-up** (from assessment, human resources, management…) you see gaps and apparent contradictions; if you start **from the top**, coherence forms in the mind.

# Complexity is born of ignorance

"Multidimensional" is a better word than "complex"; a problem is not necessarily complex for everyone. Complexity comes from **ambiguity and not knowing**, not from the volume of work. Multiplying thousand-digit numbers without a computer is slow but not complex; complex is not knowing how it is done.

- **A dimension example:** confine an object in two dimensions; finding its highest point is hard. An observer in the third dimension sees it easily.
- **The dimension that often is not mastered by us is time.** We are enclosed in time and, lacking command of its governing rules, fall into complexity. In design, time is the key to right or wrong. Understanding the behaviour of the time factor itself (scalability, short and long, rules for increasing and decreasing its use) matters more than understanding phenomena's behaviour in time. (Related: [[design/system-design-series/what-and-how-and-time|What, how and the time factor]].)
- Limits of tools also stop us, even if we stand on a higher dimension.

# Wise design and decision

A wise decision is taken with **higher layers** of rules, even if it does not look logical in a lower layer. Instead of rushing into a subject and checking variables, one should know the hierarchy of governing rules and climb. More information does not reduce complexity, except information discovered from the rule.

## Working assumption: above my understanding there is also a rule

Design must proceed on the assumption that **there are always concepts the designer does not understand**, whose rule must be received (discovered) from somewhere; and leave room for the unknown in the plan. Some views **fabricate** rules (humans are rule-makers); this text takes the **discovery** view: even a rule that humans set is under rules beyond their control. "Discovery" also means finding the **warrant** of the rule, that is, connecting to a reliable source, which is possible with reason, not without it.

Practical result: in facing a problem there is usually not much ambiguity about "what should be done?"; the ambiguity is about "what will happen?" (the result). Trying to resolve ambiguity about the result is futile; focusing on "what should we do?" greatly reduces complexity and builds more stable institutions, even if reaching the result takes years.

Two points on craft and science: in one view **experience** is called science and what is above it "meta"; in another, upstream is called science and experience **craft** (execution, calculation and right use of tools). Reason and rational tools are not set aside; all are needed to find the warrant of a rule.

# "I will find a way", not "I will build a way"

For apparently complex problems there is often a simple solution. Design based on **finding** a way focuses on how it gets implemented (technical layer and calculation). Design based on **building** a new way focuses on rule-setting and arranging the game; it is complex and may work in the short run, but in the long run self-made rules clash with upstream rules.

If you took a rule from above and no result came, people often think "the fault is in the rule" and change the foundation, instead of correcting their own understanding of the rule. (The example raised: a business that began on a particular foundation switched to the usual competitive indicators the moment it failed to reach a result at one point, and succeeded neither on the old foundation nor the new.)

# The place of experience

In the social sciences rules are often taken from experience; but:

- **Experience is for calculation, implementation and the how**, not for discovering principles. Experience warns that **our understanding** of a principle was wrong; it does not change the rule itself.
- Experience, like reverse engineering, has many inputs and you cannot guess which rules were involved at the same time.
- Another function of experience is **personal development** (maturity and understanding), which differs from using experience to extract a rule.
- Two people who really pursue an upstream principle reach the same thing; the difference lies in lower layers. Principles are limited and few.

# Two ways to discover a rule

1. **Go back to the primary sources** that hold rules that are always right, even if we do not grasp why.
2. **Generalise the right rule of one phenomenon to another** (a designer's method for stronger minds; more efficient than collecting data, questionnaires and big data). Like the Qur'an, which argues by parable (the foam versus what benefits people and remains). Advice: study the main rules of physics (gravity, inertia, impact, entropy), physiology, embryology and ecology; they generalise to society, politics and economics, provided the way of generalising is right. Perhaps the error of generalisation is even smaller than that of discovering directly from the phenomenon.

# Three points in applying rules

## 1. Rules are hierarchical

Most analysis tools (even cause-and-effect) take rules as same-level, give them coefficients and sum them algebraically. One must see which rule **governs** another and which can **veto** lower-level rules (like mechanics, where above some mass certain Newtonian rules no longer hold). We may not design a system on one principle; several principles are used together. Upstream principles are of two kinds: 1) those that explain the **physics of the system** (properties of humans, society, parts), which is usually ignored since people rush to "what should be done"; 2) recommendations (what to do). For example from "humans are hasty" one can design an economic or social system and ask how to make a hasty being patient. In the "how" one can be a **pluralist**: principles are accepted and individuals give different designs.

**Gradual removal of ambiguity:** error is absorbed downstream and compensated upstream. Much doubt comes from laziness and from being caught in philosophical discussions (the night before an exam someone unprepared asks what studying is for). When you step onto the path of action despite ambiguity, many ambiguities clear up along the way.

## 2. Define your relation to the factors

How far each factor is **in my hands** comes before most analysis, planning, design and decision. If you do not know this, most energy goes into designing variables that were never in your hands.

- **Writing plans for others:** "some behaviour should appear in people so poverty is removed" is planning for others. One must plan for the variables in one's own hands and put decision and assessment on them.
- **The power-seeking born of this mistake:** when a plan hits external factors the decision-maker thinks his power was low and strives to rise, while the problem was that he wrote plans for others; otherwise he could have had an effect at any level.
- **Drop the fixed factors from the start:** for example, trying to change people over thirty is "beating water in a mortar"; instead understand them and tune the system around them.
- **A council structure** worsens this: each person writes others' duties and is not responsible himself, and each tries to hold on to his own authority and resources.
- **Action rather than the effect of action:** every sensible person should identify what he can do to reach a given result. Often a "strategy" is a list of **wishes** (a wish list), not "what to do." And a goal is of two kinds: **point** or **direction**; "improve children's learning" is neither (a vague cloud). An abstract concept cannot be a goal; it must at least reach a logical, measurable layer. If the goal is vague, a sensible person either builds the tool to reach the goal or changes the goal to be solvable with the tool.
- **Corollary: don't drag the elders' quarrel to the public.** A construction project manager need not think about reforming the government. The tool governs the rule; for an employee thinking of buying a 200-billion building is meaningless; the same for a country that should not set ten percent economic growth as a goal without tools. Exceptions exist but "the rare is as the non-existent"; one cannot write general advice for a few cases.
- **"National long-hope":** focusing on out-of-reach things becomes wishing, and worse, **numbness** toward failure to arrive (a twenty-year vision that is not met and nobody is upset). Many programme writers have already prepared themselves for "not happening." Example: repeating the design of a national product with the same approach that failed many times, without asking "what has changed?"
- **Recommendations:** if you cannot reform a structure, build a system that **swallows** it (like Snapp swallowed taxi driving); and **think big, act small**: first use what you control properly so the next range opens. Variables in your control link to those not in it through causal chains.

## 3. Conflict of rules and desirabilities

Conflict between rules brings complexity: often we understand a rule but cannot apply both because it conflicts with another. **Conflict results from limits**; the fewer the limits, the less the conflict. Two kinds:

- **Longitudinal:** one thing takes priority over another and eliminates it.
- **Transverse:** pleasure versus growth, eating versus health.

In organisations too, time, place, resources and human capacity make limits and halt the plan. One way to reduce conflict and complexity is **going up**: the higher the layer, the fewer the limits and conflicts. In a framework that sees resources as unlimited, one person's growth does not necessarily limit another's (unlike competitive pyramids where space narrows at the top).

# Summary

- Complexity = ambiguity and ignorance, not volume of work; the time dimension makes the most complexity.
- Start from upstream to gain coherence; a wise decision is taken with higher layers.
- Discover a rule, don't fabricate it; experience only warns that our understanding of the rule may be wrong.
- "I will find a way" is preferred to "I will build a way."
- Rules are hierarchical; avoid same-level algebraic sums.
- First see what is in your hands; don't write plans for others, and a wish list is not a strategy.
- Conflict of rules comes from limits; going up reduces it.

#complexity #upstream_rules #system_design

Related: [[design/system-design-series/abstraction-and-generalisation|Abstraction and generalisation]], [[design/system-design-series/what-and-how-and-time|What, how and the time factor]], [[design/system-design-series/index|System design sessions]].
