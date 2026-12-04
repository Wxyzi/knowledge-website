export const openTerms = [
  {
    id: "open-translation-brief", termZh: "翻译任务说明", termEn: "translation brief", category: "translation-tech", articleSlug: "open-translation-brief",
    definitionZh: "说明译文用途、目标读者、使用情境和交付要求的任务约定。", definitionEn: "An agreement specifying a translation's purpose, audience, context, and delivery requirements.",
    plainZh: "先讲清楚译给谁看、拿来做什么、完成后怎样检查。", exampleZh: "教学例：展览通知面向首次来校的交换生，楼名须用确认的英文名称。",
    plainEn: "Agree who will read it, what it should help them do, and how to check it.", exampleEn: "Teaching example: an exhibition notice is for first-time exchange visitors and requires an approved English building name.",
    related: ["target audience", "termbase"], mistakesZh: ["任务说明不授权译者添加未核实的事实。", "用途明确仍不能替代领域知识。"], mistakesEn: ["A brief does not authorize unverified facts.", "A clear purpose does not replace subject expertise."]
  },
  {
    id: "open-target-audience", termZh: "目标读者", termEn: "target audience", category: "translation-tech", articleSlug: "open-translation-brief",
    definitionZh: "译文预期服务的读者群体，其相关知识、需求与阅读情境影响表达选择。", definitionEn: "The intended readers whose relevant knowledge, needs, and reading circumstances inform translation choices.",
    plainZh: "不是笼统说外国人，而是说明读者已经知道什么、还需要什么。", exampleZh: "教学例：不熟悉校园的访问者需要可识别的地点名称，校内员工未必需要同样说明。",
    plainEn: "Specify what readers know and need, instead of using a broad label such as foreigners.", exampleEn: "Teaching example: unfamiliar visitors need identifiable locations that campus staff may already know.",
    related: ["translation brief", "coherence"], mistakesZh: ["国籍不能直接代表语言水平。", "适应读者不等于改变原文事实。"], mistakesEn: ["Nationality does not determine language proficiency.", "Adapting to readers does not permit changing facts."]
  },
  {
    id: "open-translation-memory", termZh: "翻译记忆", termEn: "translation memory", category: "translation-tech", articleSlug: "open-translation-memory-and-terms",
    definitionZh: "保存源文与译文对应句段、支持相同或相似内容复用的资源。", definitionEn: "A resource of paired source and target segments for reusing identical or similar material.",
    plainZh: "把以前译过的句段存起来，供新任务参考。", exampleZh: "教学例：旧句是周五前必须归还，新句是否定要求，复用旧译文时必须改正。",
    plainEn: "Keep previous translated passages available as references for a new task.", exampleEn: "Teaching example: an old return-before-Friday rule must be revised when the new rule forbids return before Friday.",
    related: ["termbase", "post-editing"], mistakesZh: ["匹配相似度不是正确概率。", "旧译文可能有错误或不适用于新语境。"], mistakesEn: ["A match score is not a correctness probability.", "A previous translation may be wrong or unsuitable for a new context."]
  },
  {
    id: "open-termbase", termZh: "术语库", termEn: "termbase", category: "translation-tech", articleSlug: "open-translation-memory-and-terms",
    definitionZh: "围绕特定概念组织名称及领域、来源、用法等信息的结构化资源。", definitionEn: "A structured resource connecting concepts with terms, domains, sources, and usage information.",
    plainZh: "记录这个项目里某个东西叫什么，以及为什么这样叫。", exampleZh: "教学例：把设备借用单的确认译名、适用领域和例句放在同一条记录中。",
    plainEn: "Record what a concept is called in this project and why that name applies.", exampleEn: "Teaching example: store the approved name for an equipment loan form with its domain and an example.",
    related: ["translation memory", "translation brief"], mistakesZh: ["同一个词在不同领域可能代表不同概念。", "没有来源和适用语境的词对不足以指导所有任务。"], mistakesEn: ["The same word may represent different concepts across domains.", "A term pair without source or context cannot guide every task."]
  },
  {
    id: "open-post-editing", termZh: "译后编辑", termEn: "post-editing", category: "translation-tech", articleSlug: "open-post-editing-checklist",
    definitionZh: "检查和修改机器翻译输出，使其满足事先约定的用途与质量要求。", definitionEn: "Reviewing and revising machine translation to meet an agreed purpose and quality requirements.",
    plainZh: "拿原文和任务要求检查机器初稿，再修正有问题的地方。", exampleZh: "教学例：机器漏掉未满十八岁的未满，应先修正年龄范围。",
    plainEn: "Check a machine draft against the source and task requirements, then correct problems.", exampleEn: "Teaching example: correct an age condition when a draft omits under from under eighteen.",
    related: ["error severity", "translation brief"], mistakesZh: ["只读译文容易漏掉意义错误。", "流畅不等于可以交付。"], mistakesEn: ["Reading only the target text can miss meaning errors.", "Fluency does not establish readiness for delivery."]
  },
  {
    id: "open-error-severity", termZh: "错误严重程度", termEn: "error severity", category: "translation-tech", articleSlug: "open-post-editing-checklist",
    definitionZh: "依据错误对理解、行动和约定用途的影响作出的重要性判断。", definitionEn: "A judgment of an error's importance based on its consequences for understanding, action, and intended use.",
    plainZh: "先判断这个错误会让读者做错什么，再安排修改顺序。", exampleZh: "教学例：把可退押金写成不退费用，比连接词不自然更直接改变读者理解。",
    plainEn: "Ask what a reader could misunderstand or do incorrectly before prioritizing a correction.", exampleEn: "Teaching example: describing a refundable deposit as a non-refundable fee matters more than an awkward connective.",
    related: ["post-editing", "scoring rubric"], mistakesZh: ["错误字数少不代表影响小。", "严重程度要结合用途，不能只凭个人语感。"], mistakesEn: ["A short error can have a large consequence.", "Severity depends on intended use, not personal stylistic preference alone."]
  },
  {
    id: "open-cohesion", termZh: "衔接", termEn: "cohesion", category: "discourse-analysis", articleSlug: "open-cohesion-and-coherence",
    definitionZh: "通过指代、重复、连接词等语言手段形成的文本内部联系。", definitionEn: "Textual connections formed through reference, repetition, connectives, and other linguistic devices.",
    plainZh: "看得见的语言线索把前后的词句接起来。", exampleZh: "教学例：新增座位经常坐满中的新增座位，承接前句介绍的二十个座位。",
    plainEn: "Visible language cues link words and sentences across a text.", exampleEn: "Teaching example: the added seats refers back to twenty seats introduced in the preceding sentence.",
    related: ["coherence", "stance"], mistakesZh: ["连接词多不表示推理充分。", "代词的对象不明确会妨碍理解。"], mistakesEn: ["More connectives do not establish sound reasoning.", "An unclear referent can obstruct understanding."]
  },
  {
    id: "open-coherence", termZh: "连贯", termEn: "coherence", category: "discourse-analysis", articleSlug: "open-cohesion-and-coherence",
    definitionZh: "文本内容在具体语境中能够被理解为有组织、有关系的整体。", definitionEn: "The intelligible organization and relationships of a text's ideas within a context.",
    plainZh: "读者能理解这些句子为什么放在一起、意思怎样往前走。", exampleZh: "教学例：新增座位经常坐满，可以支持讨论该时段需求，不能直接推出线上课程偏好。",
    plainEn: "Readers can understand why the sentences belong together and how the ideas develop.", exampleEn: "Teaching example: occupied new seats support a discussion of demand at that time, not an immediate claim about online-course preferences.",
    related: ["cohesion", "target audience"], mistakesZh: ["删除因此并不自动补好缺失的关系。", "读者背景和文体会影响连贯判断。"], mistakesEn: ["Deleting therefore does not automatically repair a missing relationship.", "Audience knowledge and genre affect coherence judgments."]
  },
  {
    id: "open-stance", termZh: "立场", termEn: "stance", category: "discourse-analysis", articleSlug: "open-stance-and-evidence",
    definitionZh: "作者通过语言表达的确信程度、评价与对命题的责任位置。", definitionEn: "A writer's expressed confidence, evaluation, and responsibility toward a proposition.",
    plainZh: "除了说什么，还看作者把话说得多确定、怎样评价。", exampleZh: "教学例：问卷记录八人偏好某种反馈，与问卷证明该反馈有效，承诺的内容和强度不同。",
    plainEn: "Examine how firmly a writer commits to a statement and how they evaluate it.", exampleEn: "Teaching example: reporting eight preferences commits to something different from claiming that a survey proves effectiveness.",
    related: ["hedging", "grounding"], mistakesZh: ["引用别人的说法不表示自己验证过。", "单个词不能脱离上下文决定作者立场。"], mistakesEn: ["Citing someone does not mean independently verifying their claim.", "A single word cannot determine stance outside its context."]
  },
  {
    id: "open-hedging", termZh: "模糊限制语", termEn: "hedging", category: "discourse-analysis", articleSlug: "open-stance-and-evidence",
    definitionZh: "用于降低命题承诺强度或限制其适用范围的语言表达。", definitionEn: "Language that reduces commitment to a proposition or limits its scope.",
    plainZh: "让说法的力度与已有材料相称，而不是把每句话都写得含糊。", exampleZh: "教学例：限定为本次志愿回答者中的多数，比直接说所有学生更符合小问卷的范围。",
    plainEn: "Match a claim's strength to the evidence rather than making every sentence vague.", exampleEn: "Teaching example: most volunteer respondents in this survey has a narrower scope than all students.",
    related: ["stance", "scoring rubric"], mistakesZh: ["加可能不能替代缺失的测量和比较。", "明确的记录不需要无理由地弱化。"], mistakesEn: ["Adding may cannot replace missing measurement or comparison.", "An explicit record does not need arbitrary weakening."]
  },
  {
    id: "open-framing", termZh: "框架", termEn: "framing", category: "discourse-analysis", articleSlug: "open-framing-comparison",
    definitionZh: "通过选择和突出事件的某些方面，组织问题、原因、评价或应对方式的呈现。", definitionEn: "Selecting and emphasizing aspects of an event to organize its problems, causes, evaluations, or remedies.",
    plainZh: "同一件事被讲成什么问题，读者就更容易注意相应的解释。", exampleZh: "教学例：可重复使用餐盒可以被写成包装废物问题，也可以被写成押金负担问题。",
    plainEn: "How an issue is presented makes particular explanations easier to notice.", exampleEn: "Teaching example: reusable containers can be discussed through packaging waste or the burden of a deposit.",
    related: ["salience", "stance"], mistakesZh: ["框架不同不等于一方必然造假。", "文本分析不能直接证明作者意图或读者效果。"], mistakesEn: ["Different framing does not establish that one account is false.", "Text analysis alone cannot establish author intention or audience effects."]
  },
  {
    id: "open-salience", termZh: "显著性", termEn: "salience", category: "discourse-analysis", articleSlug: "open-framing-comparison",
    definitionZh: "某方面因位置、强调或重复等安排而更容易被注意的程度。", definitionEn: "The prominence of an aspect through placement, emphasis, repetition, or related textual choices.",
    plainZh: "看什么被放到读者更容易看到和记住的位置。", exampleZh: "教学例：标题突出押金，而环境收益只在末段提到，两者获得的呈现位置不同。",
    plainEn: "Look at what receives a position that readers are more likely to notice.", exampleEn: "Teaching example: a deposit in the headline receives different prominence from environmental benefits mentioned at the end.",
    related: ["framing", "cohesion"], mistakesZh: ["词频高不一定意味着分析上最重要。", "一次关键引语也可能十分突出。"], mistakesEn: ["A high word count does not necessarily establish analytical importance.", "A single central quotation can be highly prominent."]
  },
  {
    id: "open-rag", termZh: "检索增强生成", termEn: "retrieval-augmented generation", category: "ai", articleSlug: "open-grounded-ai-answers",
    definitionZh: "把检索到的外部材料与语言生成过程结合的一类方法。", definitionEn: "A family of methods combining retrieved external material with language generation.",
    plainZh: "先找与问题有关的材料，再结合材料组织回答。", exampleZh: "教学例：回答借阅问题前查找图书馆规则，但仍需区分普通图书与参考书条款。",
    plainEn: "Retrieve relevant material and use it when composing an answer.", exampleEn: "Teaching example: retrieve library rules before answering, while still distinguishing ordinary books from reference books.",
    related: ["grounding", "evaluation set"], mistakesZh: ["找到相关材料不保证回答正确。", "检索结果可能过期、缺失或不适用于问题。"], mistakesEn: ["Relevant retrieved material does not guarantee a correct answer.", "Retrieved sources may be outdated, incomplete, or inapplicable."]
  },
  {
    id: "open-grounding", termZh: "材料依据", termEn: "grounding", category: "ai", articleSlug: "open-grounded-ai-answers",
    definitionZh: "本文指回答中的具体主张能够获得指定材料支持的关系。", definitionEn: "Here, the relationship in which designated material supports a specific claim in an answer.",
    plainZh: "逐句找出这份材料到底支持回答中的哪一个说法。", exampleZh: "教学例：普通图书可借十四天不能支持参考书也可带回家十四天。",
    plainEn: "Identify precisely which statement the supplied material supports.", exampleEn: "Teaching example: a fourteen-day ordinary-book rule does not support taking reference books home for fourteen days.",
    related: ["retrieval-augmented generation", "scoring rubric"], mistakesZh: ["有链接不等于链接支持主张。", "材料未说明与现实中必定为假是两种判断。"], mistakesEn: ["A link does not establish support for a claim.", "Not addressed by the material differs from necessarily false in the world."]
  },
  {
    id: "open-evaluation-set", termZh: "评估集", termEn: "evaluation set", category: "ai", articleSlug: "open-ai-output-evaluation",
    definitionZh: "按评估目的选择的一组任务、输入材料和相应判断依据。", definitionEn: "Tasks, input materials, and judgment references selected for an evaluation purpose.",
    plainZh: "提前准备一组能检查实际需要的题目，而不是只看一个好答案。", exampleZh: "教学例：十道图书馆题包括直接问答、类别区分、缺失信息和旧规则。",
    plainEn: "Prepare questions that test the intended use instead of relying on one successful answer.", exampleEn: "Teaching example: ten library questions cover direct answers, category distinctions, missing information, and an old rule.",
    related: ["scoring rubric", "grounding"], mistakesZh: ["十题得分不能直接代表所有日常任务。", "用于反复调试的题目不能充当全新检查。"], mistakesEn: ["A ten-question score does not represent all everyday tasks.", "Repeated tuning questions do not provide a fresh check."]
  },
  {
    id: "open-scoring-rubric", termZh: "评分规则", termEn: "scoring rubric", category: "ai", articleSlug: "open-ai-output-evaluation",
    definitionZh: "事先规定评价维度、合格条件和边界案例的判断规则。", definitionEn: "Predefined rules specifying evaluation dimensions, acceptable performance, and boundary cases.",
    plainZh: "先说清楚怎样才算答对或可用，再看结果。", exampleZh: "教学例：材料没有罚款信息时，明确说明不足可以合格，猜金额不能合格。",
    plainEn: "Define what counts as correct or usable before examining the output.", exampleEn: "Teaching example: acknowledging an unspecified fine can pass, while inventing an amount cannot.",
    related: ["evaluation set", "error severity"], mistakesZh: ["不能用流畅分数抵消关键事实错误。", "看完结果再改规则会妨碍公平比较。"], mistakesEn: ["Fluency must not cancel a critical factual error.", "Changing rules after viewing results undermines fair comparison."]
  }
];

export const openMethods = [
  {
    id: "open-post-editing-review", titleZh: "分层检查译后编辑", titleEn: "Layered Post-editing Review", articleSlug: "open-post-editing-checklist",
    difficultyZh: "入门", difficultyEn: "Beginner",
    questionZh: "机器初稿是否保留了原文的关键条件，并满足这次用途？", questionEn: "Does a machine draft preserve critical conditions and meet this task's purpose?",
    dataZh: "自编或获授权的原文、候选译文、任务说明与已确认术语", dataEn: "Invented or authorized source text, candidate translation, brief, and approved terms",
    tools: ["Spreadsheet", "Text editor"],
    useContextZh: "先对照意义，再查术语与数字，最后检查可读性；保留每次修改的理由。", useContextEn: "Compare meaning, check terminology and numbers, then review readability; preserve reasons for changes.",
    limitationZh: "清单无法替代语言与领域能力；缺少原文或依据时必须标记不确定项。", limitationEn: "A checklist cannot replace language or subject expertise; missing evidence requires explicit uncertainty."
  },
  {
    id: "open-framing-comparison", titleZh: "同事件文本框架比较", titleEn: "Same-event Framing Comparison", articleSlug: "open-framing-comparison",
    difficultyZh: "入门", difficultyEn: "Beginner",
    questionZh: "讨论同一事件的文本分别突出什么问题和解决办法？", questionEn: "Which problems and remedies do texts about the same event emphasize?",
    dataZh: "同事件、相近时期的获授权文本及来源日期，或自编教学段落", dataEn: "Authorized texts about the same event from a comparable period with source dates, or invented teaching passages",
    tools: ["Spreadsheet", "Markdown"],
    useContextZh: "确定标题、段落或整篇的比较单位，记录原句、问题定义、原因和建议，保留反例。", useContextEn: "Define the unit, record quotations, problem definitions, causes, and remedies, and retain counterexamples.",
    limitationZh: "文本呈现不能直接证明作者意图或读者受到的影响；原文缺失的功能记为未明确。", limitationEn: "Textual presentation alone cannot establish intention or audience effects; mark absent functions as unstated."
  },
  {
    id: "open-claim-evidence-check", titleZh: "AI 主张与材料逐项核对", titleEn: "Claim-by-claim Grounding Check", articleSlug: "open-grounded-ai-answers",
    difficultyZh: "入门", difficultyEn: "Beginner",
    questionZh: "答案中的每个关键说法是否由指定材料支持？", questionEn: "Does designated material support each consequential claim in an answer?",
    dataZh: "问题、候选答案、可核对的材料及其日期版本；可全部使用自编教学材料", dataEn: "Question, candidate answer, checkable source material, and source dates or versions; all may be invented for teaching",
    tools: ["Spreadsheet", "Text editor"],
    useContextZh: "拆分主张并标记支持、冲突或未说明，记录对应位置；不要求连接模型服务。", useContextEn: "Split claims, mark supported, contradicted, or not addressed, and record locations; no model service is required.",
    limitationZh: "忠实于材料不保证材料当前有效；缺少支持不等于现实中必定为假。", limitationEn: "Faithfulness does not establish that sources remain applicable; missing support does not prove real-world falsity."
  }
];
