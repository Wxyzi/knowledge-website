import { ListChecks } from "lucide-react";
import { practiceQuestions } from "@/data/practiceQuestions";
import PracticeWorkbench from "@/components/PracticeWorkbench";

export const metadata = { title: "情境练习 | 译研知识库", description: "用八个小情境练习语言、翻译、语料、统计与 AI 判断，选择答案后查看解释与相关笔记。" };

export default async function PracticePage({ searchParams }) {
  const sp = await searchParams;
  const lang = sp?.lang === "en" ? "en" : "zh";
  const isZh = lang === "zh";
  const start = Math.max(0, practiceQuestions.findIndex(item => item.id === sp?.exercise));
  return (
    <div className="practice-page handbook-practice" lang={isZh ? "zh-CN" : "en"}>
      <header className="practice-intro">
        <div>
          <span className="exercise-label"><ListChecks size={17} aria-hidden="true" />{isZh ? "PRACTICE" : "情境练习"}</span>
          <h1>{isZh ? "情境练习" : "Practice"}</h1>
          <p>{isZh ? "选出你认为最有依据的判断，再对照解析和笔记。" : "Choose the best-supported answer, then explore the reasoning and the related note."}</p>
        </div>
      </header>
      <PracticeWorkbench key={start} questions={practiceQuestions} lang={lang} start={start} />
      <p className="exercise-privacy">{isZh ? "练习均为教学示例，不计时。答案仅保留在当前页面，刷新或离开后重置。" : "These examples are for practice. There is no timer. Answers reset when you refresh or leave this page."}</p>
    </div>
  );
}
