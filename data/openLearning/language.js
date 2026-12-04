export const openTerms = [
  {
    id: "open-phoneme", termZh: "音位", termEn: "phoneme", category: "linguistics", articleSlug: "open-sounds-and-phonemes",
    definitionZh: "在特定语言或变体中能够区别词的声音类别。", definitionEn: "A sound category that distinguishes words within a particular language or variety.",
    plainZh: "重点不是两次声音是否完全一样，而是这种差别会不会让词变成另一个词。", plainEn: "Ask whether the sound difference changes the word, not whether two recordings are physically identical.",
    exampleZh: "在常见英语读音中，fan 与 van 的开头对立支持 /f/ 与 /v/ 是不同音位。", exampleEn: "In common English pronunciations, the contrast between fan and van supports distinct /f/ and /v/ phonemes.",
    related: ["minimal pair", "morpheme"], mistakesZh: ["音位不是字母。", "某语言中的音位区别不能直接套到所有语言。"], mistakesEn: ["A phoneme is not a letter.", "A contrast in one language need not function identically in another."]
  },
  {
    id: "open-minimal-pair", termZh: "最小对立体", termEn: "minimal pair", category: "linguistics", articleSlug: "open-sounds-and-phonemes",
    definitionZh: "在相同位置仅有一个相关语音单位不同、意义不同的一对词。", definitionEn: "Two words with different meanings that differ in one relevant sound unit in the same position.",
    plainZh: "把其他声音保持不变，只换一处，观察是不是换成了另一个词。", plainEn: "Keep the surrounding sounds constant and check whether one sound replacement produces a different word.",
    exampleZh: "sip /sɪp/ 与 zip /zɪp/ 只在开头不同；fan 与 vote 则改变了多处声音。", exampleEn: "Sip /sɪp/ and zip /zɪp/ differ initially; fan and vote differ in several places.",
    related: ["phoneme"], mistakesZh: ["只差一个字母不保证是最小对立体。", "找不到词对不等于没有音位对立。"], mistakesEn: ["A one-letter difference does not guarantee a minimal pair.", "Failing to find a pair does not establish the absence of a contrast."]
  },
  {
    id: "open-morpheme", termZh: "语素", termEn: "morpheme", category: "linguistics", articleSlug: "open-words-and-morphemes",
    definitionZh: "不能再拆小而仍稳定承担意义或语法功能的语言单位。", definitionEn: "A smallest linguistic unit with a systematic meaning or grammatical function.",
    plainZh: "拆词时，每部分都要能说明贡献了什么，不能只按字母数量分段。", plainEn: "Each proposed piece should contribute something systematic; arbitrary letter chunks do not qualify.",
    exampleZh: "readers 可分析为 read、表示人的 -er 和表示复数的 -s。", exampleEn: "Readers can be analyzed as read, person-forming -er, and plural -s.",
    related: ["affix", "token"], mistakesZh: ["语素不等于音节或汉字。", "词源中的边界未必仍是现代使用中的边界。"], mistakesEn: ["Morphemes are not the same as syllables or written characters.", "Historical boundaries need not remain active in present use."]
  },
  {
    id: "open-affix", termZh: "词缀", termEn: "affix", category: "linguistics", articleSlug: "open-words-and-morphemes",
    definitionZh: "需要依附词根或词基、参与构词或表达语法功能的语素。", definitionEn: "A morpheme that attaches to a root or base in word formation or grammatical marking.",
    plainZh: "它像必须接在其他成分上的零件，位置和功能需要用词族来确认。", plainEn: "It is a piece that needs something to attach to; word-family comparisons help establish its function.",
    exampleZh: "writers 中的 -s 是复数后缀，不能在这个用法中独立成词。", exampleEn: "The -s in writers is a plural suffix and cannot stand alone in that use.",
    related: ["morpheme"], mistakesZh: ["相同结尾字母不一定是同一个词缀。", "不是所有构词过程都靠增加词缀。"], mistakesEn: ["Matching final letters need not be the same affix.", "Not all morphology works by adding affixes."]
  },
  {
    id: "open-context", termZh: "语境", termEn: "context", category: "linguistics", articleSlug: "open-meaning-in-context",
    definitionZh: "与理解一次话语相关的前后话语、情境、参与者知识与活动背景。", definitionEn: "The discourse, situation, participant knowledge, and activity relevant to interpreting an utterance.",
    plainZh: "理解一句话时，要看它接着什么说、谁对谁说，以及大家正在做什么。", plainEn: "Look at what came before, who is speaking to whom, and what they are doing.",
    exampleZh: "排练室太吵时说‘窗户开着’，可能被听成关窗提醒；检查汇报中则可能只是描述。", exampleEn: "In a noisy rehearsal, 'The window is open' may suggest closing it; in an inspection report, it may simply describe a condition.",
    related: ["conversational implicature", "context window"], mistakesZh: ["语境不只是物理地点。", "观察到的背景与对人物动机的猜测要分开。"], mistakesEn: ["Context is more than physical location.", "Separate observed circumstances from guesses about motives."]
  },
  {
    id: "open-conversational-implicature", termZh: "会话含意", termEn: "conversational implicature", category: "linguistics", articleSlug: "open-meaning-in-context",
    definitionZh: "借助交流情境推得、但不由话语字面内容必然保证的信息。", definitionEn: "Information inferred through a conversational context but not guaranteed by the utterance's literal content.",
    plainZh: "听者多理解了一层意思，但这层意思可能因语境变化或补充说明而撤回。", plainEn: "The listener infers an additional message that context or further speech may withdraw.",
    exampleZh: "‘有些组员交了’可能使人推断并非全部，但说话人仍可补充‘其实全部都交了’。", exampleEn: "'Some members submitted' may suggest not all, but the speaker can add, 'In fact, everyone did.'",
    related: ["context"], mistakesZh: ["含意不是逻辑上必然成立的蕴涵。", "一次推断不能证明说话人的真实意图。"], mistakesEn: ["An implicature is not a necessary entailment.", "One interpretation does not establish the speaker's actual intention."]
  },
  {
    id: "open-language-input", termZh: "语言输入", termEn: "language input", category: "applied-linguistics", articleSlug: "open-second-language-learning",
    definitionZh: "学习者接触到的口语、文字、手语等语言材料。", definitionEn: "Spoken, written, signed, or other linguistic material encountered by a learner.",
    plainZh: "这是学习者有机会接触的语言，不是已经学会的语言数量。", plainEn: "This is language available to the learner, not a count of what the learner has mastered.",
    exampleZh: "阅读公园活动短文属于接触输入；页面打开十分钟不能证明学习者理解了内容。", exampleEn: "A park-visit text supplies input; a page being open for ten minutes does not demonstrate comprehension.",
    related: ["interlanguage", "corrective feedback"], mistakesZh: ["播放时长不等于理解或学习的时长。", "输入不只包含声音。"], mistakesEn: ["Playback duration is not demonstrated understanding or learning.", "Input is not limited to sound."]
  },
  {
    id: "open-interlanguage", termZh: "中介语", termEn: "interlanguage", category: "applied-linguistics", articleSlug: "open-second-language-learning",
    definitionZh: "学习者在学习另一语言过程中形成并不断发展的语言系统。", definitionEn: "The developing linguistic system used by a learner while learning another language.",
    plainZh: "学习者正在形成自己的表达规律，某些规律暂时不同于目标用法。", plainEn: "The learner is building patterns of expression, some of which temporarily differ from target usage.",
    exampleZh: "学习者能稳定表达过去事件，却反复省略过去时词尾，这可作为研究其当前系统的线索。", exampleEn: "Consistently describing past events while omitting past endings can provide evidence about a learner's current system.",
    related: ["language input", "revision"], mistakesZh: ["中介语不是随机错误的别称。", "一次失误不能代表稳定发展阶段。"], mistakesEn: ["Interlanguage is not a synonym for random errors.", "One slip does not establish a stable developmental stage."]
  },
  {
    id: "open-corrective-feedback", termZh: "纠正性反馈", termEn: "corrective feedback", category: "applied-linguistics", articleSlug: "open-feedback-and-revision",
    definitionZh: "指出或回应学习者语言形式问题的信息或互动。", definitionEn: "Information or interaction that indicates or responds to a problem in a learner's language form.",
    plainZh: "它让学习者注意某处表达需要检查，可能直接给答案，也可能只提供线索。", plainEn: "It draws attention to an expression that needs checking and may supply either an answer or a clue.",
    exampleZh: "对 Yesterday she walk，教师可给出 walked，或只标记 walk 让学生检查。", exampleEn: "For 'Yesterday she walk,' a teacher may supply walked or mark walk for the learner to inspect.",
    related: ["revision", "language input"], mistakesZh: ["反馈条目多不等于学习效果大。", "关于结构与论点的写作反馈不全属于形式纠错。"], mistakesEn: ["More comments do not establish more learning.", "Feedback on arguments and organization is not all correction of language form."]
  },
  {
    id: "open-revision", termZh: "修订", termEn: "revision", category: "applied-linguistics", articleSlug: "open-feedback-and-revision",
    definitionZh: "作者对已有文本的表达、内容或结构作出的修改。", definitionEn: "Changes a writer makes to the expression, content, or organization of an existing text.",
    plainZh: "先比较旧稿和新稿确实变了什么，再判断是否解决了要处理的问题。", plainEn: "Compare what actually changed between drafts before deciding whether the target problem was resolved.",
    exampleZh: "五条反馈有四处相关改动、三处解决目标问题，分别对应不同的修订统计。", exampleEn: "Four relevant edits and three resolved problems among five comments describe different revision outcomes.",
    related: ["corrective feedback", "interlanguage"], mistakesZh: ["有改动不等于改对。", "改对旧句不等于能在新任务独立使用。"], mistakesEn: ["An edit is not necessarily a successful correction.", "Correcting an old sentence does not establish independent use on a new task."]
  },
  {
    id: "open-assessment-validity", termZh: "效度", termEn: "validity", category: "applied-linguistics", articleSlug: "open-language-assessment",
    definitionZh: "证据支持测评分数的特定解释与预定用途的程度。", definitionEn: "The extent to which evidence supports a particular interpretation and intended use of assessment scores.",
    plainZh: "这个分数是否足以支持我们想据此说的话或作出的决定？", plainEn: "Does this score justify the claim or decision we want to make from it?",
    exampleZh: "只按说话速度评分，未必能支持‘学生会确认借阅条件’这一解释。", exampleEn: "A speed-only score may not justify concluding that a learner can confirm borrowing conditions.",
    related: ["reliability", "research question"], mistakesZh: ["效度不能脱离用途笼统判断。", "两位评分者一致不自动证明分数解释有效。"], mistakesEn: ["Validity must be considered in relation to an interpretation and use.", "Rater agreement alone does not validate the score interpretation."]
  },
  {
    id: "open-assessment-reliability", termZh: "信度", termEn: "reliability", category: "applied-linguistics", articleSlug: "open-language-assessment",
    definitionZh: "在所讨论的测量条件下，结果保持一致的程度。", definitionEn: "The consistency of measurement results under the conditions being considered.",
    plainZh: "换评分者、题目或测量时间时，分数中有多少变化来自测量本身，需要具体检查。", plainEn: "Check how scores behave across raters, items, or occasions rather than assuming the measurement is consistent.",
    exampleZh: "两位教师独立使用同一标准评定同段借书对话，可用于检查评分者之间的一致性。", exampleEn: "Two teachers independently scoring the same borrowing dialogue with shared criteria provide evidence about rater consistency.",
    related: ["validity"], mistakesZh: ["不同类型的信度回答不同问题。", "一致地测错目标仍可能产生稳定分数。"], mistakesEn: ["Different reliability questions require different evidence.", "Consistently measuring the wrong target can still yield stable scores."]
  },
  {
    id: "open-correlation", termZh: "相关", termEn: "correlation", category: "statistics", articleSlug: "open-correlation-and-causation",
    definitionZh: "变量之间共同变化的统计关系；Pearson r 特别描述线性关系。", definitionEn: "A statistical association between variables; Pearson's r specifically describes a linear relationship.",
    plainZh: "观察一个变量较大时另一个通常怎样变化，暂不声称谁造成了谁。", plainEn: "Describe how values tend to vary together before making any claim about what causes what.",
    exampleZh: "虚构课堂中阅读时间较长者分数较高，是正向关系，不能直接说增加阅读必然提分。", exampleEn: "Higher scores among students reporting more reading in a fictional class show a positive association, not guaranteed gains from extra reading.",
    related: ["confounding", "validity"], mistakesZh: ["r 不是每增加一单位会改变多少分。", "r 接近零不排除曲线关系。"], mistakesEn: ["r is not the score change per additional unit.", "An r near zero does not rule out a curved relationship."]
  },
  {
    id: "open-confounding", termZh: "混杂", termEn: "confounding", category: "statistics", articleSlug: "open-correlation-and-causation",
    definitionZh: "其他因素使暴露或处理与结果之间的因果比较受到干扰的情况。", definitionEn: "A situation in which other factors distort a causal comparison between an exposure or treatment and an outcome.",
    plainZh: "两组可能在其他重要方面本就不同，不能把结果差别都算在想研究的因素上。", plainEn: "Groups may already differ in consequential ways, so their outcome difference cannot all be attributed to the factor of interest.",
    exampleZh: "先前语言基础可能同时影响阅读时间和测验分数，使阅读时间的因果作用难以单独识别。", exampleEn: "Prior language knowledge may influence both reading time and test scores, complicating identification of reading time's causal effect.",
    related: ["correlation", "research question"], mistakesZh: ["不是所有第三变量都应盲目加入调整。", "测量到一个潜在混杂因素不等于已解决所有混杂。"], mistakesEn: ["Not every third variable should automatically be adjusted for.", "Measuring one potential confounder does not resolve all confounding."]
  },
  {
    id: "open-token", termZh: "模型 token", termEn: "token", category: "ai", articleSlug: "open-tokens-and-context",
    definitionZh: "分词器按其规则产生、并映射到模型词表编号的文本处理单位。", definitionEn: "A text-processing unit produced by a tokenizer and mapped to a model vocabulary identifier.",
    plainZh: "模型先把文本切成它使用的小块；小块不一定等于一个词或一个汉字。", plainEn: "The model uses pieces of text that need not correspond to one word or one character.",
    exampleZh: "虚构分词器可以把 rereading 切成 re、read、ing；真实切分必须用对应分词器确认。", exampleEn: "A fictional tokenizer might split rereading into re, read, and ing; the actual split must be checked with the relevant tokenizer.",
    related: ["context window", "morpheme"], mistakesZh: ["不能把 token 数直接当词数。", "token 边界不保证是语素边界。"], mistakesEn: ["Token counts are not interchangeable with word counts.", "Token boundaries need not be morpheme boundaries."]
  },
  {
    id: "open-context-window", termZh: "上下文窗口", termEn: "context window", category: "ai", articleSlug: "open-tokens-and-context",
    definitionZh: "模型一次处理能够容纳的上下文范围，通常用 token 数表示。", definitionEn: "The context capacity available to a model in one processing instance, commonly expressed in tokens.",
    plainZh: "一次任务能放进多少材料有上限，还要按实际模型规则为生成内容等留空间。", plainEn: "There is a limit to material available in one task, with space for generation and other content governed by the actual model.",
    exampleZh: "虚构的一千 token 总预算放不下指令一百、材料七百与回答三百。", exampleEn: "A fictional 1,000-token total budget cannot hold 100 tokens of instructions, 700 of material, and a 300-token answer.",
    related: ["token", "context"], mistakesZh: ["上下文容量不等于永久记忆。", "材料装得下不保证模型正确使用所有证据。"], mistakesEn: ["Context capacity is not permanent memory.", "Fitting the material does not guarantee correct use of every detail."]
  }
];
export const openMethods = [
  {
    id: "open-minimal-pair-comparison", titleZh: "最小对立体比较", titleEn: "Minimal-Pair Comparison", articleSlug: "open-sounds-and-phonemes",
    difficultyZh: "入门", difficultyEn: "Beginner",
    questionZh: "这两个声音是否在指定语言变体中区别词？", questionEn: "Do these sounds distinguish words in the specified language variety?",
    dataZh: "注明词义与语言变体的词对、可靠读音记录及必要的语音转写", dataEn: "Word pairs with meanings, variety labels, reliable pronunciations, and relevant phonetic transcriptions",
    tools: ["词对记录表 / Word-pair notes", "IPA 转写 / IPA transcription"],
    useContextZh: "入门音位分析：比较相同位置的一处声音替换，并记录其他声音是否保持相同。", useContextEn: "Introductory phonemic analysis: compare one sound replacement in the same position while checking that surrounding sounds stay constant.",
    limitationZh: "找到最小对立体支持音位对立；未找到不证明没有对立，仍需更广词表与分布证据。", limitationEn: "A minimal pair supports a contrast; failure to find one does not disprove it and calls for broader lexical and distributional evidence."
  },
  {
    id: "open-feedback-revision-trace", titleZh: "反馈—修订对应记录", titleEn: "Feedback-to-Revision Tracking", articleSlug: "open-feedback-and-revision",
    difficultyZh: "入门", difficultyEn: "Beginner",
    questionZh: "每条反馈在下一稿中被怎样处理，目标问题是否解决？", questionEn: "How was each feedback item handled in the next draft, and was its target problem resolved?",
    dataZh: "获准使用的原稿、编号反馈、修订稿与预先定义的判断规则", dataEn: "Authorized original drafts, numbered feedback, revised drafts, and predefined decision rules",
    tools: ["文本对照 / Text comparison", "记录表 / Tracking sheet"],
    useContextZh: "写作课堂与小型观察：分开记录有无相关改动、目标问题是否解决，并保留判断依据。", useContextEn: "Writing classes and small observations: record relevant edits separately from successful resolution and retain supporting text.",
    limitationZh: "条目处理比例不是知识掌握比例；旧稿改对不能直接证明长期学习或反馈的因果效果。", limitationEn: "Item-handling rates are not mastery rates; successful edits do not alone establish lasting learning or a causal feedback effect."
  },
  {
    id: "open-assessment-alignment-check", titleZh: "任务与评分目标对照", titleEn: "Task-and-Criteria Alignment Check", articleSlug: "open-language-assessment",
    difficultyZh: "入门", difficultyEn: "Beginner",
    questionZh: "任务与评分标准是否为预定语言能力和分数用途提供相关证据？", questionEn: "Do the task and scoring criteria provide relevant evidence for the intended language ability and score use?",
    dataZh: "能力目标、任务说明、评分标准、练习表现与评分者判断记录", dataEn: "Ability goals, task instructions, scoring criteria, practice performances, and rater judgments",
    tools: ["评分标准表 / Scoring rubric", "目标对照表 / Alignment notes"],
    useContextZh: "课堂测评准备：把每个目标对应到可观察行为与评分条目，讨论分歧并检查无关知识负担。", useContextEn: "Classroom assessment preparation: connect goals to observable behavior and criteria, discuss disagreements, and check irrelevant knowledge demands.",
    limitationZh: "对照检查只能发现明显不匹配；不能替代正式效度论证、信度研究或等级关联证据。", limitationEn: "An alignment check can identify obvious mismatches but cannot replace validation, reliability studies, or evidence linking scores to proficiency levels."
  }
];
