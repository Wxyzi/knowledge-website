export const practiceQuestions = [
  {
    id: "sounds", category: "linguistics", articleSlug: "open-sounds-and-phonemes",
    titleZh: "一个声音差别会改变意思吗？", titleEn: "Can one sound difference change meaning?",
    promptZh: "英语 sip 和 zip 只有开头的辅音不同，而且意思不同。这组词最直接帮助我们观察什么？",
    promptEn: "English sip and zip differ only in their initial consonant and have different meanings. What does this pair most directly help us observe?",
    options: [
      { id: "a", zh: "书写字母越多，音位就越多", en: "More letters always mean more phonemes" },
      { id: "b", zh: "两个声音在这门语言中能够区别词义", en: "Two sounds can distinguish words in this language" },
      { id: "c", zh: "说话者来自不同地区", en: "The speakers come from different regions" }
    ], correct: "b",
    explanationZh: "这是一组最小对立体：在相同位置替换一个声音，词义也随之改变。它支持 /s/ 和 /z/ 在英语中有区别词义的作用；不能仅凭这组词推断口音或所有语言的音位系统。",
    explanationEn: "This minimal pair contrasts one sound in the same position and changes the word. It supports a phonemic contrast between /s/ and /z/ in English, not a claim about accents or every language."
  },
  {
    id: "frequency", category: "corpus", articleSlug: "open-frequency-comparison",
    titleZh: "次数更多，就是更常用吗？", titleEn: "Does a larger count mean more frequent use?",
    promptZh: "某词在甲语料的1,000个词中出现20次，在乙语料的6,000个词中出现60次。按每千词比较，哪个判断正确？",
    promptEn: "A word appears 20 times in corpus A of 1,000 tokens and 60 times in corpus B of 6,000 tokens. Which comparison per 1,000 tokens is correct?",
    options: [
      { id: "a", zh: "甲为20次，乙为10次，甲的相对频率更高", en: "A has 20 and B has 10; A has the higher relative frequency" },
      { id: "b", zh: "乙有60次，所以一定更常用", en: "B has 60 occurrences, so it must use the word more often" },
      { id: "c", zh: "两份语料大小不同，不能进行任何比较", en: "Different corpus sizes make every comparison impossible" }
    ], correct: "a",
    explanationZh: "乙的标准化频率为60÷6,000×1,000＝10。统一分母后，甲是乙的两倍。不过，这只是频率描述；语料来源是否可比、差异有多不确定，还需要进一步检查。",
    explanationEn: "B's normalized frequency is 60 / 6,000 × 1,000 = 10. A is twice B on this scale. This describes frequency; comparability and uncertainty still need investigation."
  },
  {
    id: "measurement", category: "methods", articleSlug: "open-operational-definitions",
    titleZh: "怎样把概念变成记录？", titleEn: "How can a concept become a record?",
    promptZh: "你想观察课堂参与。哪种做法更适合作为一次小练习的可复查记录？",
    promptEn: "You want to observe classroom participation. Which approach provides a more checkable record for a small exercise?",
    options: [
      { id: "a", zh: "课后给每个学生凭印象写‘积极’或‘不积极’", en: "Label students active or inactive from memory after class" },
      { id: "b", zh: "把所有发言都解释成学习动机强", en: "Interpret every spoken turn as strong motivation" },
      { id: "c", zh: "先规定发言轮次的计数规则，记录并注明它只反映参与的一部分", en: "Define rules for counting turns, record them, and note that they capture only part of participation" }
    ], correct: "c",
    explanationZh: "可观察的规则让别人有机会重复检查你的记录。但发言次数不能覆盖倾听、思考和非语言互动，也不等同于动机。清楚写出测到了什么、没有测到什么，才是操作化的关键。",
    explanationEn: "Observable rules make records open to checking. Turn counts do not capture listening, thinking, or all nonverbal interaction, and are not identical to motivation. State what the measure includes and misses."
  },
  {
    id: "causation", category: "statistics", articleSlug: "open-correlation-and-causation",
    titleZh: "一起变化，就能证明原因吗？", titleEn: "Does moving together establish a cause?",
    promptZh: "一次调查发现，每周阅读英语时间更多的学生，考试分数也更高。仅凭这个结果，可以怎样表述？",
    promptEn: "A survey finds that students who spend more time reading English each week also have higher test scores. What can this result alone support?",
    options: [
      { id: "a", zh: "每增加一小时阅读，所有人都会提高同样分数", en: "One extra hour will raise every student's score by the same amount" },
      { id: "b", zh: "样本中两者有关联，还需考虑原有水平等其他解释", en: "The variables are associated in this sample; prior ability and other explanations need consideration" },
      { id: "c", zh: "既然不能直接推断因果，这个观察毫无价值", en: "The observation is worthless because causation is not established" }
    ], correct: "b",
    explanationZh: "原有水平、学习资源或兴趣可能同时影响阅读和成绩，也可能存在反向影响。关联仍可帮助提出问题和建立预测，但因果判断需要额外的研究设计与假设。",
    explanationEn: "Prior ability, resources, or interest may affect both reading and scores, and reverse influence is possible. Association can inform questions and prediction; causal claims require further design and assumptions."
  },
  {
    id: "feedback", category: "applied-linguistics", articleSlug: "open-feedback-and-revision",
    titleZh: "改对一次，等于学会了吗？", titleEn: "Does one correct revision show learning?",
    promptZh: "学生根据教师提示，把本次作文的 went 改对了。哪种结论最稳妥？",
    promptEn: "A student correctly revises went in this essay after a teacher's prompt. Which conclusion is best supported?",
    options: [
      { id: "a", zh: "这次修改成功，但还不能证明今后能独立使用", en: "This revision succeeded, but independent future use is not yet demonstrated" },
      { id: "b", zh: "学生已经永久掌握全部过去时规则", en: "The student has permanently mastered all past-tense rules" },
      { id: "c", zh: "有教师提示的修改不能提供任何观察价值", en: "A prompted revision provides no useful observation" }
    ], correct: "a",
    explanationZh: "一次正确修改是当前任务表现。若想了解是否学会，可以观察间隔一段时间后的新任务、不同语境和无提示使用，同时考虑任务难度。不要把当次纠正直接等同于稳定学习。",
    explanationEn: "A correct revision is performance on the current task. To investigate learning, examine later, new, and unprompted use while considering task difficulty. Immediate correction does not establish durable learning."
  },
  {
    id: "translation", category: "translation-tech", articleSlug: "open-translation-brief",
    titleZh: "动笔翻译之前，先问什么？", titleEn: "What should you ask before translating?",
    promptZh: "同一段校园说明将用于新生手册和校内工作人员操作指南。翻译前最应该先澄清什么？",
    promptEn: "The same campus information will appear in a new-student handbook and an internal staff procedure guide. What should be clarified first?",
    options: [
      { id: "a", zh: "哪种表达看起来最复杂", en: "Which wording looks most complex" },
      { id: "b", zh: "怎样让两份译文每个字都完全一样", en: "How to make both translations identical in every word" },
      { id: "c", zh: "读者是谁、要完成什么任务，以及必须保留哪些信息", en: "Who the readers are, what they need to do, and which information must be preserved" }
    ], correct: "c",
    explanationZh: "翻译任务说明把读者、用途、媒介与约束讲清楚。新生可能需要解释校内术语，工作人员可能需要精确步骤。适应读者不意味着可以随意增删事实或责任条件。",
    explanationEn: "A translation brief identifies readers, purpose, medium, and constraints. New students may need campus terms explained; staff may need precise steps. Adaptation does not license arbitrary changes to facts or obligations."
  },
  {
    id: "framing", category: "discourse-analysis", articleSlug: "open-framing-comparison",
    titleZh: "标题让谁进入视野？", titleEn: "Who is visible in a headline?",
    promptZh: "同一事件的两个标题是‘公司裁撤200个岗位’与‘200个岗位消失了’。最直接可观察到的差别是什么？",
    promptEn: "Two headlines describe the same event: 'Company cuts 200 jobs' and '200 jobs disappear.' What difference is directly observable?",
    options: [
      { id: "a", zh: "第二个标题一定来自恶意作者", en: "The second headline must have a malicious author" },
      { id: "b", zh: "前者明确写出行动者，后者突出结果而未写出行动者", en: "The first names an actor; the second highlights an outcome without naming an actor" },
      { id: "c", zh: "两个标题使用相同数字，所以表达方式完全相同", en: "The same number makes their presentation identical" }
    ], correct: "b",
    explanationZh: "可以从文本直接观察行动者的出现或省略。进一步解释立场与框架时，还需比较全文、语境及更多材料，不能仅凭一个标题断言作者动机。",
    explanationEn: "The presence or absence of an actor is directly observable. Interpreting stance or framing requires the full text, context, and additional material; one headline cannot establish an author's motive."
  },
  {
    id: "ai-evidence", category: "ai", articleSlug: "open-grounded-ai-answers",
    titleZh: "有引用，就一定有依据吗？", titleEn: "Does a citation guarantee support?",
    promptZh: "AI 给出一段流畅回答，并附上看起来完整的论文引用。你打算把其中一个观点写进作业，下一步是什么？",
    promptEn: "An AI answer is fluent and includes an apparently complete paper citation. Before using one of its claims in an assignment, what should you do next?",
    options: [
      { id: "a", zh: "找到真实原文，核对该段资料是否支持这个具体观点", en: "Locate the real source and check whether it supports the specific claim" },
      { id: "b", zh: "引用格式完整就直接使用", en: "Use it immediately because the citation format is complete" },
      { id: "c", zh: "让同一个模型再说一次‘我确认’即可", en: "Ask the same model to say 'I confirm' once more" }
    ], correct: "a",
    explanationZh: "要分别核查来源是否存在、内容是否支持观点，以及有没有被省略的限制。检索增强可以提供资料入口，但仍可能检索错误、引用错位或夸大结论；模型的自我确认不是独立证据。",
    explanationEn: "Check source existence, support for the claim, and omitted limitations separately. Retrieval can provide access to evidence but still retrieve the wrong material, misattribute a claim, or overstate a finding. Self-confirmation is not independent evidence."
  }
];
