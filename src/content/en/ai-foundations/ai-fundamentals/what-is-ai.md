---
title: What is Artificial Intelligence?
description: A plain-language introduction to AI, machine learning, and why pattern recognition matters more than robots.
chapter: AI Basics
chapterOrder: 1
order: 1
difficulty: Beginner
tags: ai basics, foundations, machine learning
updatedAt: 2026-11-02
---

Artificial intelligence is the ability of a computer system to perform tasks that normally require human judgement. That includes recognising a face, recommending a video, translating a sentence, or predicting tomorrow's demand for a product.

The important part is not the word *intelligence*. The important part is **how** the system gets there.

## Rules versus examples

Traditional software follows rules that a programmer writes:

```python
def is_adult(age):
    return age >= 18
```

The rule is explicit. You can read it, test it, and explain exactly why it returned `True` or `False`.

Machine learning flips the direction. Instead of writing the rule, you show the computer many examples and let it infer a pattern.

```python
# We do not write the rule.
# We train a model on labelled examples and it learns the boundary.
model.fit(examples, labels)
prediction = model.predict(new_example)
```

This is why AI is better described as **pattern matching at scale** than as a thinking creature. The model is a very flexible function that has been shaped by data.

## What AI is not

AI is not a database of perfect answers. It does not know what it has never seen. It can be confidently wrong, and it inherits the gaps and biases of its training data.

Three practical consequences follow:

- **Check the source.** A fluent answer is not automatically a correct answer.
- **Give context.** A model with useful context usually beats a model with a vague question.
- **Keep a human in the loop.** High-stakes decisions still need review.

## The family tree

The terms are nested, not interchangeable:

1. **Artificial intelligence** is the broad goal of useful machine behaviour.
2. **Machine learning** is one way to reach that goal: learn from data instead of hand-coding rules.
3. **Deep learning** is machine learning with many-layered neural networks.
4. **Generative AI** is deep learning that produces new text, images, audio, or code.

> A useful habit: whenever you hear "AI", ask which of these four layers the speaker actually means.

## Where to go next

If you understand that a model learns a pattern from examples, you are ready for the next chapter: how that learning actually happens, and why data quality decides the result.
