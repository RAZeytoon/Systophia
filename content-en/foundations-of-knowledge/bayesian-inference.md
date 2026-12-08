---
date: 2026-10-09
title: "Bayesian inference"
description: "A framework for updating the probability of a hypothesis in the light of new evidence, and its limits."
translation: مبانی-شناخت/استنتاج-بیزی
lang: en
tags:
  - philosophy
---

## Central idea

Bayesian inference is a framework for updating the probability of a hypothesis in the light of new evidence. It shows that assessing a claim depends not only on the new data but also on the prior probability and on how the data relate to the hypothesis.

## 1. Bayes' theorem

$P(H\mid E)=\frac{P(E\mid H)P(H)}{P(E)}$

- $H$: the hypothesis;
- $E$: the observed evidence;
- $P(H)$: the prior probability;
- $P(E\mid H)$: the probability of the evidence if the hypothesis is true;
- $P(H\mid E)$: the posterior probability after seeing the evidence.

The formula states a mathematical relation; choosing priors, the evidence model and the likelihood requires analytical judgement.

## 2. Why the base rate matters

Suppose a test performs fairly well but the condition it detects is very rare. Even a positive result may not make it highly probable that the person has the condition, because the starting probability was low. Reading a test result without the base rate can mislead.

In real problems sensitivity, specificity, prevalence and the tested population must be stated correctly. Hypothetical numbers should not be read as the real performance of any test.

## 3. Updating

New evidence can raise or lower a hypothesis. If it fits the hypothesis much better than the rivals, the posterior may rise; if it is also likely under the rivals, it discriminates little. So the question is not only "is this consistent with the hypothesis?" but "is it more expected under it than under its rivals?"

## 4. Limits and model choice

- priors may be disputed;
- the model may be incomplete or wrong;
- data may be biased or dependent;
- rival options may be missing from the model;
- a numerical output may suggest precision the data do not support.

Sensitivity analysis shows how much the result changes under reasonable changes of priors or assumptions.

## 5. Induction and scientific method

Bayesian inference is one formal framework for updating belief and is related to [[foundations-of-knowledge/the-problem-of-induction|The problem of induction]]. Not all philosophers of science regard the problem of induction as solved, and using the formula does not guarantee the model or its assumptions. In research, Bayesian methods compare hypotheses, estimate parameters, design experiments and pool evidence, but model choice and interpretation still need argument and background knowledge.

## 6. Practical questions

1. What exactly is the hypothesis?
2. On what basis was the prior set?
3. How likely is the evidence under it and under rivals?
4. What role does the base rate play?
5. How sensitive is the result to the assumptions?
6. Is uncertainty reported clearly?

## Suggested reading

- E. T. Jaynes, *Probability Theory: The Logic of Science*.
- Sharon Bertsch McGrayne, *The Theory That Would Not Die*.
