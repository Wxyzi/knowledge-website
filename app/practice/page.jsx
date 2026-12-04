import { practiceQuestions } from "@/data/practiceQuestions";
import PracticeWorkbench from "@/components/PracticeWorkbench";

export const metadata = { title: "动手练习 | 译研知识库", description: "用八个小情境练习语言、翻译、语料、统计与AI判断，选择答案后查看解释与相关笔记。" };

export default async function PracticePage({ searchParams }) {
  const sp = await searchParams;
  const lang = sp?.lang === "en" ? "en" : "zh";
  const isZh = lang === "zh";
  return <div className="practice-page">
    <header className="practice-intro"><p className="open-eyebrow">{isZh ? "从理解到应用" : "From understanding to application"}</p><h1>{isZh ? "用一个小例子，试试你的理解。" : "Try your understanding on a small example."}</h1><p>{isZh ? "八个情境，没有计时。先作出判断，再看解析，最后回到笔记继续学习。" : "Eight situations, with no timer. Make a judgment, read the explanation, and return to the notes to learn more."}</p><small>{isZh ? "题目均为教学示意。当前练习记录在刷新或离开页面后会重置。" : "All situations are illustrative. Exercise progress resets when you refresh or leave this page."}</small></header>
    <PracticeWorkbench questions={practiceQuestions} lang={lang} />
  </div>;
}
