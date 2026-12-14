---
title: Training vs Inference
description: The two lives of every model: the expensive learning phase and the fast, repeatable answering phase.
chapter: Training and Inference
chapterOrder: 4
order: 1
difficulty: Beginner
tags: training, inference, deployment, ml lifecycle
updatedAt: 2026-12-14
---

A model has two distinct jobs. During **training**, it learns from examples. During **inference**, it uses what it learned to answer a new case.

Keeping these phases separate explains most of the cost, latency, and reliability questions you will meet in real projects.

## The same model, two very different workloads

| Question | Training | Inference |
| --- | --- | --- |
| What happens? | Parameters are adjusted | Parameters are frozen |
| How often? | Occasionally, over hours or weeks | Constantly, per request |
| What matters most? | Data quality and convergence | Latency, cost, and stability |
| What can go wrong? | Overfitting, bad labels | Drift, unexpected inputs |

Training is allowed to be slow. Inference usually is not.

## What training actually produces

Training ends with a set of learned parameters plus a lot of supporting material: preprocessing rules, tokenizer files, feature definitions, and evaluation results. Those artefacts are the model as far as production is concerned.

If the preprocessing changes but the weights do not, predictions can break. That is why a model file alone is not a deployable system.

```python
# Training: learn parameters from examples
model.fit(train_features, train_labels)

# Inference: reuse those parameters without changing them
prediction = model.predict(new_features)
```

## Why inference feels cheap but is not free

A single prediction may look instant, yet at scale every request consumes memory and compute. Teams manage it with batching, caching, smaller models, and strict timeouts.

Three practical levers:

- **Batch requests** when the user is not waiting for each one individually.
- **Cache** repeated questions or embeddings instead of recomputing them.
- **Route** easy cases to a small model and hard cases to a larger one.

> [!TIP]
> Measure training and inference separately. A cheap model to train can still be expensive to serve, and an expensive training run can pay for itself if inference is fast and accurate.

## When to retrain

A model is a snapshot of the data it saw. The world moves on. Retraining is worth considering when:

1. Inputs drift, such as new product names or seasonal language.
2. Accuracy on a fresh validation set drops.
3. The business definition of a correct answer changes.

Do not retrain on a schedule just because a calendar says so. Retrain because evidence says the current model is stale.

## The mental model

Training is an investment. Inference is a recurring bill. Good systems optimise both, but they never confuse one with the other.
