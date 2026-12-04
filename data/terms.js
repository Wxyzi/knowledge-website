import { openTerms as methodTerms } from "./openLearning/methods.js";
import { openTerms as languageTerms } from "./openLearning/language.js";
import { openTerms as translationTerms } from "./openLearning/translation.js";

export const terms = [
  { id: "sample-question", termZh: "研究问题", termEn: "research question", category: "methods", articleSlug: "sample-research-question",
    definitionZh: "说明研究希望回答什么的具体问句。", definitionEn: "A specific question that states what a study seeks to answer.",
    plainZh: "把好奇心变成一句可以用材料回答的话。问题要说清你观察谁、什么情境，以及想知道的现象。",
    plainEn: "Turn your curiosity into a question that evidence can answer. Identify the people or materials, the setting, and the phenomenon you want to examine.",
    exampleZh: "把‘我想研究英语写作’改成‘这次作业中，学生修改了哪些教师标出的动词错误？’，就能开始列出需要保存的反馈与作文。",
    exampleEn: "Instead of asking about English writing in general, ask which teacher-marked verb errors students revised in one assignment. You can then identify the feedback and drafts needed.",
    related: ["evidence"], mistakesZh: ["兴趣不等于可回答的问题。"], mistakesEn: ["An interest is not yet an answerable question."] },
  { id: "sample-evidence", termZh: "证据记录", termEn: "evidence note", category: "corpus", articleSlug: "sample-evidence-note",
    definitionZh: "把材料来源、观察和解释分别保存的记录。", definitionEn: "A record separating the source, observation, and interpretation.",
    plainZh: "给自己的判断留一条能回去检查的线索，分开写下材料在哪里、实际看到了什么，以及你怎样理解它。",
    plainEn: "Leave a trail that lets you check a claim later. Separate where the material came from, what you observed, and how you interpreted it.",
    exampleZh: "读到一条学生访谈时，先记访谈编号和原话，再写‘学生提到时间不够’这一观察；‘任务压力很大’则另列为需要更多材料支持的解释。",
    exampleEn: "For an interview excerpt, record its identifier and wording, then note that the student mentioned limited time. Keep high task pressure as a separate interpretation requiring more evidence.",
    related: ["research question"], mistakesZh: ["观察与解释需要区分。"], mistakesEn: ["Distinguish an observation from an interpretation."] },
  ...methodTerms, ...languageTerms, ...translationTerms
];

export function getTermsByArticleSlug(slug) { return terms.filter(item => item.articleSlug === slug); }
