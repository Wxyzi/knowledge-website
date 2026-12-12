import Link from "next/link";
import { connection } from "next/server";
import { ArrowRight, BookOpen, Heart, Route, Tags, ChartNoAxesColumn, MessageCircleMore, PencilLine, ArrowUpRight } from "lucide-react";
import { getAllArticles } from "@/lib/markdown";
import { getNoteFeeds } from "@/lib/noteRecommendations";
import { getAiProviderConfig } from "@/lib/aiProvider";
import { categories } from "@/lib/categories";
import { learningPaths } from "@/data/learningPaths";
import { terms } from "@/data/terms";
import { researchMethods } from "@/data/researchMethods";
import SiteSearchAssistant from "@/components/SiteSearchAssistant";
import HandbookLookup from "@/components/HandbookLookup";
import HandbookWord from "@/components/HandbookWord";
import { practiceQuestions } from "@/data/practiceQuestions";
import KnowledgeExplorer from "@/components/KnowledgeExplorer";
import { openLearningTracks } from "@/data/openLearning/catalog";
import { isDemoRequestAllowed } from "@/lib/demoAccess";

export default async function HomePage({ searchParams }) {
  await connection();
  const sp = await searchParams;
  const lang = sp?.lang === "en" ? "en" : "zh";
  const isZh = lang === "zh";
  const articles = getAllArticles();
  const readOnlyDemo = isDemoRequestAllowed("/", "GET");
  const categoryOrder = ["corpus", "applied-linguistics", "statistics", "discourse-analysis", "translation-tech", "linguistics", "ai", "methods"];
  const fields = categoryOrder.map((id) => {
    const category = categories.find((item) => item.id === id);
    return { id, title: isZh ? category.zh : category.en, count: articles.filter((article) => article.category === id).length };
  });
  const feeds = getNoteFeeds(articles, categoryOrder);
  const toNote = (article) => ({
    slug: article.slug, titleZh: article.titleZh, titleEn: article.titleEn,
    summaryZh: article.summaryZh, summaryEn: article.summaryEn, category: article.category,
    readingTimeZh: article.readingTimeZh, readingTimeEn: article.readingTimeEn,
    levelZh: article.levelZh, levelEn: article.levelEn, date: article.date, tags: article.tags, author: article.author
  });
  const resources = [
    [BookOpen, "知识笔记", "Notes", articles.length, "/articles"],
    [Tags, "术语表", "Terms", terms.length, "/terms"],
    [Route, "学习路径", "Paths", learningPaths.length, "/paths?type=all"],
    [ChartNoAxesColumn, "研究方法", "Methods", researchMethods.length, "/methods"],
    [PencilLine, "情境练习", "Practice", practiceQuestions.length, "/practice"]
  ];
  const day = Math.floor(Date.now() / 86400000);
  const exercise = practiceQuestions[day % practiceQuestions.length];
  const dates = new Intl.DateTimeFormat(isZh ? "zh-CN" : "en-US", { month: "short", day: "numeric", timeZone: "UTC" });
  const entries = Array.from({ length: Math.min(terms.length, 7) }, (_, i) => {
    const term = terms[(day - i) % terms.length];
    const date = new Date((day - i) * 86400000);
    return {
      date: date.toISOString().slice(0, 10), label: dates.format(date),
      title: isZh ? term.termZh : term.termEn, other: isZh ? term.termEn : term.termZh,
      plain: isZh ? term.plainZh : term.plainEn,
      example: isZh ? term.exampleZh.replace(/^教学示?例[：:]\s*/, "") : term.exampleEn.replace(/^Teaching example:\s*/i, ""),
      slug: term.articleSlug
    };
  });
  const query = String(sp?.q || "").trim();
  const aiAvailable = !readOnlyDemo && getAiProviderConfig().hasApiKey;
  return (
    <div className="handbook-home" lang={isZh ? "zh-CN" : "en"}>
      <section className="handbook-mast" aria-labelledby="handbook-title">
        <div className="handbook-view" aria-hidden="true" />
        <div className="handbook-heading">
          <p>{isZh ? "外语研究 · 开放学习手册" : "Language research · Open handbook"}</p>
          <h1 id="handbook-title">{isZh ? "译研知识库" : "Yiyan Knowledge Base"}</h1>
          <div lang={isZh ? "en" : "zh-CN"}>{isZh ? "Language & Translation Studies" : "译研知识库"}</div>
        </div>
        <div id="smart-search">
          {aiAvailable
            ? <SiteSearchAssistant lang={lang} initialQuery={query} aiAvailable variant="home" />
            : <HandbookLookup lang={lang} initialQuery={query} />}
        </div>
      </section>
      <nav className="handbook-shelf" aria-label={isZh ? "学习资源" : "Learning resources"}>
        {resources.map(([Icon, cn, en, count, path]) => (
          <Link key={path} href={path + (path.includes("?") ? "&" : "?") + "lang=" + lang}>
            <span><Icon size={23} strokeWidth={1.7} aria-hidden="true" /></span>
            <strong>{isZh ? cn : en}</strong><small>{count}</small>
          </Link>
        ))}
      </nav>
      <div className="handbook-edition">
        <HandbookWord entries={entries} lang={lang} />
        {exercise && <section className="edition-task">
          <header className="edition-heading">
            <h2><PencilLine size={19} />{isZh ? "情境练习" : "Try an exercise"}</h2>
            <Link href={`/practice?lang=${lang}`}>{isZh ? "全部练习" : "All exercises"}<ArrowRight size={15} /></Link>
          </header>
          <Link className="edition-prompt" href={`/practice?exercise=${exercise.id}&lang=${lang}`}>
            <h3>{isZh ? exercise.titleZh : exercise.titleEn}</h3>
            <p>{isZh ? exercise.promptZh : exercise.promptEn}</p>
            <span>{isZh ? "选择答案" : "Choose an answer"} <ArrowRight size={16} /></span>
          </Link>
        </section>}
      </div>
      <section className="handbook-tracks" aria-labelledby="track-title">
        <header className="edition-heading">
          <h2 id="track-title"><Route size={20} />{isZh ? "学习方向" : "Learning paths"}</h2>
          <Link href={`/paths?type=all&lang=${lang}`}>{isZh ? "查看全部路径" : "View all paths"}<ArrowRight size={16}/></Link>
        </header>
        <div className="handbook-tracks-row">
          {openLearningTracks.map((track, index) => (
            <Link key={track.category} href={`/paths?identity=open-${track.category}&type=all&lang=${lang}`}>
              <span>{String(index + 1).padStart(2, "0")}<ArrowUpRight size={18} /></span>
              <h3>{isZh ? track.titleZh : track.titleEn}</h3>
              <p>{isZh ? track.descriptionZh : track.descriptionEn}</p>
              <small>{isZh ? `${track.articles.length} 篇入门笔记` : `${track.articles.length} short notes`}</small>
            </Link>
          ))}
        </div>
      </section>
      <KnowledgeExplorer fields={fields} articles={feeds.recommended.map(toNote)} recentArticles={feeds.recent.map(toNote)} lang={lang} readOnlyDemo={readOnlyDemo} />
      {!readOnlyDemo && <div className="notes-community-links">
        <Link href={`/discussions?lang=${lang}`}><MessageCircleMore size={18} />{isZh ? "讨论广场" : "Discussions"}<ArrowRight size={16} /></Link>
        <Link href={`/favorites?lang=${lang}`}><Heart size={18} />{isZh ? "我的收藏" : "Saved notes"}<ArrowRight size={16} /></Link>
      </div>}
    </div>
  );
}
