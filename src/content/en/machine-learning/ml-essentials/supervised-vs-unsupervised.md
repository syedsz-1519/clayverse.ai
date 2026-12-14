---
title: Supervised vs Unsupervised Learning
description: Labelled examples, hidden structure, and the third option everyone forgets: reinforcement learning.
chapter: Learning from Data
chapterOrder: 1
order: 1
difficulty: Beginner
tags: supervised learning, unsupervised learning, clustering
updatedAt: 2026-11-08
---

Machine learning is often introduced as two boxes. In practice, the boxes describe how much guidance the model receives.

## Supervised learning

You provide examples with answers attached.

- Email plus **spam / not spam**
- House details plus **sale price**
- X-ray plus **radiologist label**

The model learns a mapping from input to label. Common tasks are classification (choose a category) and regression (predict a number).

Supervised learning is powerful, but labels are expensive. Someone has to create them carefully, and their mistakes become the model's mistakes.

## Unsupervised learning

You provide examples without answers. The model looks for structure.

- Group customers by behaviour (**clustering**)
- Reduce a hundred columns to a few meaningful ones (**dimensionality reduction**)
- Find unusual records that do not fit the pattern (**anomaly detection**)

There is no single correct answer to compare against, so evaluation is harder and more subjective. Unsupervised work is often exploratory: it suggests hypotheses rather than proving them.

## Semi-supervised and self-supervised

Most modern language models are trained with **self-supervision**: hide part of the input and ask the model to predict it. The data provides its own labels, which is why this approach scales to enormous corpora.

## Reinforcement learning

An agent takes actions and receives rewards. It learns a policy that maximises long-term reward.

This is the right frame for games, robotics, and sequential decision-making. It is a poor fit for a one-shot classification task with a fixed dataset.

## Choosing the frame

Ask two questions:

1. Do I have reliable labels for the outcome I care about?
2. Is the decision one-shot, or does it unfold over time?

Your answers usually point to the right family of methods before any model choice matters.
