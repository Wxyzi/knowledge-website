---
slug: open-translation-memory-and-terms
titleZh: 翻译记忆与术语表分别帮什么忙
titleEn: What Translation Memories and Termbases Do
category: translation-tech
levelZh: 入门
levelEn: Beginner
readingTimeZh: 5 分钟
readingTimeEn: 5 min
tags: [翻译记忆, 术语管理, CAT]
date: 2026-12-03
author: Yiyan contributors
summaryZh: 区分句段复用与概念命名，练习检查相似译文中的关键差异。
summaryEn: Distinguish segment reuse from concept naming and check consequential differences in similar translations.
---
<!-- zh -->
# 翻译记忆与术语表分别帮什么忙

翻译记忆保存源文与译文的对应句段，帮助找到以前怎样译过相同或相似内容。术语表关注特定概念应采用什么名称，通常还需要领域、来源和用法说明。前者像有上下文的旧句子档案，后者像经过约定的命名清单。它们都可以辅助译者，但不会自动判断旧选择是否适合新任务。[OmegaT 官方手册](https://omegat.sourceforge.io/manual-standard/en/chapter.panes.html)分别介绍了相似匹配和术语显示。

## 相似的句子可能有相反的要求

设想一份虚构的校园设备借用说明。旧译文对应“设备必须在周五前归还”，新原文改成“设备不得在周五前归还”。两句大部分文字相同，要求却相反。工具给出的高相似度表示文字接近，不是译文正确的概率。插入旧译文后，仍需逐项检查否定、日期、数量、主体和条件。

再看“借用单”。本项目若确认使用“equipment loan form”，术语表可以保存这个名称、设备管理领域、确认来源和例句。其他项目中的金融贷款表格不一定适用同一表达。词形一致也不保证概念一致，不能把一个词的所有出现都替换为同一译法。

## 小型资源怎样才有用

初学者可以先用表格保存十个已核实的术语：源语、目标语、适用语境、例句、来源、状态和更新时间。状态可区分“待核实”和“已确认”。句段档案另外保存完整原句、译句及来源版本。工具能导入的字段和格式各不相同，应按对应文档处理，不要把这个教学表格误认成通用导入模板。

复用前还要检查材料是否有权进入共享资源。删除姓名并不总能消除内部内容的敏感性；课堂练习可以直接使用自编材料。只有经过复核的内容才应作为可靠参考，避免一个旧错误在新文件中反复传播。

## 练习与判断标准

有一条旧译文写“最多借用三天”，新原文写“至少借用三天”。应该先修改“最多”还是润色语序？参考答案是先修正数量条件，因为它改变规则；语序是否修改再由任务要求决定。请解释为什么相似度再高也不能跳过这一步。

常见误区是把翻译记忆当成机器翻译，或把术语表当作没有语境的双语词典。使用前先读[翻译任务说明](/articles/open-translation-brief?lang=zh)，明确哪些旧选择可以继承，哪些需要重新确认。
<!-- /zh -->
<!-- en -->
# What Translation Memories and Termbases Do

A translation memory stores paired source and target segments, helping translators find previous versions of identical or similar passages. A termbase records preferred names for particular concepts, ideally with domain, source, and usage information. Neither resource decides whether an earlier choice fits a new task. The [official OmegaT manual](https://omegat.sourceforge.io/manual-standard/en/chapter.panes.html) describes separate displays for fuzzy matches and glossary entries.

## Similar wording, opposite requirements

Imagine a fictional campus equipment policy. An earlier sentence says equipment must be returned before Friday; the revised source says it must not be returned before Friday. Most words remain the same, but the requirement reverses. A high similarity score concerns textual resemblance, not the probability that the old translation is correct. Check negation, dates, quantities, participants, and conditions after inserting a match.

Suppose the project approves “equipment loan form” for its borrowing document. Record the term with its equipment-management context, confirmation source, and an example. A financial loan application in another project may require different wording. Identical words do not always represent identical concepts.

## Start with a useful small resource

Create a teaching table containing ten checked terms, with source term, target term, context, example, source, status, and update date. Distinguish “unverified” from “confirmed.” Keep complete source and target sentences, plus source versions, in the segment archive. Import formats vary across tools; this teaching table is not a universal import template.

Check permission before adding material to shared resources. Removing names does not necessarily make internal content suitable for sharing. Invented classroom examples avoid that problem. Review entries before treating them as trusted references, because reuse can spread an old error.

## Check the consequential difference

An old translation says “for at most three days,” while the new source says “for at least three days.” What comes first: correcting the quantity condition or polishing word order? Correct the condition first because it changes the rule. Explain why a high match score cannot remove that obligation.

A translation memory is not machine translation, and a termbase is not a context-free dictionary. Consult the [translation brief](/articles/open-translation-brief?lang=en) before deciding which earlier choices still apply.
<!-- /en -->
