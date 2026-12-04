---
slug: open-grounded-ai-answers
titleZh: 怎样检查 AI 回答有没有材料依据
titleEn: Checking Whether an AI Answer Is Grounded
category: ai
levelZh: 入门
levelEn: Beginner
readingTimeZh: 5 分钟
readingTimeEn: 5 min
tags: [检索增强生成, 证据支持, AI]
date: 2026-12-03
author: Yiyan contributors
summaryZh: 用虚构的图书馆规则，区分找到材料、回答有据和材料本身可靠三个问题。
summaryEn: Fictional library rules separate finding material, supporting an answer, and trusting the material itself.
---
<!-- zh -->
# 怎样检查 AI 回答有没有材料依据

一段回答写得自然，又附上链接，并不表示每个主张都有依据。这里把“有材料依据”理解为：回答中的具体说法能够由指定材料支持。检索增强生成把检索到的外部材料与生成过程结合，Lewis 等人的[原始论文](https://arxiv.org/abs/2005.11401)展示了这种研究思路。但检索到相关材料，不等于答案已经正确。

## 把三个问题分开

设想一个完全虚构的课堂任务。提供的规则写着：“普通图书借期十四天，可续借一次；参考书不外借。”问题是“参考书能借回家两周吗？”若回答“可以，普通借期是十四天”，它找到了一条相关数字，却忽略了书籍类别。正确判断应根据参考书条款回答不能外借，并指出适用的原句。

第一问是有没有找到需要的材料；第二问是回答是否由材料支持；第三问是材料是否适用于当前问题。即使忠实引用旧版规则，也可能无法回答今天的借阅安排。应保留来源、日期、版本和适用对象，而不只保存一个链接。

## 逐条检查，不给整段印象分

把回答拆成可以核对的小主张，例如借期、续借次数、适用书类。每条标为“材料支持”“与材料冲突”或“材料未说明”，并记录对应位置。没有找到依据不必然说明现实中为假，但说明不能把它当作这份材料支持的结论。链接能打开也只完成了第一步，还要读它究竟说了什么。

NIST 的[生成式 AI 风险说明](https://nvlpubs.nist.gov/nistpubs/ai/NIST.AI.600-1.pdf)讨论了系统可能自信地生成错误内容的现象。因此，不能把语气坚定当作证据，也不能把“请勿编造”的提示当成可靠性保证。

## 练习：材料没有回答怎么办

继续问“逾期每天罚多少钱”，而给定规则没有提罚款。参考回答应是“这份材料没有说明罚款金额，需要查阅相应规则”，而不是猜一个常见数额。请分别找出前面错误答案中的受支持信息和误用范围，理解局部正确为什么仍可能导致整体误导。

常见误区是只要有引用就打勾，或者把没有答案视为必须消除的失败。恰当说明不足有时正是合格表现。这是纸面教学练习，不要求连接模型、配置凭据或上传材料。下一步可用[AI 输出评估](/articles/open-ai-output-evaluation?lang=zh)把检查规则用于一组答案。
<!-- /zh -->
<!-- en -->
# Checking Whether an AI Answer Is Grounded

Fluent writing and attached links do not establish support for every claim. Here, grounding means that a specific statement is supported by designated material. Retrieval-augmented generation combines external retrieved material with generation, as explored in [Lewis and colleagues' original paper](https://arxiv.org/abs/2005.11401). Retrieving something relevant does not guarantee a correct answer.

## Separate three questions

Consider a fictional classroom task. The supplied library rules allow ordinary books to be borrowed for fourteen days and renewed once, while reference books cannot leave the library. A question asks whether a reference book can be taken home for two weeks. “Yes, the ordinary loan period is fourteen days” retrieves a relevant number but ignores the book category. A supported answer applies the reference-book rule and identifies that passage.

Ask three questions: Was the necessary material found? Does it support the answer? Is the material applicable to the present question? Faithfully quoting an outdated rule may still fail to answer today's borrowing question. Preserve source, date, version, and scope, not just a link.

## Check individual claims

Split an answer into checkable statements about duration, renewals, and book categories. Mark each as supported, contradicted, or not addressed, recording the relevant location. Missing support does not necessarily mean a statement is false in the world; it means this material does not establish it. Opening a link is only the beginning of checking what it says.

The [NIST generative AI risk profile](https://nvlpubs.nist.gov/nistpubs/ai/NIST.AI.600-1.pdf) discusses confidently generated erroneous content. A confident tone is not evidence, and an instruction to avoid fabrication is not a reliability guarantee.

## What if the material does not answer?

Ask about the daily overdue fine when the supplied rules say nothing about fines. A suitable answer states that the amount is unavailable in this material and requires another source. It should not guess a familiar amount. Identify the locally supported detail and the scope error in the earlier incorrect answer.

Do not automatically approve citations or treat every unanswered question as failure. This paper exercise needs no model connection, credentials, or uploads. Continue with [AI output evaluation](/articles/open-ai-output-evaluation?lang=en) to apply the rules across multiple answers.
<!-- /en -->
