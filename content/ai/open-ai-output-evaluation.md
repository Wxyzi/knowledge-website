---
slug: open-ai-output-evaluation
titleZh: 用一小组题目评估 AI 输出
titleEn: Evaluate AI Outputs with a Small Test Set
category: ai
levelZh: 入门
levelEn: Beginner
readingTimeZh: 5 分钟
readingTimeEn: 5 min
tags: [评估集, 评分规则, AI evaluation]
date: 2026-12-03
author: Yiyan contributors
summaryZh: 从十道虚构的图书馆问题开始，学习预先定标准、保留失败和解释小样本分数。
summaryEn: Ten fictional library questions introduce predefined criteria, preserved failures, and cautious interpretation of small-sample scores.
---
<!-- zh -->
# 用一小组题目评估 AI 输出

看到一个漂亮答案，最多说明这一次输出有可取之处，不能代表系统在所有任务中的表现。评估集是一组按目的挑选的任务与材料，用来比较输出是否达到要求。评分规则说明什么算合格。HELM 的[原始研究](https://arxiv.org/abs/2211.09110)强调同时考察多个方面，而不是只用一个准确率概括模型。

## 先决定什么值得检查

设想一组自编的图书馆问答练习，共十题：四题可直接找到答案，三题需要区分普通图书和参考书，两题材料缺少答案，一题包含容易混淆的旧规则。题目、规则和答案都为教学设计。这样做不是制造一个通用排行榜，而是让一种具体用途的重要情况出现在检查中。

查看输出前，先写每题的必要事实、禁止添加的信息和可接受的“不知道”。例如，询问材料未说明的罚款时，明确承认信息不足可以合格。再分别检查事实是否正确、引用是否支持说法、指令是否遵守、表达是否清楚。不要让优美语言抵消关键事实错误。

## 记录分数背后的分母

假设十题中八题通过事实检查，应报告“这十道教学题中八题通过，比例为百分之八十”，并列出两道失败题。它不表示日常使用有百分之八十可靠，也不表示每个答案的置信度。十题变化一题就会改变十个百分点，样本很小时尤其需要看具体错误。

比较两个输出方案时，使用相同题目、材料和评分规则，并记录版本、日期及生成设置。若有随机变化，可在条件一致时重复生成，报告波动；不能只保留最好一次。调试中反复看到的题目可能已被针对性优化，后续检查应补充没有用于调试的新题。

## 练习：两个方案谁更合适

方案甲十题答对九题，却对缺失信息编造金额；方案乙答对八题，另外两题在材料已有答案时仍误称证据不足。能否只凭九比八宣布甲适合所有场景？参考答案：不能。两个方案都有问题，要检查错题类型、任务代价和事先约定的验收标准；在需要准确规则的场景，编造金额可能构成关键失败。

常见误区是让模型给自己的答案打分就直接采信，或一边看结果一边修改规则。人工判断也会有分歧，可以让两人先独立评几题，再讨论边界。这个练习无需调用任何模型服务，用自编候选答案也能完成。配合[材料依据检查](/articles/open-grounded-ai-answers?lang=zh)，把每次判断留下可回查的理由。
<!-- /zh -->
<!-- en -->
# Evaluate AI Outputs with a Small Test Set

One attractive answer demonstrates something about one output, not performance across all tasks. An evaluation set contains tasks and materials chosen for a purpose. A scoring rubric defines acceptable performance. The [original HELM study](https://arxiv.org/abs/2211.09110) emphasizes multiple evaluation dimensions rather than summarizing a model with accuracy alone.

## Decide what matters first

Imagine ten invented library questions: four directly answerable, three requiring a distinction between ordinary and reference books, two without answers in the supplied material, and one involving a confusing older rule. All materials are designed for teaching. The set covers important situations for a particular use, rather than creating a universal leaderboard.

Before viewing outputs, specify required facts, unsupported additions to avoid, and acceptable acknowledgments of missing information. For an unspecified fine, admitting the gap may be correct. Check factual correctness, citation support, instruction following, and clarity separately. Elegant language should not cancel a consequential factual error.

## Preserve the denominator

If eight answers pass the factual check, report eight of these ten teaching questions, or eighty percent, and retain the failures. This does not establish eighty-percent reliability in everyday use or a confidence level for each answer. One result changes the rate by ten percentage points, making inspection of individual errors especially important.

Compare approaches using identical tasks, materials, and criteria. Record version, date, and generation settings. If outputs vary, repeat under consistent conditions and report variation instead of retaining only the best attempt. Questions repeatedly used during tuning can become optimization targets; subsequent checks need fresh questions.

## Which approach is suitable?

Approach A answers nine questions correctly but invents a missing fine. Approach B answers eight correctly but mistakenly claims insufficient evidence on two answerable questions. Does nine versus eight establish that A suits every setting? No. Both have problems. Examine error types, consequences, and predefined acceptance criteria. Inventing an amount may be a critical failure when communicating rules.

Do not automatically accept a model's self-score or revise criteria after seeing results. Human judgments can differ too: independently score a few examples before discussing boundaries. This exercise can use invented candidate answers without any model service. Apply [grounding checks](/articles/open-grounded-ai-answers?lang=en) and preserve reasons for each decision.
<!-- /en -->
