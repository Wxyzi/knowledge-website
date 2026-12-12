import { HandbookHeading } from "@/components/HandbookCatalog";
import Link from "next/link";
import { ArrowRight, Clock3 } from "lucide-react";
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
    <section className="hb-catalog search-page" lang={isZh ? "zh-CN" : "en"}>
      <HandbookHeading section="search" lang={lang} intro={aiAvailable
        ? (isZh ? "搜索双语笔记，或提问并核对回答中的原文引用。" : "Search bilingual notes or ask a question and check the cited passages.")
        : (isZh ? "按关键词检索双语笔记的标题、摘要和正文。" : "Find keywords in titles, summaries and full text in either language.")}>
        <div className="hero-actions">
          <Link className="primary-button" href={withLanguage("/articles", lang)}>
            {isZh ? "浏览全部文章" : "Browse Articles"} <ArrowRight size={16} />
          </Link>
          {aiAvailable && <Link className="secondary-button" href={withLanguage("/ai-history", lang)}>
            <Clock3 size={16} /> {isZh ? "我的问答记录" : "My AI History"}
          </Link>}
        </div>
      </HandbookHeading>

      <SiteSearchAssistant
        articles={articles}
        lang={lang}
        initialQuery={initialQuery}
        aiAvailable={aiAvailable}
      />
    </section>
  );
}
