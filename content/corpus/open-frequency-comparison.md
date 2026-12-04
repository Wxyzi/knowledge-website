---
slug: open-frequency-comparison
titleZh: 频率比较先看分母
titleEn: Check the Denominator Before Comparing Frequencies
category: corpus
levelZh: 入门
levelEn: Beginner
readingTimeZh: 6 分钟
readingTimeEn: 6 min
tags: [频率, 标准化, 分布, normalized frequency]
date: 2026-12-03
author: Yiyan contributors
summaryZh: 用可手算的数字区分原始次数、每百万词频率和文档覆盖，避免把标准化当成可比性的保证。
summaryEn: Hand-calculable examples distinguish counts, frequency per million, and document coverage without treating normalization as a guarantee of comparability.
---
<!-- zh -->
# 频率比较先看分母

甲语料中 please 出现 30 次，乙语料出现 40 次，哪边更常用？只知道次数还不能回答。甲若只有 10,000 个词次，乙却有 20,000 个词次，乙提供了更多出现机会。这里的词次指按既定分词规则得到的单位总数，不是不同词的种类数。

## 同一尺度上的计算

以下数字均为自编练习。每百万词频率的计算是“命中次数 ÷ 语料词次数 × 1,000,000”。官方统计说明采用这种尺度比较大小不同的语料。[Sketch Engine 频率说明](https://support.sketchengine.eu/help/en-us/12-statistics/76-what-is-frequency-per-million-also-called-relative-frequency)

| 语料 | please 次数 | 词次数 | 每百万词频率 |
| --- | ---: | ---: | ---: |
| 甲 | 30 | 10,000 | 3,000 |
| 乙 | 40 | 20,000 | 2,000 |

甲的标准化频率是乙的 1.5 倍。这个数字描述两份材料，不说明差异来自作者身份，也没有计算不确定性。换成每万词，两边分别为 30 和 20，关系并不改变；单位必须写在表头中。

## 频率之外，检查分布

如果甲的 30 次全部来自一篇模板通知，而乙的 40 次分散在 20 篇通知中，“甲更普遍使用 please”仍然含糊。词次频率回答单位文本长度里的出现密度；文档覆盖率回答多少篇文本至少出现一次。例如甲有 10 篇文本，其中 1 篇出现，则覆盖率为 10%。请同时检查文档长度与重复模板，不要把同一作者的大量重复当作许多独立来源。

标准化也不能补救文体不匹配。把活动邀请与纪律处分通知相比，受众、用途和礼貌策略都可能不同。应先回到[语料库设计](/articles/open-corpus-design?lang=zh)，确认收集范围，再用[语境索引](/articles/open-concordance-reading?lang=zh)判断命中是不是要研究的含义。语言之间分词规则不同，更不能只凭相同单位名称就宣布可比。

### 计算与判断练习

丙语料 5,000 词，目标表达出现 15 次，分布于 8 篇文本中的 6 篇。计算每百万词频率和文档覆盖率，并判断“丙比甲出现得更密集”是否成立。

**答案：**丙的频率为 3,000，覆盖率为 75%；其词次密度与甲相同。若甲仍是前述 10 篇中 1 篇出现，丙的文档覆盖更广。这两种结论可以同时成立，不能互相替代。

报告时保留原始次数和分母，让读者重算。极少量命中的倍数可能很不稳定；零次只表示本次检索没有找到，不能证明该用法不存在。进一步推断还需考虑抽样与文本间依赖，参见[估计与不确定性](/articles/open-estimates-uncertainty?lang=zh)。
<!-- /zh -->
<!-- en -->
# Check the Denominator Before Comparing Frequencies

Corpus A contains 30 instances of “please,” while B contains 40. Which uses it more often? Counts alone cannot answer: A might contain 10,000 tokens and B 20,000. Tokens are units produced by a stated tokenization procedure, not the number of different word types.

## Put counts on a shared scale

All numbers here are invented for practice. Frequency per million equals hits divided by corpus tokens, multiplied by 1,000,000. This provides a common scale for differently sized corpora. [Sketch Engine frequency documentation](https://support.sketchengine.eu/help/en-us/12-statistics/76-what-is-frequency-per-million-also-called-relative-frequency)

| Corpus | Instances | Tokens | Frequency per million |
| --- | ---: | ---: | ---: |
| A | 30 | 10,000 | 3,000 |
| B | 40 | 20,000 | 2,000 |

A has 1.5 times B’s normalized frequency. This describes the materials; it neither identifies a cause nor quantifies uncertainty. Reporting per 10,000 tokens would produce 30 and 20 without changing the ratio. Always label the scale.

## Ask where the instances occur

Suppose all 30 instances in A occur in one template notice, while B’s 40 occur across 20 notices. Token frequency measures occurrence density, whereas document coverage measures the proportion of documents containing at least one instance. If one of A’s ten documents contains “please,” coverage is 10%. Repeated templates and multiple texts by one author should not be mistaken for independent evidence.

Normalization does not resolve differences in genre or purpose. Event invitations and disciplinary notices may be poor comparison groups. Revisit [corpus design](/articles/open-corpus-design?lang=en), then inspect meanings through [concordance reading](/articles/open-concordance-reading?lang=en). Different tokenization conventions also complicate cross-language comparisons.

### Calculate and interpret

Corpus C contains 15 instances in 5,000 tokens, appearing in six of eight documents. Calculate its normalized frequency and coverage. Is its occurrence density higher than A’s?

**Answer:** 3,000 per million and 75% coverage. Its token density equals A’s, while its document coverage exceeds A’s stated 10%. These measures answer different questions.

Retain raw counts and denominators so readers can recalculate. Ratios based on very few hits may be unstable; zero retrieved hits do not establish impossibility. Inference also requires attention to sampling and dependence between texts. Continue with [estimates and uncertainty](/articles/open-estimates-uncertainty?lang=en).
<!-- /en -->
