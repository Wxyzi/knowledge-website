---
slug: open-descriptive-statistics
titleZh: 描述数据时，别只报一个平均数
titleEn: Describe the Data Beyond a Single Average
category: statistics
levelZh: 入门
levelEn: Beginner
readingTimeZh: 6 分钟
readingTimeEn: 6 min
tags: [描述统计, 均值, 中位数, descriptive statistics]
date: 2026-12-03
author: Yiyan contributors
summaryZh: 用五个虚构用时比较均值、中位数和离散程度，并区分异常值与缺失值。
summaryEn: Five fictional completion times illustrate the mean, median, spread, outliers, and missing observations.
---
<!-- zh -->
# 描述数据时，别只报一个平均数

五名学习者完成一项任务的用时是 6、7、8、9、30 分钟。这些是自编练习数字，不是课堂实验结果。如果只写“平均用时 12 分钟”，读者可能想象大家都在这个数附近；原始数据却显示四人不超过 9 分钟，一人用了 30 分钟。

## 先说明一行数据代表什么

这里每行是一名学习者完成同一任务的一次有效用时。开始和结束如何判定、暂停是否计入，都应一致。先检查单位、重复记录与缺失项，再算统计量。若第六人的计时失败，应标记缺失并报告“5 个有效记录，1 个缺失”，不能把失败写成 0 分钟。

均值把数值加总再除以有效个数：60 ÷ 5 = 12。中位数先排序，再取中间的位置，此处为 8；偶数个数值时，取中间两个数的平均。OpenStax 的中心位置章节解释了这一区别，并讨论极端值为什么会影响均值。[中心位置教材](https://openstax.org/books/introductory-statistics-2e/pages/2-5-measures-of-the-center-of-the-data)

## 给中心位置配上离散程度

这组数据的最小值是 6，最大值是 30，极差是 24 分钟。极差容易理解，却只使用两个端点。标准差综合数值与均值的距离，单位仍是分钟；此处按样本标准差计算约为 10.12 分钟，分母使用有效个数减一。标准差描述个体数值的分散，不是均值估计的不确定性。[离散程度教材](https://openstax.org/books/introductory-statistics-2e/pages/2-7-measures-of-the-spread-of-the-data)

样本很小时，直接列出五个数往往比复杂图形更透明。均值与中位数都可以报告，但要说明它们回答的是不同的概括问题。“中位数更小”不意味着它一定更正确；若关心总工作时间，均值就有实际意义。

### 改一个值，再解释变化

把 30 改成 10，重新计算均值、中位数和极差。然后解释哪一个指标变化最大，以及能否因此删除原来的 30。

**答案：**均值从 12 变为 8，中位数仍为 8，极差从 24 变为 4；这里极差的数值变化最大。这个练习说明不同概括对端点变化的反应不同，不授权删去原记录。只有核实记录错误、违反预先规定的有效条件等具体理由，才可按说明处理，并保留处理痕迹。

描述统计用于交代手头材料，不自动代表所有学习者。组间比较还要考虑任务与样本是否可比。记录规则可见[操作性定义](/articles/open-operational-definitions?lang=zh)；如果要从样本推断更大总体，则继续读[估计与不确定性](/articles/open-estimates-uncertainty?lang=zh)。
<!-- /zh -->
<!-- en -->
# Describe the Data Beyond a Single Average

Five learners take 6, 7, 8, 9, and 30 minutes to complete a task. These numbers are invented for practice. Reporting only “the average was 12 minutes” hides the fact that four learners finished within nine minutes while one took 30.

## Define each observation

Each row represents one learner’s valid completion time for the same task. Use consistent start, finish, and pause rules. Check units, duplicates, and missing observations before calculating. If a sixth timer failed, report five valid observations and one missing value. A failed measurement is not zero minutes.

The mean is the total divided by the valid count: 60 ÷ 5 = 12. The median is the middle ordered value, here 8; with an even count, average the two middle values. These summaries respond differently to extreme observations. [OpenStax on measures of center](https://openstax.org/books/introductory-statistics-2e/pages/2-5-measures-of-the-center-of-the-data)

## Describe variation as well

The minimum is 6, the maximum 30, and the range 24 minutes. The range is intuitive but uses only the endpoints. Standard deviation incorporates distances from the mean and retains the original unit. The sample standard deviation here is approximately 10.12 minutes, calculated using a denominator of the valid count minus one. It describes variation between observations, not uncertainty in the estimated mean. [OpenStax on measures of spread](https://openstax.org/books/introductory-statistics-2e/pages/2-7-measures-of-the-spread-of-the-data)

For five observations, displaying the values can be more informative than a complicated chart. Both mean and median can be useful. A smaller median is not automatically more correct; the mean has a practical role when total time matters.

### Change one value

Replace 30 with 10. Recalculate the mean, median, and range. Which changes most numerically? Does this justify removing the original observation?

**Answer:** the mean changes from 12 to 8, the median stays at 8, and the range falls from 24 to 4. The range changes most here. Different sensitivities do not authorize deletion. Investigate recording errors or predefined validity criteria, and document any correction.

These summaries describe the observed material, not all learners. Establish [operational rules](/articles/open-operational-definitions?lang=en) and comparable tasks before comparing groups. For inference beyond the sample, continue with [estimates and uncertainty](/articles/open-estimates-uncertainty?lang=en).
<!-- /en -->
