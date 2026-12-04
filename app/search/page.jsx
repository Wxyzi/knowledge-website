import Link from "next/link";
import { ArrowRight, Clock3, Search } from "lucide-react";
import SiteSearchAssistant from "@/components/SiteSearchAssistant";
import { getAiProviderConfig } from "@/lib/aiProvider";
import { getAllArticles } from "@/lib/markdown";

export const metadata = {
  title: "智能检索 | 译研知识库",
  description: "从本站文章中检索知识，并在服务端配置完成后生成带原文引用的 AI 回答。"
};

function withLanguage(href, language) {
  const separator = href.includes("?") ? "&" : "?";
  return `${href}${separator}lang=${language}`;
}

export default async function SearchPage({ searchParams }) {
  const sp = await searchParams;
  const lang = String(sp?.lang || "zh");
  const isZh = lang !== "en";
  const initialQuery = String(sp?.q || "").trim();
  const aiAvailable = getAiProviderConfig().hasApiKey;
  const sourceArticles = getAllArticles();

  const articles = sourceArticles.map((article) => ({
    slug: article.slug,
    titleZh: article.titleZh,
    titleEn: article.titleEn,
    summaryZh: article.summaryZh,
    summaryEn: article.summaryEn,
    contentZh: article.contentZh,
    contentEn: article.contentEn,
    category: article.category,
    tags: article.tags,
    date: article.date
  }));

  return (
    <section className="resource-page search-page">
      <div className="resource-hero card search-hero">
        <span className="badge"><Search size={15} /> {isZh ? "智能检索" : "Knowledge Search"}</span>
        <h1>{isZh ? "检索知识，也追溯回答依据" : "Search Knowledge and Trace the Evidence"}</h1>
        <p>
          {aiAvailable
            ? (isZh ? "检索标题、摘要和正文；智能回答根据相关片段生成带编号引用的回答。" : "Search titles, summaries, and article text. AI Answer responds with numbered citations to supporting passages.")
            : (isZh ? "输入术语、问题或例子中的关键词，检索文章标题、摘要和正文，再回到原文理解上下文。" : "Search titles, summaries, and article text using a term, question, or keyword from an example, then read the source in context.")}
        </p>
        <div className="hero-actions">
          <Link className="primary-button" href={withLanguage("/articles", lang)}>
            {isZh ? "浏览全部文章" : "Browse Articles"} <ArrowRight size={16} />
          </Link>
          {aiAvailable && <Link className="secondary-button" href={withLanguage("/ai-history", lang)}>
            <Clock3 size={16} /> {isZh ? "我的问答记录" : "My AI History"}
          </Link>}
        </div>
      </div>

      <SiteSearchAssistant
        articles={articles}
        lang={lang}
        initialQuery={initialQuery}
        aiAvailable={aiAvailable}
      />
    </section>
  );
}
