---
date: 2026-12-11
title: "Abstraction and generalisation: from instance to rule and back"
description: "Abstraction is finding a rule from several phenomena and generalisation is applying it to others. What makes the ability to abstract, how approach changes the rule, and where statistical methods mislead."
translation: طراحی-و-طراحی-سیستم‌ها/جلسات-طراحی-سیستم/انتزاع-و-تعمیم
lang: en
tags:
  - abstraction
  - generalisation
  - rule
  - system_design
---

> [!question] What are we looking at?
> Design rests on rules, not instances. So how do we pull a rule out of several phenomena, how do we know it is right, and why can't everyone do it and why shouldn't we expect them to?

> [!info] Source
> My reading of the "abstraction and generalisation" section in Mr. Yaser's system-design series; see [[design/system-design-series/index|System design sessions]]. I left out the political and doctrinal parts.

# Definition

**Abstraction** is discovering a rule from a set of phenomena. **Generalisation** is applying the rule to other phenomena. While thinking, even while daydreaming, a person constantly goes back and forth between the two: he understands and uses his understanding to interpret other phenomena, sometimes even to justify a wrong belief. Knowing how this back-and-forth works helps a lot in analysing problems. Error isn't always from ignorance either: sometimes the "way of understanding" is wrong and fixing it prevents error.

This back-and-forth first happens inside us (arguing with ourselves) and then comes out in speech. Once out, outside forces activate and force the speaker to defend what he said. So do not say what you are not sure of: one becomes indebted to what he has said. (A policy trick is the same: put people in an emotional situation so they have to declare, and then society itself pressures them to justify.)

# Logic: a measuring tool

Part of the rules of abstraction and generalisation is what logic teaches. Logic is not "learnable" so that learning it makes you logical; a sound mind acts logically by nature and the science of logic records and classifies that way. But knowing the common errors of the mind (bias, incomplete induction, sophistry, fallacies) gives a **touchstone** to tell whether we are on the right path. System designers and policy writers are advised to study logic, because often an argument we think valid is not, and even with a correct conclusion the path may be wrong.

**Abstraction differs from thinking logically.** Logical thinking about one instance is acceptable; abstraction means going back a layer and deriving a rule that correctly describes several instances, and at higher ranks a genus and a type.

# Four prerequisites for abstraction

1. **Mental power.** Much of it is innate and not trainable. About bodies we accept that a small child will not become a heavyweight champion; about the mind we do not. Not everyone can be expected to abstract, and not every abstract saying can be told to everyone. Rules are usually used with elites and analysts, and with the public you speak in instances, examples and description. Before expecting abstraction from yourself or others, measure capacity; many have wasted years in the delusion of special ability.
2. **Skill.** Every talent needs training and is age-related (start gymnastics at twenty and you get a slipped disc). Geometry and mathematics are very important for developing the mind and mental freedom, perhaps more than many other subjects. A suggestion: by about age ten every child should have grasped geometric analysis, mathematical logic, set algebra and causal systems; once the mind's computational base forms, we translate everything into it. Teaching that pours in a large amount of content instead of cultivating analysis, and ignores emotions, collapses the mind after a while. (Talented students usually reason around their attachments: first they become attached, then they reason.)
3. **Experience.** A person first abstracts, then gets feedback and the rule's rightness or wrongness becomes clear. A rule discovered from low-level experience that does not match upper rules collapses below, and this itself is an experience: the path of repeated error shortens.
4. **Wisdom.** Understanding the inner from the outer; saying simple but multi-layered things from which each takes according to his understanding. First a rule governs the instances, then the rules themselves become instances and a higher rule governs them.

# Rules have rank

Abstraction is **graded**. The higher the rank of a rule, the more varied phenomena it describes, but the harder it is to understand, derive and transmit. A geometric example:

- First rank: the sum of the interior angles of any triangle (in Euclidean geometry; the population studied must be specified) is 180 degrees.
- Higher: the sum of the angles of any regular polygon is 180×(n−2).
- Higher still: the sum of angles of polyhedra in three dimensions, with a more complex but more universal formula.

The higher we go, the more condensed and descriptive but harder to understand the rule is. Humans have always wanted to raise the rank (Einstein spent his last twenty years looking for a theory to unify all forces). In the humanities testing is hard and sometimes force enters the argument instead of testing: whoever has more force sets the upper-layer rule. And above every rule there is a rule we have not reached.

# Design by rule, not instance

- **You cannot design an instance with an instance.** Design rests on rules, and rules grow away from instances as they go up. If a rule you set is of the same kind as the instance, doubt it.
- Gauge your audience before stating a rule. Many officials cannot go one step above the instance; they match the rule to the first instance and generalise wrongly. A large share of thinkers' time goes to conveying meaning to such audiences.
- Writing: if you hold something only in your head and cannot write it, you are effectively not thinking. Abstraction and generalisation are not possible without tools and writing.
- Spotting an upper-layer error is hard for the public: a primary school child will reject "the sum of a triangle's angles is 190," but only one who knows the maths will reject the polyhedron rule. Social phenomena are the same: people use a partial rule to describe everything when higher ranks are needed.
- A language example: the public says "light lilac, salmon pink, elephant grey" for colour, but the systematic person says "colour code", that is, a number.

# Correcting a rule

One exception is enough to refute a rule. There are two ways to fix it: keep the rule and narrow the population, or keep the population and change the rule. The first can be pushed down to a single instance, but then the rule becomes useless: "Hossein is the most handsome single man from Isfahan in the organisation" is always true and good for nothing.

# Approach affects abstraction

One of the nicest examples in these sessions is **colour.** We have two colour systems.

- **Light colour (additive, RGB):** three primaries (red, green, blue). Adding light combines colours; absence of light is black and the combination of all three is white. It is decomposable.
- **Painting colour (subtractive, CMYK):** primaries (cyan, magenta, yellow + black as a base). A paint colour absorbs part of the light and reflects part. Absence of paint is white and the combination of all three is black. It is not decomposable (black cannot be decomposed into primaries because it comes from "absence of reflection").

The same phenomenon, with two approaches, builds two computational systems and two sets of rules: a lighting designer and a painter both work with colour, but their formulas, outlook and way of decomposing and composing differ entirely. Lesson: **the viewpoint we take on a phenomenon determines the rule extracted.** And once an initial computational system forms in the mind, later phenomena are recognised with that system's bias. (That is why developing the mind's base computation in childhood matters.)

# What steals rule-making

Rule-making and understanding rules depend on the **purity of the mind** from attachments. One property of a rule is that it frees us from human senses: one person calls a colour lilac and another indigo, but a colour code has no such error. The main source of error in reasoning is usually not of the nature of reasoning but of **interests and benefit**: a person first decides by benefit and then argues. A doctor who finds a drug to treat the patient and one who finds it for wealth and fame work two different ways. **Freedom** means understanding and reasoning independent of attachments, benefit, pleasures and pains, and it has ranks too. (Ibn Sina gives an exercise: sit somewhere neither hot nor cold, neither bright nor dark, neither soft nor rough, and imagine you have no body; what remains is the self.)

# Research method and likely errors

"Research method" at university means abstracting a rule from instances with hypotheses; for example, that to find a rule you need not experience every instance. Most methods are statistics and probability (the uncertainty principle, Cronbach's alpha), and assuming probability is a confession of not understanding the truth. (A safety factor in engineering is the same: since we are unsure of the measurement we multiply a risk factor.) "I don't know" is half of knowledge, but accepting the unknown as part of knowledge is different.

Three errors of probabilistic methods:

1. **Incomplete induction:** you do not see all instances.
2. **Correlation and regression:** a hypothesis can bias data collection. Accumulated data (such as election data), even random, show high correlation, and anything can be attributed to anything; many humanities theories are like this.
3. **Swapping cause and effect:** does success bring motivation or motivation success? Add talent, environment and education, and all factors have feedback relations and dozens of theories come from every direction. The humanities are sometimes a game of rearranging the causal system, and modern science is developed by those whose credibility depends on developing theory.

In-depth interviews, Delphi and grounded theory are not about the phenomenon itself but about the **opinions** of those who have an opinion about it; and in the world of probability the majority view (even if wrong) becomes science.

## The problem owner and being part of the problem

A problem belongs to whoever has **power to act and influence.** If a student works on a problem that is neither his nor his professor's nor his university's, his findings are scattered talk (and a startup's advantage is turning an academic problem into the person's own real one). A problem means the current state is not desirable or needs improvement. And **those involved are part of the problem**, not necessarily part of the solution; interviewing someone to find a solution is different from seeing them as part of the problem to be controlled so their wrong outlook does not enter.

## Alternative: manipulate the phenomenon itself

Instead of polling opinions, manipulate the phenomenon itself. Until a phenomenon is understood one should not comment. If you interview, contrary to the usual advice to drop outliers, **focus on outliers and counter-current data.** An expert is someone who has done something in the field, not someone who has been there long (if they were an expert the problem would be solved). To tell whether someone understood a phenomenon or only heard of it, ask a substantive question: if they can analyse, with their own outlook, something they have not seen and the analysis is near reality, they understood; if they merely formulate what they saw or heard, they did not. One who understood the essence can generalise.

## Consensus and reproducing a weak solution

When the mainstream becomes statistical ("what more and more important people say is truer"), the way is closed for anything new. **Consensus on a ruling** differs from **consensus on understanding a phenomenon**: consensus after exhausting all analytical and rational routes is acceptable where truth cannot be grasped, but you cannot write grand policy by polling a few people on the nature of cyberspace or the elite. Understanding a phenomenon has a method.

# Summary

- Pull the rule from instances, write it, test it and get feedback.
- Know the rank of a rule: higher means more universal and harder to grasp.
- Match language to your audience: rules for elites, instances for the public.
- Approach builds the rule; the base computational system forms early in the mind.
- Before looking for error in an argument, check the attachments and benefit pushing it.
- Learn about a phenomenon from the phenomenon, not from others' opinions of it; focus on outliers.

#abstraction #generalisation #rule #system_design

Related: [[design/system-design-series/what-and-how-and-time|What, how and the time factor]] and [[design/system-design-series/index|System design sessions]].
