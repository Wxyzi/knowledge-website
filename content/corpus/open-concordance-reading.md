---
slug: open-concordance-reading
titleZh: 从一行到上下文：读懂语境索引
titleEn: Read Concordance Lines in Their Wider Context
category: corpus
levelZh: 入门
levelEn: Beginner
readingTimeZh: 5 分钟
readingTimeEn: 5 min
tags: [语境索引, 词形, concordance, KWIC]
date: 2026-12-03
author: Yiyan contributors
summaryZh: 学会区分检索命中与语义判断，展开上下文并记录不确定的用例。
summaryEn: Separate query matches from meaning, inspect wider context, and document uncertain cases.
---
<!-- zh -->
# 从一行到上下文：读懂语境索引

语境索引常把检索词放在中间，左右显示少量文本，便于横向比较。这种形式称为 KWIC。它帮助我们发现值得进一步核查的模式，却不会替我们判断说话者意图。Sketch Engine 的官方说明介绍了排序、筛选和查看元数据等操作；这些操作改变观察窗口，不会自动提供语言学结论。[语境索引说明](https://www.sketchengine.eu/guide/concordance-a-tool-to-search-a-corpus/)

## 先说明自己搜到了什么

假设问题是“学习材料怎样用 suggest 提出建议”。搜索词形 suggest，与搜索包含 suggests、suggested 等变化形式的词元，并非同一个检索。不同工具的默认行为可能不同，应记录查询方式、语料版本和筛选条件。检索结果中的“关键词”是搜索的中心，不一定是统计意义上的高显著关键词。[官方检索教学](https://www.sketchengine.eu/quick-start-guide/concordance-lesson/)

下面三句是自编教学例句：

- The tutor suggested revising the title.
- The results suggest a different explanation.
- She did not suggest removing the paragraph.

第一句可以编码为“提出修改建议”；第二句是“证据指向某解释”；第三句涉及建议行为的否定，不能算成已经提出的删除建议。三句都能命中某些词元查询，但只有一部分符合问题中的含义。

## 把初读变成可以回查的判断

先看整句，再按需要展开相邻句，确认否定、引语、指代和发言者。记录文本编号、命中位置、暂定类别及判断理由；语境仍不足时，标记“不确定”，不要强迫归类。若命中很多，可按预先说明的方法随机抽取一部分。默认显示的前几十行可能集中在同一文档，不等于整个语料库的随机样本。

### 动手标四句

在前三句后增加 “The guide suggests that writers check the audience.” 按“实际提出行动建议／推断性用法／否定建议”分类，并写出一条能处理第三句的规则。

**参考判断：**第一、四句属于行动建议，第二句属于推断性用法，第三句属于否定建议。规则应明确查看否定词的作用范围。如果更大上下文改变含义，可以修订分类，但要保留修订理由。

## 从例句到结论还有一步

几个顺眼的例句可以说明某种用法存在，不能证明它最常见，也不能证明所有学习者都会这样使用。估计比例时，应对全部命中或一个合理样本使用相同规则，并报告不确定项。词性标注和词元识别也可能出错。可以先用[操作性定义](/articles/open-operational-definitions?lang=zh)写清类别，再进入[频率比较](/articles/open-frequency-comparison?lang=zh)。
<!-- /zh -->
<!-- en -->
# Read Concordance Lines in Their Wider Context

A keyword-in-context display, or KWIC, aligns a query match between short stretches of surrounding text. It makes patterns easier to inspect, but does not determine a speaker’s intention. Sorting, filtering, and metadata help organize inspection rather than supply an interpretation. [Sketch Engine concordance documentation](https://www.sketchengine.eu/guide/concordance-a-tool-to-search-a-corpus/)

## Establish what the query retrieves

Suppose you ask how learning materials use “suggest” to offer advice. Searching the word form “suggest” differs from searching a lemma that includes forms such as “suggested.” Defaults vary across tools, so record the query type, corpus version, and filters. A KWIC keyword is the query focus, not necessarily a statistically distinctive word. [Official concordance lesson](https://www.sketchengine.eu/quick-start-guide/concordance-lesson/)

Consider three invented examples:

- The tutor suggested revising the title.
- The results suggest a different explanation.
- She did not suggest removing the paragraph.

The first reports advice; the second expresses an inference. The third negates a suggestion and should not count as an actual recommendation to remove text. A lemma query may retrieve all three, but retrieval alone does not establish relevance.

## Record a defensible interpretation

Read the complete sentence and expand the context when necessary. Check negation, quotation, reference, and speaker. Save the document identifier, match location, provisional code, and reason. Mark unresolved cases as uncertain. For numerous matches, use a stated sampling procedure: the first displayed lines may come from one document and are not automatically a random sample.

### Code one more sentence

Add “The guide suggests that writers check the audience.” Classify all four as action advice, inference, or negated advice. Write a rule for the third sentence.

**Check:** sentences one and four are action advice; two is inference; three is negated advice. The rule must consider the scope of negation. Wider context may justify revisions, which should remain documented.

A few selected examples establish that a use exists, not its prevalence. Proportion estimates require consistent coding of all matches or an appropriate sample, including uncertainty reporting. Automatic tagging can also fail. Develop [operational definitions](/articles/open-operational-definitions?lang=en) before moving to [frequency comparisons](/articles/open-frequency-comparison?lang=en).
<!-- /en -->
