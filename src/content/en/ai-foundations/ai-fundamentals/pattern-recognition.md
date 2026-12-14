---
title: How Machines Learn Patterns
description: See how training examples become a prediction, what a loss function does, and why overfitting is the classic beginner trap.
chapter: How Learning Works
chapterOrder: 2
order: 1
difficulty: Beginner
tags: training, pattern recognition, overfitting
updatedAt: 2026-11-04
---

A machine learning model starts with random guesses. Training is the process of nudging those guesses until they match reality more often.

## The training loop

Every supervised learning system repeats the same five steps:

1. **Take an example.** An image, a sentence, a row of numbers.
2. **Make a prediction.** The model's current best guess.
3. **Measure the error.** A loss function compares the guess with the correct label.
4. **Adjust the parameters.** The model changes slightly to reduce that error.
5. **Repeat.** Millions of times, across many examples.

The adjustment step is usually gradient descent. In plain language: the model asks which direction makes the error smaller, then takes a small step that way.

## Why the data matters

If your examples are biased, the learned pattern is biased. If your labels are noisy, the model learns the noise. If your data is outdated, the model confidently describes a world that no longer exists.

> A model is only as trustworthy as the examples used to shape it.

## Overfitting, explained simply

Imagine memorising the answers to last year's exam instead of learning the subject. You score perfectly on that paper and fail a new one.

That is overfitting. The model has learned the training examples too specifically, including their accidents, instead of the general pattern.

Signs to watch for:

- Training accuracy keeps improving while validation accuracy stalls or falls.
- Predictions are excellent on familiar data and poor on anything new.
- Small input changes cause large, unstable output changes.

## Underfitting, the opposite trap

An underfitting model is too simple to capture the real pattern. It performs poorly on both training and validation data. The fix is usually a richer model, better features, or longer training.

## The practical takeaway

Always split your data. Train on one part, tune on another, and report results on a part the model has never seen. A score without a held-out test set is a story, not evidence.
