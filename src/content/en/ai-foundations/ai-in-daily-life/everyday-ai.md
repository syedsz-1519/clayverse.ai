---
title: AI You Already Use
description: Maps, spam filters, photo search, and autocomplete are all AI in plain sight. Learn to spot the prediction underneath the feature.
chapter: AI Around You
chapterOrder: 1
order: 1
difficulty: Beginner
tags: everyday ai, examples, prediction, ranking
updatedAt: 2026-12-14
---

Artificial intelligence rarely announces itself. It is usually a small prediction tucked inside a familiar feature: an estimated arrival time, a suggested reply, a search result order.

Once you can name the prediction, the feature stops feeling mysterious.

## Five everyday examples

| Feature | What the system predicts |
| --- | --- |
| Map ETA | How long your route will take right now |
| Spam filter | Whether a message is unwanted |
| Photo search | Which images match “beach” or “receipt” |
| Keyboard autocomplete | The next word you are likely to type |
| Music recommendations | Which song you will keep playing |

None of these requires a robot. Each is a pattern learned from data and applied to a new case.

## Automation is not automatically AI

A traffic light on a timer is automated, but it is not learning. A payroll rule that deducts tax is automated, but it is not learning either.

The useful distinction is **how the behaviour is produced**:

- **Rules** are written by people and stay fixed until someone edits them.
- **Learned models** are shaped by examples and update when the data or training changes.

Both are valuable. Rules are predictable and auditable. Models handle messy inputs that are hard to describe with a fixed rule, such as deciding whether a photo contains a dog.

> [!NOTE]
> Many products combine the two. A bank might use a learned model to flag a suspicious transaction, then a written rule to decide who reviews the alert.

## The prediction is often a ranking

Recommendations and search results are not usually one prediction. They are a list, ordered by score. The model estimates relevance, then the product adds constraints such as freshness, diversity, or safety filters.

That is why two platforms with similar models can feel completely different: the ranking and policy around the model matter as much as the model itself.

## Where your data enters

Every one of these features needs examples. Maps learn from trips, spam filters learn from labelled messages, and keyboards learn from typing patterns.

This creates a trade-off. More data can improve the prediction, but it also raises privacy questions. Good products collect only what they need, explain what they collect, and give people a way to opt out where possible.

## A small habit

Next time a feature feels clever, ask three questions:

1. What is it predicting?
2. What examples did it learn from?
3. What happens when the prediction is wrong?

Those three questions turn a magic trick into an engineering system you can reason about.
