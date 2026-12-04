export const openLearningTracks = [
  {
    category: "linguistics", titleZh: "读懂语言的基本单位", titleEn: "Understand the building blocks of language",
    descriptionZh: "从声音到词语，再到语境中的意思，用小例子建立语言学的第一张地图。", descriptionEn: "Explore sounds, word structure, and meaning in context through small, concrete examples.",
    audienceZh: "刚接触语言学的学习者", audienceEn: "Newcomers to linguistics",
    articles: [
      ["open-sounds-and-phonemes", "声音与音位", "Sounds and phonemes"],
      ["open-words-and-morphemes", "词与语素", "Words and morphemes"],
      ["open-meaning-in-context", "语境中的意义", "Meaning in context"]
    ]
  },
  {
    category: "corpus", titleZh: "完成第一次语料观察", titleEn: "Make your first corpus observation",
    descriptionZh: "先决定收集什么，再阅读词语的上下文，最后在相同尺度上比较频率。", descriptionEn: "Choose your material, read words in context, and compare frequencies on the same scale.",
    audienceZh: "想用真实语言材料回答问题的人", audienceEn: "Learners investigating language in use",
    articles: [
      ["open-corpus-design", "设计一份小语料库", "Design a small corpus"],
      ["open-concordance-reading", "阅读索引行", "Read concordance lines"],
      ["open-frequency-comparison", "比较词频", "Compare word frequencies"]
    ]
  },
  {
    category: "methods", titleZh: "让研究问题有证据", titleEn: "Connect questions to evidence",
    descriptionZh: "把抽象概念变成可观察的记录，找到相关文献，并尝试有依据的材料编码。", descriptionEn: "Turn concepts into observations, find relevant literature, and code material with clear reasons.",
    audienceZh: "准备课程论文或小型研究的学习者", audienceEn: "Learners preparing a course paper or small study",
    articles: [
      ["open-operational-definitions", "定义怎样观察", "Define what to observe"],
      ["open-literature-search", "记录文献检索", "Document a literature search"],
      ["open-qualitative-coding", "尝试质性编码", "Try qualitative coding"]
    ]
  },
  {
    category: "statistics", titleZh: "看懂数字能说明什么", titleEn: "Understand what numbers can tell you",
    descriptionZh: "先描述数据，再理解估计的不确定性，最后区分一起变化与因果关系。", descriptionEn: "Describe data, understand uncertainty, and separate association from causation.",
    audienceZh: "希望读懂研究结果的统计初学者", audienceEn: "Statistics beginners reading research findings",
    articles: [
      ["open-descriptive-statistics", "描述一组数据", "Describe a dataset"],
      ["open-estimates-uncertainty", "理解估计与不确定性", "Understand estimates and uncertainty"],
      ["open-correlation-and-causation", "区分相关与因果", "Separate correlation and causation"]
    ]
  },
  {
    category: "applied-linguistics", titleZh: "观察语言学习与反馈", titleEn: "Observe language learning and feedback",
    descriptionZh: "理解学习过程，记录反馈后的修改，再判断测评结果支持什么解释。", descriptionEn: "Explore learning, examine revisions after feedback, and interpret assessment results carefully.",
    audienceZh: "语言学习者与初任教师", audienceEn: "Language learners and beginning teachers",
    articles: [
      ["open-second-language-learning", "理解二语学习", "Understand second-language learning"],
      ["open-feedback-and-revision", "观察反馈与修改", "Observe feedback and revision"],
      ["open-language-assessment", "理解语言测评", "Understand language assessment"]
    ]
  },
  {
    category: "translation-tech", titleZh: "做一次有依据的翻译", titleEn: "Translate with a clear purpose",
    descriptionZh: "明确读者和用途，整理术语与重复表达，再按风险检查译文。", descriptionEn: "Identify readers and purpose, organize terminology, and review a translation by risk.",
    audienceZh: "翻译学习者与项目入门者", audienceEn: "Beginning translators and project contributors",
    articles: [
      ["open-translation-brief", "写清翻译任务", "Write a translation brief"],
      ["open-translation-memory-and-terms", "区分记忆库与术语库", "Distinguish translation memory and termbases"],
      ["open-post-editing-checklist", "检查机器译文", "Review machine translation"]
    ]
  },
  {
    category: "discourse-analysis", titleZh: "看见文本怎样表达立场", titleEn: "See how texts express a position",
    descriptionZh: "从句子衔接走向整体意义，再观察证据强弱、表达立场和信息框架。", descriptionEn: "Move from textual links to coherence, evidence, stance, and framing.",
    audienceZh: "关注新闻、写作与公共表达的人", audienceEn: "Readers interested in news, writing, and public communication",
    articles: [
      ["open-cohesion-and-coherence", "衔接与连贯", "Cohesion and coherence"],
      ["open-stance-and-evidence", "立场与证据", "Stance and evidence"],
      ["open-framing-comparison", "比较信息框架", "Compare frames"]
    ]
  },
  {
    category: "ai", titleZh: "带着核查意识使用 AI", titleEn: "Use AI with verification in mind",
    descriptionZh: "理解模型如何处理文本，检查回答与资料的关系，并用明确标准评价输出。", descriptionEn: "Understand text processing, check grounding in sources, and evaluate outputs with explicit criteria.",
    audienceZh: "想将 AI 用于学习与研究的初学者", audienceEn: "Beginners using AI for learning and research",
    articles: [
      ["open-tokens-and-context", "词元与上下文", "Tokens and context"],
      ["open-grounded-ai-answers", "让回答有资料依据", "Ground answers in sources"],
      ["open-ai-output-evaluation", "评价 AI 输出", "Evaluate AI outputs"]
    ]
  }
];

export const publicArticleFiles = [
  "content/corpus/sample-evidence-note.md",
  "content/methods/sample-research-question.md",
  ...openLearningTracks.flatMap(track => track.articles.map(([slug]) => `content/${track.category}/${slug}.md`))
].sort();

export const publicArticleSlugs = publicArticleFiles.map(file => file.split("/").at(-1).replace(/\.md$/, ""));
