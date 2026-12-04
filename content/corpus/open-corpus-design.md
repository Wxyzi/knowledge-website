---
slug: open-corpus-design
titleZh: 先定范围再收文本：小型语料库设计
titleEn: Design a Small Corpus Before Collecting Texts
category: corpus
levelZh: 入门
levelEn: Beginner
readingTimeZh: 6 分钟
readingTimeEn: 6 min
tags: [语料库, 抽样, corpus design, sampling]
date: 2026-12-03
author: Yiyan contributors
summaryZh: 用校园通知的虚构任务，学习限定总体、选择材料、记录元数据和识别覆盖缺口。
summaryEn: A fictional campus-notice project introduces a target population, selection rules, metadata, and coverage gaps.
---
<!-- zh -->
# 先定范围再收文本：小型语料库设计

把一批文本放进文件夹，还不足以解释它们代表谁。语料库首先是一套材料选择方案。TEI 的语料规范把明确的设计条件视为语料集合的重要特征，也提供记录文本情境的方法。初学时不必先学 XML；先回答“我要描述哪类语言使用”更有帮助。[TEI 语料规范](https://tei-c.org/release/doc/tei-p5-doc/en/html/CC.html)

## 从一个可执行的范围开始

假设我们想描述某大学一个学期的中英文校园通知。这是自编教学任务，没有实际采集数据。先把目标总体写成“该校官网在指定学期发布的面向学生的通知”，再列出允许访问的栏目、日期范围和纳入条件。宣传新闻、重复转载和仅有图片而无法可靠转写的通知如何处理，都应事先规定。

若研究的是官网可见通知，结论就应限于这个范围。不能因为文件很多，就把它称为“大学行政语言的代表性语料库”。邮件通知与线下海报未被覆盖；网页上没有英文版本也不等于学校从不使用英文。

## 一张清单比一个大文件更有用

给每篇文本一个稳定编号，记录网址、发布日期、采集日期、语言、栏目、全文或节选、版本与使用许可。这里的元数据描述文本的来源和条件，不是正文的另一份副本。正文清理时保留原文与处理记录，例如说明导航菜单已删除、正文标题仍保留。公开可见不自动意味着可以任意再发布全文。

若中英文材料做比较，应检查它们是否针对同类事务、相近日期和相似受众。不要为了让两边字数相等，随意删掉内容；先说明比较的是独立通知还是互为译文的文本，再决定抽样单位。后续可用[语境索引阅读](/articles/open-concordance-reading?lang=zh)核查具体用法。

### 五分钟设计练习

现有 12 篇教学通知、8 篇活动通知、20 篇招生新闻。研究问题是“学生事务通知如何表达截止时间”。写出纳入规则，并给清单增加两个必要字段。

**自查标准：**可以纳入前两类、排除招生新闻，但应解释它们与研究范围的关系；若招生新闻也属于预定范围，则不能事后因结果不方便而排除。字段至少可选“事务类型”和“发布日期”。“只收有 deadline 的通知”会排除不用该词表达期限的文本，不适合估计期限表达在全部通知中的分布。

## 如何判断设计是否够用

试读几篇后，检查规则能否处理边界案例，再固定版本并继续收集。小语料库适合探索具体情境和形成问题；它的价值来自范围清楚、来源可查，而非体量承诺。完整清单可以揭示覆盖缺口，却不能自动消除抽样偏差。需要可追溯记录时，可接着读[证据笔记](/articles/sample-evidence-note?lang=zh)。
<!-- /zh -->
<!-- en -->
# Design a Small Corpus Before Collecting Texts

A folder of texts does not explain whom those texts represent. Corpus design begins with selection decisions. The TEI Guidelines emphasize explicit design criteria and contextual documentation. You can apply these principles with a spreadsheet before learning XML. [TEI Guidelines on language corpora](https://tei-c.org/release/doc/tei-p5-doc/en/html/CC.html)

## Define a manageable target

Imagine a fictional project on bilingual university notices. Define the target population as student-facing notices published on one university website during a specified semester. List eligible sections, dates, and document types. Decide how to handle duplicate postings, promotional news, and images that cannot be transcribed reliably.

The resulting corpus describes that defined setting. Thousands of files would not make it representative of university administration generally. Email notices and printed posters remain outside its coverage; missing English webpages do not establish that English is never used.

## Keep texts and their context connected

Assign stable document identifiers. Record the source URL, publication and collection dates, language, section, version, permissions, and whether the record contains a complete text or an extract. These metadata describe the material rather than repeat its contents. Preserve originals and document cleaning decisions, such as removing navigation menus but retaining headings. Public visibility does not itself authorize unrestricted republication.

For a bilingual comparison, check topic, audience, and time period. Specify whether documents are independent notices or translation pairs. Arbitrarily deleting text to equalize word counts does not establish comparability. Later, use [concordance reading](/articles/open-concordance-reading?lang=en) to inspect individual expressions.

### Try a selection rule

You have 12 teaching notices, eight event notices, and 20 recruitment news items. Your question concerns deadline expressions in student-affairs notices. Define inclusion rules and add two metadata fields.

**Check:** including the first two categories and excluding recruitment news is defensible if it follows the stated scope. Document type and publication date are useful fields. Selecting only notices containing “deadline” would miss alternative expressions and distort a study of their distribution.

Pilot the rules on a few boundary cases, then fix a documented version. Small corpora support focused exploration; a complete inventory reveals coverage gaps but does not remove selection bias. Keep the decisions in a [traceable evidence note](/articles/sample-evidence-note?lang=en).
<!-- /en -->
