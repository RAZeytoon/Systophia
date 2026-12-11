---
date: 2026-12-11
title: "System assessment: indicators, steering and gaming"
description: "Assessment is measurement for improvement, not just knowing. Indicators must be translated from upstream to downstream, kept few, and guarded against being gamed."
translation: طراحی-و-طراحی-سیستم‌ها/جلسات-طراحی-سیستم/ارزیابی-سیستم
lang: en
tags:
  - assessment
  - indicator
  - system_design
---

> [!question] What are we looking at?
> How do you design an assessment system that really improves the system and not just the indicator? Why are indicators gamed and what should be done?

> [!info] Source
> My reading of the "assessment" section in Mr. Yaser's system-design series; see [[design/system-design-series/index|System design sessions]]. I left out the final part of that session, which rebuilds assessment on religious-political values, and the political examples; only the analytical framework remains. It complements [[design/system-design-series/function-and-need|Function and need]].

# What is assessment?

The words Monitoring, Evaluation, Assessment, Valuation and Management carry different meanings, and swapping them can destroy a system (for example evaluation in place of monitoring). Here "assessment" means Assessment.

Assessment is not mere measurement for knowing; it is **purposeful measurement for improvement.** A blood test alone, with no goal and no improvement, is not assessment. The set of indicators, measurement methods and analysis methods we call an **assessment system**. Four questions before designing:

1. What is the system's goal?
2. What does "improvement" mean and what are its indicators?
3. How are the improvement indicators measured?
4. How can the system be upgraded? (The indicator of improvement is not necessarily the lever of improvement.)

Assessment has no firm classification, and its borders with planning, decision-making and management are blurred.

# Four dividers

1. **Basis:** conformance (to a standard) or comparison (benchmark). Benchmarks: internal, external, competitive, functional and **generic** (comparing two distant industries for a structural likeness, like a cattle farm and a car maker; high metaphorical power).
2. **Purpose:** assessment for knowing, or for implementing strategy and steering.
3. **View of growth and improvement:** countless.
4. **Measurement method:** tool and method (AHP, for instance), which are limited.

# What does assessment do?

For three stakeholders:

- **Reference system:** wants to be sure its need is met. The curse: systems gradually learn it is enough to satisfy the upstream assessment system, not the real need (the "manager-pleasing report"). Then a person's self-assessment and the reference's assessment measure two different things and the system becomes **incoherent**.
- **The system/phenomenon itself:** for upgrading its resources.
- **Competitors:** a competitor is whoever shares limited resources with you. The competitive model is a pyramid (space narrows at the top); in the "getting ahead" model space is larger. The main limit can be seen as limited **opportunity**, not resources; so everyone is more their own rival.

# Direct and indirect steering

- **Direct:** the assessment process itself steers, with no further action (step-by-step feedback, 360-degree assessment; Japanese models).
- **Indirect:** after assessment, external incentive and punishment are defined (American models, common since about 2008).
- **Hybrid model:** like OKR, which ties external incentive to inner factors and step-by-step improvement.

# What do we measure? Input, process, output

- **Input-oriented:** if the input is well chosen the system improves (companies that recruit elites; schools with hard entrance tests). Risk: we credit the system with good output that belonged to the input.
- **Process-oriented:** if work is done right the desired output follows.
- **Output-oriented:** whatever it takes, only better output. Popular with decentralised and startup systems; and even there "output" has shrunk to "sales." Quality is multi-dimensional and has a **trade-off** with time. Social effect: whoever is far from output looks like "cost," and a wave of flight from process work to entrepreneurship comes.

If we knew all three completely, measuring any one would fix the rest; but knowledge is partial and we inevitably combine several.

# Improving versus cognitive

| | Improving | Cognitive |
|---|---|---|
| Job | is itself the lever of improvement | only gives knowledge; action must follow |
| Indicator | **declared**; everyone knows, so they tune themselves | **undeclared**; if they know, behaviour changes |
| Time | continuous or at close intervals (cutting it kills motivation) | event-based and periodic |
| Focus | performance/output | mostly input |
| Example | ranking, "employee of the month" | hiring assessment centres, entrance exams |

Notes:

- **Declared indicators** are mostly designed to give parts behaviour, not exact knowledge; "development" indicators and academic or career pyramids are examples.
- The **delay of effect** sets the assessment time: like a painkiller that needs fifteen minutes. A worker two weeks, a programmer three months, a thinker three years. Assessing everything in one month of the year (a one-off audit) is wrong; measure different indicators in different periods.
- **Redundant knowledge:** if there is no opportunity or capacity to act, repeated assessment brings confusion; take a picture only as often as you can correct.
- **Conflict in a system of systems:** when one system's output is another's input, the "cognitive" assessment of the second (like a national entrance exam) becomes "improving" for the first and turns it into a template-filler. Institutions standing on the **border** pursue their own interest and breed corruption. Solution: distribute the shared interface (equal initial credit to each centre and a variable quota by the previous years' output quality).

# Indicator

**An indicator is something that gets measured.** Turning a concept into something measurable depends on **content** (value load); the tool is not neutral and every method (BSC, EFQM, etc.) carries assumptions about improvement. Tools are like building materials: limited, but the designer's outlook builds different buildings; so you cannot "localise" only part of a method. An indicator must contain "improvement" itself (staff height is no use to an organisation).

## Five questions so an indicator is not gamed

1. Who or what system must raise the indicator, and how does the indicator change with the improvement goal?
2. Why should someone be in the system to raise the indicator, and what is their incentive system?
3. In self-improving systems how is the indicator raised?
4. Are there other motives for raising the indicator?
5. If the indicator is raised by a motive other than the designer's, does the result still matter?

Example: raise attendance hours; but another employee punches the card for him. The goal (more work) is not met. Use **crossing indicators** to see which motive drove the rise.

## Three types of indicator

1. **Direct:** measures the thing itself (forest area). In improving assessment it is usually gamed.
2. **Dependent (effect):** measures an event by its results (a child's height, weight and head circumference for growth; not direct, since it does not measure intellect).
3. **Proxy (cause):** measures a complex phenomenon by what causes it (industrialisation by industrial versus household electricity use; but it could be crypto mining).

Effect and cause indicators are more complex. Three dangers: one cause with several effects, one effect with several causes, and **distance and delay** between cause and effect (like tuning water temperature with several taps and a long hose). At a higher level only experience remains and even the amount of patience cannot be measured. For non-human systems "improving" is meaningless, since the part has no awareness to correct itself.

# Key design rules

## 1. Translate indicators from upstream to downstream

The reference system's need and the parts' growth are not necessarily the same. Upstream growth indicators must be translated into the parts' indicators so downstream growth brings upstream growth. If not translated the goal is lost: every indicator is met and the parts grow, but the main goal is not. Example: the goal "the country's scientific growth" was translated into "individual advancement of professors and students in international rankings." Every assessment system finally reaches the **individual**: the indicator and incentive that moves them and shows them in which direction to improve.

## 2. Put the assessment system at the start of design

Design can start from function (bring a skilled specialist) or from the **assessment system** (set the system's indicators first, engineer the parts' indicators, then find someone whose reference levers give the best motive for that piece). In mission-driven systems where parts lack inner motive, the assessment system can be the system's spine. Before any mission, each person counts his own survival and growth as the first mission; if the directions do not align, they game the system, and the more elite the system, the greater the power to game.

## 3. Minimise

Decomposing indicators is easy and **composing them is hard** (for example 4000 social indicators cannot be summed up by anyone). The more indicators and the more frequent the assessments, the greater the cognitive error and the likelihood of gaming, and the more confused the system. Do not measure what can be computed from another. Break indicators along the phenomenon's own breakdown, not independent of it.

## 4. Don't be herd-like

One policy for all ("everyone publishes papers") creates herd behaviour. Coordination comes not from identical indicators but from a **causal chain** in which raising each downstream indicator raises the upstream. For one person money is the lever, for another position. The fixed part of pay (seniority, degree) is uncontrollable; instead use the right variables, such as **the time you give the person.**

## 5. Declare or not declare indicators

Declaring an indicator is itself an incentive; engineering the declaration (which indicator in which layer) matters. Usually at the top "social effect" is said and at the bottom "pay and position," and nobody asks why the two indicators are so different. The closer to an indicator the person has **control** over, the more declaring motivates (skill, sport); declaring what is out of their hands is useless (IQ). Do not design an indicator independent of the assessment's purpose.

## 6. Feedback from the assessment system itself

A loop between improvement and indicator brings **correctability.** The assessment system must itself be assessed.

# Finding the "key wave"

In cognitive assessment, like an engineer finding the cause of a fault from a machine's output wave (sound, signal), you can define **one symbolic macro indicator** whose change shows the cause; for example, the nature of those recruited into an organisation over time (smarter or less smart?) or the direction of the elite's emigration. In a human system there are two ways: fit the assessment system to the human (make him the engine of improvement), or reduce him to a machine and demand by force.

# "-gar" versus "-mand" work

In "-gar" jobs (potter, carpenter) the output is tangible and assessment simple. In "-mand" jobs (employee, artist) the nature of work is not visible and indicators are gamed, with collusion and lobbying. This is one reason for flight from process jobs to entrepreneurship.

**Legitimising assessment** is a third category: a report made to confirm an opinion that yields no knowledge or improvement (abundant data is "mute" and can be bullied). In designing an assessment system this category must be set aside.

# Questionnaires, surveys and polls

For chaotic systems (parts behave alike but analysing parts does not reach the whole) questionnaires are used. Notes:

- **Sample ≠ whole:** a sample can tell about parts, not necessarily the whole; the sum of the parts' behaviour is not necessarily the whole's behaviour (a group of timid people can form an aggressive group). The main question: from knowing all parts can the **system of their composition** be discovered? If not, we only know the parts.
- **Analysis must connect to action:** does going from 70% to 71% solve the problem? Is this a key indicator?
- **Honest answers:** a self-report questionnaire works only in trust-based systems (and is no more accurate than a "random Excel" if the question is clear). In an interest-driven system, design on distrust (game theory; like splitting a gold dust where one divides and the other chooses).
- **Hiding the intent:** crossing questions (one in the respondent's favour, one against), the main question at the edge of a fictitious topic, and combining several questions. If the type and size of a person's error is predictable, a correction factor handles it.
- **Mental consistency:** with AHP and the matrix eigenvalues you can measure the respondent's consistency. A fully inconsistent person is predictable, hence as useful as a fully consistent one.
- **Recommendations:** 30 to 45 minutes and at most sixty questions; cognitive questions first to decide which parts are valid for this person; response speed as a technique; self-assessment differs from assessing others and from polling.
- Sometimes the indicator is derived after collecting data (platforms); but the rule is based on an output that keeps changing, so it brings confusion.

# Assessment in society: credit and social pyramids

An organisation ties pay and reward to indicators. Society builds a **credit pyramid** for the same job (ranking, titles).

- **Credit pyramid:** has outer incentive (loan, licence); on the same trend it becomes "mortal."
- **Social pyramid:** like football; the pyramid itself is authentic to its members and they pay more than the material value of the prize. Its indicator is endogenous.

Rule: connect the assessment system to social, endogenous pyramids (outer incentive rides on the inner pyramid and recognises it). Effects: those at the top defend it, and to dismantle an undesirable pyramid its own top people must do it (to criticise a doctorate, from someone who holds one). At the top of a pyramid an **exit mechanism** is needed (the winner of the year becomes a judge so space opens), otherwise those on top block those below and the system corrupts. Building a new pyramid is hard; better to strengthen pyramids people are still proud to belong to (like a pyramid of trust).

# Process-oriented and trust-based assessment

In the final part of that session, assessment is redefined on the basis of process and self-assessment. Its methodological core:

- **Process-oriented rather than output-oriented:** if the work was done right and the output is bad, the work was right; if the path was wrong and the result good, it was wrong. Only what is in the person's **control** is assessed. When assessment leans on uncontrollable variables (sales), the system only pleases the indicator. A process indicator (cutting accuracy of 0.1 mm) versus a result indicator.
- **Match the level of work to the person's ability to assess:** work above one's own power to assess misleads them.
- **Commitment:** everyone is assessed on what they claimed and committed to (not on an imposed result). If one fails a commitment without good reason, he either misjudged his ability or meant to deceive, and the foundation of trust weakens.
- **The first mission of any system is the growth of people**, and the function defined for it is second. A system in which people do not grow is defective.
- **Trust in design:** real trust shows where a person **spends**, not where he gains (a fraudster also promises profit). To check, look at the input (a good family) and appoint observers who watch **behaviour**, not macro performance (such as GDP). Since each person can trust only a limited number, society becomes **flat and distributed**: small supermarkets versus a big chain; less complexity, and local corruption does not become pervasive.
- **Self-assessment is best:** the ideal system is one where others assess a person by the same mechanism he assesses himself, so his satisfaction and the reference system's coincide. The hardest assessor of any phenomenon should be itself.

# Summary

- Assessment = measurement for improvement; cognitive and improving are different jobs.
- Translate indicators top-down; keep them few; don't make them herd-like; cross-measure so they are not gamed.
- Take assessment time from the delay of effect.
- Declared indicators steer and undeclared ones recognise; each has its place.
- For chaotic systems use questionnaires with care for honesty and for composing the results.
- The highest level: a system where others' assessment coincides with a person's self-assessment.

#assessment #indicator #system_design

Related: [[design/system-design-series/function-and-need|Function and need]], [[design/system-design-series/institution-building|Institutions and institution building]], [[design/system-design-series/index|System design sessions]].
