import Link from "next/link";
import { connection } from "next/server";
import { ArrowRight, BookOpen, Heart, Route, Tags, Wrench, MessageCircleMore } from "lucide-react";
import { getAllArticles } from "@/lib/markdown";
import { getNoteFeeds } from "@/lib/noteRecommendations";
import { getAiProviderConfig } from "@/lib/aiProvider";
import { categories } from "@/lib/categories";
import { learningPaths } from "@/data/learningPaths";
import { terms } from "@/data/terms";
import { researchMethods } from "@/data/researchMethods";
import SiteSearchAssistant from "@/components/SiteSearchAssistant";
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
  const featuredTracks = ["linguistics", "corpus", "translation-tech", "ai"].map(category => openLearningTracks.find(track => track.category === category));
  const categoryOrder = ["corpus", "applied-linguistics", "statistics", "discourse-analysis", "translation-tech", "linguistics", "ai", "methods"];
  const fields = categoryOrder.map((id) => {
    const category = categories.find((item) => item.id === id);
    return { id, title: isZh ? category.zh : category.en, emoji: category.emoji, count: articles.filter((article) => article.category === id).length };
  });
  const feeds = getNoteFeeds(articles, categoryOrder);
  const toNote = (article) => ({
    slug: article.slug, titleZh: article.titleZh, titleEn: article.titleEn,
    summaryZh: article.summaryZh, summaryEn: article.summaryEn, category: article.category,
    readingTimeZh: article.readingTimeZh, readingTimeEn: article.readingTimeEn,
    levelZh: article.levelZh, levelEn: article.levelEn, date: article.date, tags: article.tags, author: article.author
  });
  const resources = [
    { icon: BookOpen, zh: "知识文章", en: "Articles", count: articles.length, path: "/articles" },
    { icon: Route, zh: "学习路径", en: "Paths", count: learningPaths.length, path: "/paths" },
    { icon: Tags, zh: "核心术语", en: "Terms", count: terms.length, path: "/terms" },
    { icon: Wrench, zh: "研究方法", en: "Methods", count: researchMethods.length, path: "/methods" }
  ];
  return (
    <div className="notes-home">
      <section className="open-learning-hero" aria-labelledby="open-learning-title">
        <div><p className="open-eyebrow">{isZh ? "译研 · 开放学习手册" : "Yiyan · An open learning handbook"}</p><h1 id="open-learning-title">{isZh ? "把外语研究，学得更明白。" : "Make sense of language research."}</h1><p className="open-hero-description">{isZh ? "从一个词、一个例子、一个小问题开始。用双语笔记理解概念，再把理解变成可以动手完成的练习。" : "Start with a word, an example, or a small question. Understand concepts through bilingual notes, then put them into practice."}</p><div className="open-hero-actions"><Link className="primary-button" href={`/paths?type=all&lang=${lang}`}>{isZh ? "选择学习路径" : "Choose a learning path"}<ArrowRight size={17} /></Link><Link className="secondary-button" href={`/practice?lang=${lang}`}>{isZh ? "先做一个小练习" : "Try a short exercise"}</Link></div></div>
        <aside className="open-learning-note"><BookOpen size={26} /><h2>{isZh ? "每次读懂一点，再往前一步。" : "Understand a little. Take the next step."}</h2><ol><li><strong>{isZh ? "看解释" : "Understand"}</strong><span>{isZh ? "先用自己的话说出概念。" : "Explain a concept in your own words."}</span></li><li><strong>{isZh ? "读例子" : "Connect"}</strong><span>{isZh ? "把术语放回具体情境。" : "Connect a term to a concrete situation."}</span></li><li><strong>{isZh ? "动手试" : "Practice"}</strong><span>{isZh ? "检查判断，也检查证据。" : "Check your reasoning and the evidence."}</span></li></ol></aside>
      </section>
      <section className="open-track-section" aria-labelledby="open-track-title"><div className="open-section-heading"><div><p className="open-eyebrow">{isZh ? "从你的兴趣出发" : "Start with your curiosity"}</p><h2 id="open-track-title">{isZh ? "选一条路，慢慢读进去。" : "Pick a path and find your way in."}</h2></div><Link className="text-link" href={`/paths?type=all&lang=${lang}`}>{isZh ? "查看全部方向" : "Explore all paths"}<ArrowRight size={16} /></Link></div><div className="open-track-grid">{featuredTracks.map(track => <Link className="open-track-card" key={track.category} href={`/paths?identity=open-${track.category}&type=all&lang=${lang}`}><span className="open-track-length">{isZh ? `${track.articles.length} 篇入门笔记` : `${track.articles.length} short notes`}</span><h3>{isZh ? track.titleZh : track.titleEn}</h3><p>{isZh ? track.descriptionZh : track.descriptionEn}</p><span className="text-link">{isZh ? "开始探索" : "Start exploring"}<ArrowRight size={16} /></span></Link>)}</div></section>
      <section className="journal-search notes-search" id="smart-search" aria-label={isZh ? "智能检索" : "Research search"}>
        <SiteSearchAssistant lang={lang} initialQuery={String(sp?.q || "").trim()} aiAvailable={getAiProviderConfig().hasApiKey} variant="home" />
      </section>
      <KnowledgeExplorer fields={fields} articles={feeds.recommended.map(toNote)} recentArticles={feeds.recent.map(toNote)} lang={lang} />
      <section className="notes-library" aria-labelledby="notes-library-title">
        <h2 id="notes-library-title">{isZh ? "把兴趣读成体系" : "Turn curiosity into understanding"}</h2>
        <div className="notes-library-links">{resources.map(({ icon: Icon, zh, en, count, path }) => <Link key={path} href={`${path}?lang=${lang}`}><Icon size={22} /><span>{isZh ? zh : en}<small>{count.toLocaleString("en-US")}</small></span><ArrowRight size={17} /></Link>)}</div>
        <div className="notes-community-links"><Link href={`/practice?lang=${lang}`}><BookOpen size={18} />{isZh ? "用小练习检验理解" : "Test your understanding with an exercise"}<ArrowRight size={16} /></Link><Link href={`/terms?lang=${lang}`}><Tags size={18} />{isZh ? "从白话解释查起" : "Look up a plain explanation"}<ArrowRight size={16} /></Link></div>
        {!readOnlyDemo && <div className="notes-community-links"><Link href={`/discussions?lang=${lang}`}><MessageCircleMore size={18} />{isZh ? "去讨论广场聊一聊" : "Join a knowledge discussion"}<ArrowRight size={16} /></Link><Link href={`/favorites?lang=${lang}`}><Heart size={18} />{isZh ? "回到我的收藏" : "Return to saved reading"}<ArrowRight size={16} /></Link></div>}
      </section>
    </div>
  );
}
