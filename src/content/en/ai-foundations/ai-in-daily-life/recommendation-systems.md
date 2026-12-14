---
title: How Recommendation Systems Decide
description: Collaborative filtering, content signals, and the feedback loop that makes a recommendation engine both useful and biased.
chapter: AI Around You
chapterOrder: 1
order: 2
difficulty: Beginner
tags: recommendation systems, ranking, feedback loops, personalization
updatedAt: 2026-12-14
---

A recommendation system answers one question at scale: **what is this person most likely to engage with next?**

The answer is usually assembled from three kinds of signal.

## The three signal families

- **Content signals** compare what an item is with what a person has enjoyed. A viewer who watches cooking videos may like another recipe channel.
- **Collaborative signals** compare people with other people. If similar viewers liked an item, it is a candidate for you.
- **Context signals** describe the moment: device, time of day, language, and recent behaviour.

Modern systems blend all three. Content signals work well for new items. Collaborative signals capture taste that is hard to describe. Context keeps the result relevant to right now.

## A simple scoring model

Real systems are large, but the shape is often a weighted score:

```python
score = (
    0.45 * taste_similarity(user, item)
    + 0.25 * collaborative_signal(user, item)
    + 0.20 * item_quality
    + 0.10 * freshness
)
```

The weights are a product decision, not a law of nature. Change them and the experience changes.

> [!NOTE]
> A recommendation is a hypothesis, not a fact about you. It is the system's best guess from limited signals.

## The feedback loop

Recommendations shape behaviour, and behaviour becomes training data for the next round of recommendations.

This can be helpful: the system gets better at matching taste. It can also be limiting: popular items get shown more, so they become even more popular, while quiet items never get a fair chance.

Common countermeasures:

1. Reserve a small share of impressions for exploration.
2. Add diversity constraints so one theme does not dominate.
3. Measure satisfaction, not only clicks.
4. Let people correct the system (“show me less of this”).

## Evaluating a recommender

Clicks are easy to count and easy to over-optimise. A clickbait title can win on clicks while making the product worse.

Better evaluation combines:

- **Engagement**: clicks, watch time, completion.
- **Quality**: saves, follows, repeat use.
- **Trust**: hides, reports, undo actions.
- **Long-term health**: does the user come back next week?

> [!WARNING]
> Optimising a single short-term metric is the classic recommender failure. The system will faithfully give you more of whatever you measure, including the bad parts.

## The takeaway

Recommendation systems are pattern-matching plus product policy. Understand the signals, the weights, and the feedback loop, and you can reason about why a feed looks the way it does.
