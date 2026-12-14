---
title: How Large Language Models Work
description: Tokens, probabilities, context windows, and why an LLM can sound certain while being wrong.
chapter: Language Models
chapterOrder: 1
order: 1
difficulty: Intermediate
tags: llm, tokens, generative ai, transformers
updatedAt: 2026-11-10
---

A large language model is a next-token predictor. Given a sequence of tokens, it estimates a probability for every possible next token, samples one, appends it, and repeats.

That is the whole loop. Everything impressive emerges from doing it very well, at very large scale.

## Tokens are not words

Models read **tokens**, which are chunks of text. A short common word may be one token; a rare word or a piece of code may be several.

```text
"unbelievable" -> ["un", "believ", "able"]
```

This is why models can struggle with character-level tasks such as counting letters, and why pricing is usually quoted per token rather than per word.

## Attention and context

Transformer models use **attention** to weigh which earlier tokens matter for the current prediction. The **context window** is the maximum amount of text the model can consider at once.

When a conversation grows beyond the window, older messages must be trimmed or summarised. Important details can fall out of view, which is a practical engineering problem, not a mysterious one.

## Why confidence is not correctness

The model produces fluent text because fluency is what its training rewarded. It does not automatically verify facts. A plausible sentence is simply a high-probability sequence of tokens.

Three habits reduce the risk:

- Ask for sources and check them.
- Ground answers in retrieved documents (RAG).
- Use structured output plus validation when another system will consume the result.

## Temperature and sampling

Temperature controls randomness. Low temperature makes output more predictable; high temperature makes it more varied and more prone to drift. For extraction and classification, prefer low temperature and strict schemas.

## The mental model to keep

**Prompt in → probability distribution over next tokens → sample → append → repeat.**

Once you hold that model, most LLM behaviour stops looking magical and starts looking like a system you can design around.
