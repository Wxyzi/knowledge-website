---
slug: open-tokens-and-context
titleZh: 模型看到的 token，与我们看到的词有什么不同？
titleEn: How Are Model Tokens Different from the Words We Read?
category: ai
levelZh: 入门
levelEn: Beginner
readingTimeZh: 5 分钟
readingTimeEn: 4 min
tags: [token, 上下文窗口, 分词, context window]
date: 2026-12-03
author: Yiyan contributors
summaryZh: 理解文本如何变成模型输入，区分 token、词和语素，并用虚构容量练习检查上下文是否装得下。
summaryEn: Understand text as model input, distinguish tokens from words and morphemes, and check context capacity with a fictional budget.
---
<!-- zh -->
# 模型看到的 token，与我们看到的词有什么不同？

语言模型通常不会把屏幕上的整段文字直接当成一个单位处理。分词器先按既定规则把文本转换成 token 序列，再对应到数字编号。token 可以是一个词、词的一部分，或其他文本片段；边界取决于具体分词器，不能直接把字数或词数当成 token 数。[Hugging Face 的官方分词说明](https://huggingface.co/docs/transformers/en/tokenizer_summary)介绍了常见的子词分词方法。

## 切分服务于模型，不等于语言学分析

设想一个纯教学用的虚构分词器把 rereading 切成 re、read、ing。另一个分词器可能采用不同切法，甚至把整串视为一个 token。这个例子只是展示可能性，并不是任何真实模型的实测结果。即使某次切分碰巧像词缀分析，也不能据此认为 token 就是[语素](/articles/open-words-and-morphemes?lang=zh)：语素承担稳定意义或语法功能，token 边界主要来自该分词系统的规则与词表。

## 上下文窗口是一笔容量预算

上下文窗口指模型一次处理所能容纳的上下文范围，通常以 token 计量。对常见的自回归文本生成，输入与生成内容共同受模型的容量约束，具体产品还可能有单独的输出限制。系统说明、对话记录、资料和其他格式标记也可能占空间，因此只数当前问题不够。

材料过长时，某些处理流程会截断输入。截断不是摘要：被去掉的内容未必保留在其他地方。官方文档对[填充与截断](https://huggingface.co/docs/transformers/main/en/pad_truncation)作了区分。实际使用应查对应模型与工具的设置，不能把一个演示数字当成所有模型的规格。

## 练习一笔虚构预算

假设某教学模型总容量为一千 token，指令占一百，资料占七百，计划回答占三百；暂时忽略其他开销。能全部容纳吗？如果资料末尾有“以下例子全部是虚构的”，删掉末尾会有什么风险？

自查：总共一千一百，超出一百。可以减少不必要材料、缩短回答计划，或选择容量合适的处理方案，但应核对关键条件是否保留。删除末尾声明可能让后续回答把教学例子误当成真实记录。即使文字全部放得下，也不保证模型一定正确使用每条证据；重要结论仍要回查材料。保留一份[证据笔记](/articles/sample-evidence-note?lang=zh)，比只依赖聊天记忆更容易追踪来源。
<!-- /zh -->
<!-- en -->
# How Are Model Tokens Different from the Words We Read?

A language model usually receives a sequence of token identifiers rather than a whole paragraph as one unit. A tokenizer converts text into pieces and maps them to identifiers. A token may represent a word, part of a word, or another text fragment. Boundaries depend on the tokenizer, so character counts and word counts are not interchangeable with token counts. Hugging Face's official [tokenization guide](https://huggingface.co/docs/transformers/en/tokenizer_summary) introduces common subword methods.

## Token boundaries are not linguistic proof

Imagine a fictional teaching tokenizer splitting *rereading* into *re*, *read*, and *ing*. Another might split it differently or retain the entire string. This is an illustration, not a measured output from an actual model. Even a split resembling word structure does not establish that tokens are [morphemes](/articles/open-words-and-morphemes?lang=en). Morphemes contribute systematic meaning or grammatical function; token boundaries depend on a tokenizer's rules and vocabulary.

## Treat context as a capacity budget

A context window limits the context a model can process at once, commonly measured in tokens. For typical autoregressive text generation, input and generated content share the model's capacity constraint; products may also impose separate output limits. Instructions, conversation history, source material, and formatting markers can consume space.

Some processing pipelines truncate oversized input. Truncation is not summarization: removed information is not necessarily preserved elsewhere. The official guide to [padding and truncation](https://huggingface.co/docs/transformers/main/en/pad_truncation) explains these operations. Check the actual model and tool settings rather than assuming one limit applies everywhere.

## Try a fictional budget

A teaching model allows 1,000 tokens in total. Instructions require 100, documents require 700, and the planned answer requires 300. Ignore other overhead for this exercise. Does everything fit? What if truncation removes a final sentence stating that all examples are fictional?

**Self-check:** the total is 1,100, exceeding capacity by 100. Reduce unnecessary material, shorten the planned answer, or use a suitable capacity while checking that essential qualifications remain. Losing the fictional-status note could mislead the answer. Fitting all text still does not guarantee accurate use of every detail. Keep a [traceable evidence note](/articles/sample-evidence-note?lang=en) for important conclusions.
<!-- /en -->
