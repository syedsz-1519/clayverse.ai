---
title: When AI Gets It Wrong
description: Four failure modes behind most bad predictions, and a practical checklist for catching them before users do.
chapter: Limits and Trust
chapterOrder: 2
order: 1
difficulty: Beginner
tags: failure modes, bias, hallucination, data drift, trust
updatedAt: 2026-12-14
---

A model can be impressive on average and still fail badly on the case that matters. Most failures fall into a small set of patterns.

## Four failure modes

| Failure | What it looks like | Typical fix |
| --- | --- | --- |
| Distribution shift | New inputs no longer resemble training data | Monitor inputs, retrain, add fallbacks |
| Label noise | The model learns mistakes in the answers it was taught | Audit labels, clean data, use agreement checks |
| Spurious correlation | The model latches onto a shortcut | Better features, counterfactual tests, held-out groups |
| Hallucination | Fluent output with no factual basis | Grounding, citations, validation, narrower tasks |

The names sound technical. The ideas are ordinary: the world changed, the answers were wrong, the model found a shortcut, or the model guessed.

## Spurious correlation is the sneaky one

Imagine a model that detects skin cancer. In the training data, photos from one hospital happen to include a small ruler. The model learns “ruler means high risk” because that shortcut predicts the label in the dataset.

It will look accurate in testing and fail in a new clinic.

The defence is to test on groups and conditions that were not part of the original pattern, and to ask what shortcut a lazy model could exploit.

> [!WARNING]
> High accuracy on a random split does not prove the model learned the right thing. It may have learned the easiest thing.

## Confidence is not calibration

A model's confidence score is not a guarantee. Some models are overconfident; others are underconfident. Calibration is the property that, among all cases where the model says “80%”, roughly 80% are correct.

For high-stakes use, measure calibration on real data instead of trusting the raw score.

## The human review layer

Not every decision needs a human, but some do:

1. The cost of an error is high or irreversible.
2. The input is far outside the training distribution.
3. The model cannot explain enough for an audit.
4. The decision affects someone's rights, health, or livelihood.

In those cases, a human should review, override, or escalate. The model becomes an assistant, not the final authority.

## A practical checklist

- What is the worst realistic error?
- Which groups or conditions are underrepresented?
- What happens when the input is blank, weird, or adversarial?
- Can a user appeal or correct the result?
- How will we know the model is drifting?

## The takeaway

Trust comes from measurement and boundaries, not from a good demo. The best AI products are honest about uncertainty and designed to fail safely.
