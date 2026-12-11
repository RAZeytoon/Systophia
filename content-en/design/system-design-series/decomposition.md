---
date: 2026-12-11
title: "System decomposition: for what purpose and from what angle?"
description: "Decomposition makes no sense without a purpose. The purpose (understanding, building, repair, using parts, or destruction) sets the method, and the method builds the knowledge you get."
translation: طراحی-و-طراحی-سیستم‌ها/جلسات-طراحی-سیستم/تجزیه-سیستم
lang: en
tags:
  - decomposition
  - system_analysis
  - system_design
---

> [!question] What are we looking at?
> If holism is right, where does decomposition fit? And when we take a system apart, by what criterion and by what route?

> [!info] Source
> My reading of the "decomposition" section in Mr. Yaser's system-design series; see [[design/system-design-series/index|System design sessions]]. I left out political and doctrinal examples.

# Holism and decomposition

The holism usually recommended in analysis and strategy does not come entirely from the parts. Unless you have an overall picture of a subject you cannot reach the large picture from the parts alone. So if someone presents a decomposition and recommends from it, a bigger picture probably sits in their mind and they arranged the parts by it; this is usually ignored. There are **rules** for placing parts together, which come from understanding general rules. In natural, especially chaotic, systems we do not place parts pairwise; rules place them, like iron filings on a magnet, whose final shape can be partly guessed from the rule. The "overall picture" is not the exact arrangement but the rules governing it.

Does decomposition have a place in this view? Yes. Even if understanding is holistic, for **implementation** and bringing the system into the real world we need the parts. Like a puzzle whose overall picture you grasped, but to build it you need the exact place of each piece. So decomposition is needed and cannot be negated.

# Decomposition and analysis

"Analysis" usually rides on decomposition. But not all understanding comes from decomposition: there is top-down holistic understanding and understanding based on testimony (the claim that "everything must be experienced" is open to challenge). Key point: **decomposition-and-analysis is purposeful.** Without purpose and direction you cannot decompose and analyse a system. We might take a building apart to reuse its parts in another building or to understand its materials and strength; these are different kinds of decomposition. The axis, cross-section and dimension along which we break a phenomenon depend entirely on outlook and purpose (a functional view, or the phenomenon's place in its reference system).

An important result: **the method of decomposition builds the resulting knowledge.** If you break a building into parts by mechanical structure and the boundaries of its components, you will never reach the atomic bonds of its materials, and if you break down its soil and materials you will never reach the engineering of its frame. Teachers of "decomposition and composition" usually assume the audience accepted the system's place in its reference system and built the knowledge tool on their own method of decomposition; so nothing more than that method gives is obtained.

# Four purposes of decomposition

1. **Decomposition for analysis (understanding).** As above.

2. **Decomposition for composition (building).** Understanding is not a precondition of composition, nor the reverse. By opening an MRI machine and knowing each part you cannot build a new machine; conversely, someone may open a clock and close it again without understanding how its parts work. We can (loosely) equate **technology** with the power of composition and **science** with understanding: two separate things. (Example: a factory builds helicopter parts and the helicopter flies, yet about why some parts have their shape they say "that company makes it so.") To build you need not have full analysis and understanding, but you certainly need **decomposition**.

3. **Decomposition for reproduction, repair or use.** In reproduction (building a copy of an existing system), decomposition is like a repairer who opens something and closes it again. In repair you must decompose so as to intervene in one part, which is more complex. In **using parts**, the desired upper composition is understood, yet you can neither tear down and rebuild the existing system nor accept it as is (a modern villa whose architecture is to be changed, or a school you cannot demolish with all teachers fired). The cost of decomposition is often higher than rebuilding; what remains is modules installed separately (taps, a chandelier).

 Two errors in using parts:
 - **Analysing parts in their current place.** They must be analysed independent of their place. Otherwise the place of reusable parts is taken as fixed and the new architecture is arranged around them, and the shower ends up in the living room.
 - **Not changing the main composition.** Instead of changing the architecture, only the decor is changed: the modern villa remains and its facade is decorated. The main composition stays and only the look changes.

4. **Decomposition for destruction.** Analysis to disable something (like defusing a bomb) differs from building. To destroy, you need not act like composition: to build a bridge you must compute every pier exactly, but to demolish it you only need the location and amount of dynamite. Hackers know this: they do not necessarily know how the system works, they just penetration-test. Two important points:
 - **The opposite of building is not demolishing and the opposite of demolishing is not building.** From the analysis written to destroy something you cannot build it. A building torn down with a pickaxe cannot be built with a pickaxe.
 - Destruction means **removing the function** of the system; so focus on core processes and root causes (a person, an organisation, a culture, even a single rule). Secrecy is also a defence: in information security they say the most important factor is not claiming to be secure; a claim provokes others to attack.

# Building versus designing

To compose (in many engineering and technician layers) you need not understand all the parts; for **design** you must, especially when design is at the system's function layer (i.e. you must change the function). Not everyone in the system needs to understand everything (explaining it to all costs learning and may let each realise it by their own imagination). If understanding and building get tied together, a strategic error occurs because the indicators of each are used for the other. Anyone can design at the level they understand; otherwise they are a technician. For example, a mechanical engineer assigned only as a mechanic should not be expected to design the structure of engineering disciplines.

Design needs three things: **a mental picture, implementation skill, tools and facilities.** A design that cannot be implemented is imagination, like a painter with a unique image in mind who cannot put it on paper. And **trial and error is possible in composition, not in decomposition**: to know whether a design works it must come to the real world.

# The curse of a prolonged transition

If you have not accepted an upper paradigm but accept its method of decomposition (for example you object to a paradigm but teach on the basis of that paradigm's decomposition and ask its graduates to reform it), a contradiction arises. To justify it they say "it's a transition period," but the rule is: **if the transition lasts so long that its output returns to its input and reproduces itself, it is no longer a transition, it is stability.** During the transition the system must be able to send its outputs out deliberately. The condition for crossing: along with negating the current state, "what should happen" (the next mainstream) must be clear. And if the old system's output becomes the new system's manager, it blocks passage and turns transition into stability. Once a system is caught reproducing itself, it is no longer reformed gently; it needs a blow.

An ambiguity: doesn't every system try to survive, so is a temporary system impossible? Answer: the reference system must be alert and **prune.** Leave a system alone and it reproduces itself. And organisations built to "fight a problem" have lives that depend on the problem not being solved.

# Types of decomposition

Decomposition can itself be decomposed: on what basis? (physical, chemical, cellular, organic…)

- **Functional:** by the functions of parts. In a mechanical system each gear and screw and its coordinates matter; the closer a system is to chaotic (a tree), the less you need to decompose each leaf, you define a general part called "leaf" and only its type and material matter.
- **Boundary-based:** the level of analysis (macro/micro) shows the boundaries of parts.
- **Partition-based:** when boundaries are unclear, conventional features are set. A partition divides a set into subsets whose union is the whole and whose intersection is empty. If subsets overlap, it is no longer a partition, it is multi-layer decomposition (like the layers of a city's GIS map).
- **Multi-dimensional:** first decompose from one viewpoint (say function), then from another (say material) and cross them.
- **Relation-based:** the parts themselves matter little (like a family tree or a telecom network).
- **Linear versus recursive:** in **linear** (waterfall) decomposition each step builds on the previous step's result and the link to the original system is cut (like drawing a DFD from an EFD in SSADM); it is imprecise. In **recursive** (in loop-bearing, multi-dimensional systems) the system is decomposed from one viewpoint, returns and is decomposed from another (like RUP or a mechanical drawing taken from three directions).

In practice a mix is usually used.

## The hidden upstream

Most sciences and technologies reached us after several linear decompositions. Someone working with the lower layer is usually unaware of the **upstream.** Example: someone splits the world into the four concepts of PEST (political, economic, social, technological) and several people are each assigned to analyse one; none knows the basis of the split. This does not matter until the upstream needs changing, and then it is a big curse.

## The system's digestive power

The farther **back** you can go in decomposition and the more your composing power grows, the greater your power to digest and change phenomena. Someone who works at the level of mechanical parts cannot put a chair leg in place of an arm; but with a furnace and foundry he can melt the part and cast another. The system's "digestion" shows how far it can take something external, digest it and use it in its own paradigm. A system without digestion, when it imports something from outside, has imported only its veneer.

# Summary

- Do not decompose without purpose: first ask whether it is for understanding, building, repair, using parts or destruction.
- The method of decomposition fixes the range of knowledge; one basis (mechanical) does not reach another (atomic).
- When reusing old parts, analyse them independent of their former place and change the main composition.
- Destroying and building are two separate skills.
- Beware of a transition that reproduces itself.
- Do not forget the upstream of the decomposition.

#decomposition #system_analysis #system_design

Related: [[design/system-design-series/composition|System composition]], [[design/system-design-series/abstraction-and-generalisation|Abstraction and generalisation]] and [[design/system-design-series/index|System design sessions]].
